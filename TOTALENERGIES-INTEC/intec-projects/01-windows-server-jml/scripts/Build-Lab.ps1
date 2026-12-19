<#
.SYNOPSIS
    Builds the lab structure in a fresh lab.local domain: OUs, AGDLP groups, file shares with
    access-based enumeration, password policies (domain + PSO) and one baseline GPO.

.DESCRIPTION
    Run once on the domain controller (DC01), as a Domain Admin, after Install-ADDSForest.
    Safe to run again: it only creates what is missing.

    AGDLP, the Microsoft group model taught in the course:
      Accounts -> Global groups (role, per department)    e.g. G_Finance_Users
               -> Domain Local groups (permission)        e.g. DL_Share_Finance_RW
               -> Permission on the resource              NTFS Modify on C:\Shares\Finance
    So the JML script only touches Global groups; permissions never change when people move.

.PARAMETER SeedJson
    Optional: creates the starting accounts from data/sim-directory.json, so AD and the
    simulation start from the same state.

.NOTES
    Needs: Windows Server 2019/2022/2025, roles AD DS + DNS, RSAT AD + Group Policy modules.
    Written for the lab; not tested outside it. All names are fictional.
#>
[CmdletBinding()]
param(
    [string]$RoleMapCsv = "$PSScriptRoot\..\data\role-map.csv",
    [string]$SeedJson,
    [string]$ShareRoot = 'C:\Shares'
)

$ErrorActionPreference = 'Stop'
Import-Module ActiveDirectory, GroupPolicy

$domainDN = (Get-ADDomain).DistinguishedName      # DC=lab,DC=local
$netbios  = (Get-ADDomain).NetBIOSName            # LAB
$base     = "OU=Lab,$domainDN"

function Confirm-OU([string]$Name, [string]$Path) {
    $dn = "OU=$Name,$Path"
    if (-not (Get-ADOrganizationalUnit -Filter "DistinguishedName -eq '$dn'")) {
        New-ADOrganizationalUnit -Name $Name -Path $Path -ProtectedFromAccidentalDeletion $true
        Write-Host "OU      + $dn"
    }
    $dn
}
function Confirm-Group([string]$Name, [string]$Scope, [string]$Path, [string]$Description) {
    if (-not (Get-ADGroup -Filter "Name -eq '$Name'")) {
        New-ADGroup -Name $Name -GroupScope $Scope -GroupCategory Security -Path $Path -Description $Description
        Write-Host "Group   + $Name ($Scope)"
    }
}

# 1. OU structure: separate users, groups, computers and disabled accounts, so GPOs and
#    delegation can target each one. Disabled accounts get no GPO and are easy to review.
Confirm-OU 'Lab' $domainDN | Out-Null
$usersOU    = Confirm-OU 'Users'     $base
$groupsOU   = Confirm-OU 'Groups'    $base
$null       = Confirm-OU 'Computers' $base
$null       = Confirm-OU 'Disabled'  $base

$roleMap = Import-Csv $RoleMapCsv -Encoding utf8
foreach ($r in $roleMap) { $null = Confirm-OU $r.Department $usersOU }

# 2. Global (role) groups from the role map.
foreach ($r in $roleMap) {
    foreach ($g in $r.Groups -split ';') {
        Confirm-Group $g.Trim() 'Global' $groupsOU "Role group - $($r.Department)"
    }
}

# 3. One share per department: Domain Local group with the permission, role group nested in it.
New-Item -ItemType Directory -Path $ShareRoot -Force | Out-Null
foreach ($r in $roleMap) {
    $dept = $r.Department
    $dl   = "DL_Share_${dept}_RW"
    Confirm-Group $dl 'DomainLocal' $groupsOU "Modify on $ShareRoot\$dept"
    $members = @(Get-ADGroupMember $dl | Select-Object -ExpandProperty Name)
    if ($members -notcontains "G_${dept}_Users") { Add-ADGroupMember $dl -Members "G_${dept}_Users" }

    $path = Join-Path $ShareRoot $dept
    New-Item -ItemType Directory -Path $path -Force | Out-Null
    # NTFS: no inheritance; admins and SYSTEM full control; the DL group Modify. Nobody else.
    icacls $path /inheritance:r /grant:r "*S-1-5-32-544:(OI)(CI)F" "*S-1-5-18:(OI)(CI)F" "${netbios}\${dl}:(OI)(CI)M" | Out-Null
    if (-not (Get-SmbShare -Name "$dept$" -ErrorAction SilentlyContinue)) {
        # Share permission open to authenticated users; NTFS decides. "$" hides it from browsing.
        # Access-based enumeration: users only see folders they can open.
        New-SmbShare -Name "$dept$" -Path $path -FullAccess 'Authenticated Users' -FolderEnumerationMode AccessBased | Out-Null
        Write-Host "Share   + \\$env:COMPUTERNAME\$dept$ (ABE on)"
    }
}

# 4. Password policies. Domain default for everyone; a stricter PSO for IT (they hold admin rights).
Set-ADDefaultDomainPasswordPolicy -Identity (Get-ADDomain) -MinPasswordLength 12 -PasswordHistoryCount 24 `
    -ComplexityEnabled $true -MaxPasswordAge (New-TimeSpan -Days 365) -LockoutThreshold 10 `
    -LockoutDuration (New-TimeSpan -Minutes 15) -LockoutObservationWindow (New-TimeSpan -Minutes 15)
if (-not (Get-ADFineGrainedPasswordPolicy -Filter "Name -eq 'PSO_IT'")) {
    New-ADFineGrainedPasswordPolicy -Name 'PSO_IT' -Precedence 10 -MinPasswordLength 15 -PasswordHistoryCount 24 `
        -ComplexityEnabled $true -ReversibleEncryptionEnabled $false -MaxPasswordAge (New-TimeSpan -Days 180) `
        -MinPasswordAge (New-TimeSpan -Days 1) -LockoutThreshold 5 -LockoutDuration (New-TimeSpan -Minutes 30) `
        -LockoutObservationWindow (New-TimeSpan -Minutes 30)
    Add-ADFineGrainedPasswordPolicySubject -Identity 'PSO_IT' -Subjects 'G_IT_Users'
    Write-Host 'PSO     + PSO_IT -> G_IT_Users'
}

# 5. Baseline GPO on the users OU: screen locks after 10 minutes and needs the password.
$gpoName = 'Lab - User baseline'
if (-not (Get-GPO -Name $gpoName -ErrorAction SilentlyContinue)) {
    New-GPO -Name $gpoName | Out-Null
    $key = 'HKCU\Software\Policies\Microsoft\Windows\Control Panel\Desktop'
    Set-GPRegistryValue -Name $gpoName -Key $key -ValueName 'ScreenSaveActive'    -Type String -Value '1'   | Out-Null
    Set-GPRegistryValue -Name $gpoName -Key $key -ValueName 'ScreenSaveTimeOut'   -Type String -Value '600' | Out-Null
    Set-GPRegistryValue -Name $gpoName -Key $key -ValueName 'ScreenSaverIsSecure' -Type String -Value '1'   | Out-Null
    New-GPLink -Name $gpoName -Target $usersOU | Out-Null
    Write-Host "GPO     + $gpoName -> $usersOU"
}

# 6. Optional: starting accounts, same as the simulation file.
if ($SeedJson) {
    $users = (Get-Content $SeedJson -Raw -Encoding utf8 | ConvertFrom-Json).users
    foreach ($u in $users) {
        if (Get-ADUser -Filter "sAMAccountName -eq '$($u.Sam)'") { continue }
        $ou = if ($u.Enabled) { "OU=$($u.Department),$usersOU" } else { "OU=Disabled,$base" }
        $bytes = [byte[]]::new(24); $rng = [Security.Cryptography.RandomNumberGenerator]::Create(); $rng.GetBytes($bytes); $rng.Dispose()
        $pw = ConvertTo-SecureString ([Convert]::ToBase64String($bytes) + 'a1!') -AsPlainText -Force
        New-ADUser -Name "$($u.GivenName) $($u.Surname)" -SamAccountName $u.Sam -UserPrincipalName "$($u.Sam)@$((Get-ADDomain).DNSRoot)" `
            -GivenName $u.GivenName -Surname $u.Surname -EmployeeID $u.EmployeeId -Department $u.Department -Title $u.Title `
            -Path $ou -AccountPassword $pw -Enabled ([bool]$u.Enabled) -Description $u.Description
        foreach ($g in $u.Groups) { Add-ADGroupMember -Identity $g -Members $u.Sam }
        Write-Host "User    + $($u.Sam) ($ou)"
    }
}

Write-Host 'Lab structure ready.'

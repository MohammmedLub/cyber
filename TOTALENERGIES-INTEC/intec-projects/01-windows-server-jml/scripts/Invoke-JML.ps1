<#
.SYNOPSIS
    Joiner-Mover-Leaver (JML) automation for Active Directory, driven by an HR change file.

.DESCRIPTION
    Reads an HR export (CSV) and a role map (CSV) and, for every row whose EffectiveDate has arrived:
      Joiner : creates the account in the department OU and adds the role groups.
      Mover  : swaps the role groups of the old department for those of the new one,
               moves the account to the new OU and updates department and title.
      Leaver : disables the account, removes every group, moves it to the Disabled OU
               and writes the leaving date in the description.
    Every change is written to a log CSV. That log is the audit evidence.

    Two back ends:
      - Active Directory (default): needs the ActiveDirectory module (RSAT) on a domain-joined machine.
      - Simulation (-SimulateState <json>): runs against a JSON file, on any OS with PowerShell 7.
        Use it to test the logic before touching AD.

    Only groups listed in the role map are managed. Any other group is left alone and
    reported as "review" so a human decides (an exception, or a forgotten right).

.EXAMPLE
    ./Invoke-JML.ps1 -ChangesCsv ../data/hr-changes.csv -RoleMapCsv ../data/role-map.csv -SimulateState ./state.json -AsOf 2027-01-04

.EXAMPLE
    ./Invoke-JML.ps1 -ChangesCsv .\hr-changes.csv -RoleMapCsv .\role-map.csv -WhatIf
    Shows what would change in AD, changes nothing.

.NOTES
    Lab project for the INTEC Cybersecurity Engineer course, module Windows Server (ADDS hardening).
    All data is fictional. Domain: lab.local.
#>
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)][string]$ChangesCsv,
    [Parameter(Mandatory)][string]$RoleMapCsv,
    [string]$SimulateState,
    [datetime]$AsOf = (Get-Date).Date,
    [string]$BaseOU = 'OU=Lab,DC=lab,DC=local',
    [string]$UpnSuffix = 'lab.local',
    [string]$LogPath = ("./jml-log-{0}.csv" -f (Get-Date -Format 'yyyyMMdd-HHmmss'))
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$Sim      = [bool]$SimulateState
# Windows PowerShell 5.1 writes a #TYPE line unless told not to; PowerShell 7 no longer needs (or likes) the switch.
$csvOpts  = if ($PSVersionTable.PSVersion.Major -lt 6) { @{ NoTypeInformation = $true } } else { @{} }
$script:Log = [System.Collections.Generic.List[object]]::new()
$script:Cmd = $PSCmdlet

# ---------------------------------------------------------------- helpers

function Write-JmlLog {
    param($EmployeeId, $Sam, $Action, $Change, $Result)
    $script:Log.Add([pscustomobject]@{
        Time       = (Get-Date).ToString('s')
        AsOf       = $AsOf.ToString('yyyy-MM-dd')
        EmployeeId = $EmployeeId
        Sam        = $Sam
        Action     = $Action
        Change     = $Change
        Result     = $Result
    })
}

# Runs one change only if -WhatIf/-Confirm allow it, and logs it either way.
function Invoke-Change {
    param($Row, $Sam, [string]$Change, [scriptblock]$Do)
    if ($script:Cmd.ShouldProcess($Sam, $Change)) {
        & $Do
        Write-JmlLog $Row.EmployeeId $Sam $Row.Action $Change 'Done'
    } else {
        Write-JmlLog $Row.EmployeeId $Sam $Row.Action $Change 'WhatIf'
    }
}

function ConvertTo-SamAccountName {
    param([string]$GivenName, [string]$Surname)
    # Strip accents (É -> E), keep letters only, lower case, max 20 characters (AD limit).
    $plain = { param($s) (($s.Normalize([Text.NormalizationForm]::FormD).ToCharArray() |
               Where-Object { [Globalization.CharUnicodeInfo]::GetUnicodeCategory($_) -ne 'NonSpacingMark' }) -join '') }
    $raw = ((& $plain $GivenName).Substring(0, 1) + (& $plain $Surname)).ToLowerInvariant() -replace '[^a-z]', ''
    if ($raw.Length -gt 20) { $raw = $raw.Substring(0, 20) }
    $sam = $raw; $n = 2
    while (Test-SamExists $sam) {
        $suffix = [string]$n
        $sam = $raw.Substring(0, [Math]::Min($raw.Length, 20 - $suffix.Length)) + $suffix
        $n++
    }
    $sam
}

function New-RandomPassword {
    # 24 random characters; nobody sees it. On day 1 the service desk sets a temporary
    # password in person after checking the new hire's ID (same as in a company).
    $chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%*-_'
    $bytes = [byte[]]::new(24)
    $rng = [Security.Cryptography.RandomNumberGenerator]::Create()
    $rng.GetBytes($bytes); $rng.Dispose()
    $pw = -join ($bytes | ForEach-Object { $chars[$_ % $chars.Length] })
    ConvertTo-SecureString $pw -AsPlainText -Force
}

function Get-DeptOU([string]$Department) { "OU=$Department,OU=Users,$BaseOU" }
$DisabledOU = "OU=Disabled,$BaseOU"

# ---------------------------------------------------------------- back end: simulation or AD

if ($Sim) {
    if (-not (Test-Path $SimulateState)) { throw "State file not found: $SimulateState" }
    $script:State = Get-Content $SimulateState -Raw -Encoding utf8 | ConvertFrom-Json

    function Find-LabUser([string]$EmployeeId) {
        $script:State.users | Where-Object EmployeeId -eq $EmployeeId | Select-Object -First 1
    }
    function Test-SamExists([string]$Sam) {
        [bool]($script:State.users | Where-Object Sam -eq $Sam)
    }
    function Get-LabGroups($User) { @($User.Groups) }
    function New-LabUser($Row, [string]$Sam, [string]$OU) {
        $script:State.users += [pscustomobject]@{
            Sam = $Sam; GivenName = $Row.GivenName; Surname = $Row.Surname; EmployeeId = $Row.EmployeeId
            Department = $Row.Department; Title = $Row.JobTitle; Enabled = $true; OU = $OU
            Groups = @(); LastLogon = $null; Created = $AsOf.ToString('yyyy-MM-dd'); Description = "Joiner $($Row.EffectiveDate)"
        }
    }
    function Add-LabGroup($User, [string]$Group)    { $User.Groups = @(@($User.Groups) + $Group) }
    function Remove-LabGroup($User, [string]$Group) { $User.Groups = @(@($User.Groups) | Where-Object { $_ -ne $Group }) }
    function Move-LabUser($User, [string]$OU)       { $User.OU = $OU }
    function Set-LabUserInfo($User, $Row)           { $User.Department = $Row.Department; $User.Title = $Row.JobTitle }
    function Disable-LabUser($User, [string]$Desc)  { $User.Enabled = $false; $User.Description = $Desc }
    function Get-LabSam($User) { $User.Sam }
}
else {
    Import-Module ActiveDirectory

    function Find-LabUser([string]$EmployeeId) {
        Get-ADUser -Filter "employeeID -eq '$($EmployeeId -replace "'", "''")'" `
                   -Properties employeeID, department, title, enabled, description |
            Select-Object -First 1
    }
    function Test-SamExists([string]$Sam) {
        [bool](Get-ADUser -Filter "sAMAccountName -eq '$Sam'")
    }
    function Get-LabGroups($User) {
        # Primary group (Domain Users) is not a real membership and cannot be removed.
        @(Get-ADPrincipalGroupMembership -Identity $User | Where-Object Name -ne 'Domain Users' |
          Select-Object -ExpandProperty Name)
    }
    function New-LabUser($Row, [string]$Sam, [string]$OU) {
        New-ADUser -Name "$($Row.GivenName) $($Row.Surname)" -DisplayName "$($Row.GivenName) $($Row.Surname)" `
            -SamAccountName $Sam -UserPrincipalName "$Sam@$UpnSuffix" `
            -GivenName $Row.GivenName -Surname $Row.Surname -EmployeeID $Row.EmployeeId `
            -Department $Row.Department -Title $Row.JobTitle -Path $OU `
            -AccountPassword (New-RandomPassword) -ChangePasswordAtLogon $true -Enabled $true `
            -Description "Joiner $($Row.EffectiveDate)"
    }
    function Add-LabGroup($User, [string]$Group)    { Add-ADGroupMember -Identity $Group -Members $User }
    function Remove-LabGroup($User, [string]$Group) { Remove-ADGroupMember -Identity $Group -Members $User -Confirm:$false }
    function Move-LabUser($User, [string]$OU)       { Move-ADObject -Identity $User.DistinguishedName -TargetPath $OU }
    function Set-LabUserInfo($User, $Row)           { Set-ADUser -Identity $User -Department $Row.Department -Title $Row.JobTitle }
    function Disable-LabUser($User, [string]$Desc)  { Disable-ADAccount -Identity $User; Set-ADUser -Identity $User -Description $Desc }
    function Get-LabSam($User) { $User.SamAccountName }
}

# ---------------------------------------------------------------- input

$roleMap = @{}
foreach ($r in Import-Csv $RoleMapCsv -Encoding utf8) {
    $roleMap[$r.Department] = @(($r.Groups -split ';').Trim() | Where-Object { $_ })
}
$managedGroups = @($roleMap.Values | ForEach-Object { $_ } | Sort-Object -Unique)

$rows = @(Import-Csv $ChangesCsv -Encoding utf8)
# Leavers first, then movers, then joiners: rights are removed before new ones are given.
$order = @{ Leaver = 0; Mover = 1; Joiner = 2 }

$rows = $rows | Sort-Object { if ($order.ContainsKey($_.Action)) { $order[$_.Action] } else { 9 } }, EmployeeId

# ---------------------------------------------------------------- process

foreach ($row in $rows) {
    $id = $row.EmployeeId

    if (-not $order.ContainsKey($row.Action)) {
        Write-JmlLog $id '' $row.Action "Unknown action '$($row.Action)'" 'Error'; continue
    }
    $eff = [datetime]::MinValue
    if (-not [datetime]::TryParseExact($row.EffectiveDate, 'yyyy-MM-dd', [Globalization.CultureInfo]::InvariantCulture,
                                       [Globalization.DateTimeStyles]::None, [ref]$eff)) {
        Write-JmlLog $id '' $row.Action "Bad EffectiveDate '$($row.EffectiveDate)' (use yyyy-MM-dd)" 'Error'; continue
    }
    if ($eff -gt $AsOf) {
        Write-JmlLog $id '' $row.Action "Effective $($row.EffectiveDate), not yet" 'Pending'; continue
    }
    if ($row.Action -ne 'Leaver' -and -not $roleMap.ContainsKey($row.Department)) {
        Write-JmlLog $id '' $row.Action "Department '$($row.Department)' not in role map" 'Error'; continue
    }

    $user = Find-LabUser $id

    switch ($row.Action) {
        'Joiner' {
            if ($user) {
                Write-JmlLog $id (Get-LabSam $user) 'Joiner' 'Employee ID already exists (rehire or duplicate): manual check' 'Skipped'
                break
            }
            $sam = ConvertTo-SamAccountName $row.GivenName $row.Surname
            $ou  = Get-DeptOU $row.Department
            Invoke-Change $row $sam "Create account in $ou" { New-LabUser $row $sam $ou }
            $user = Find-LabUser $id
            foreach ($g in $roleMap[$row.Department]) {
                Invoke-Change $row $sam "Add to $g" { Add-LabGroup $user $g }
            }
        }
        'Mover' {
            if (-not $user) { Write-JmlLog $id '' 'Mover' 'Employee ID not found' 'Error'; break }
            $sam     = Get-LabSam $user
            $current = Get-LabGroups $user
            $target  = $roleMap[$row.Department]
            # Remove first: a mover never holds old and new rights at the same time.
            foreach ($g in $current | Where-Object { $managedGroups -contains $_ -and $target -notcontains $_ }) {
                Invoke-Change $row $sam "Remove from $g" { Remove-LabGroup $user $g }
            }
            foreach ($g in $target | Where-Object { $current -notcontains $_ }) {
                Invoke-Change $row $sam "Add to $g" { Add-LabGroup $user $g }
            }
            foreach ($g in $current | Where-Object { $managedGroups -notcontains $_ }) {
                Write-JmlLog $id $sam 'Mover' "Group $g is outside the role map: review" 'Review'
            }
            Invoke-Change $row $sam "Set department $($row.Department), title $($row.JobTitle)" { Set-LabUserInfo $user $row }
            Invoke-Change $row $sam "Move to $(Get-DeptOU $row.Department)" { Move-LabUser $user (Get-DeptOU $row.Department) }
        }
        'Leaver' {
            if (-not $user) { Write-JmlLog $id '' 'Leaver' 'Employee ID not found' 'Error'; break }
            $sam = Get-LabSam $user
            # Disable first: from this second on the account cannot sign in.
            Invoke-Change $row $sam 'Disable account' { Disable-LabUser $user "Leaver $($row.EffectiveDate) - disabled by JML" }
            foreach ($g in Get-LabGroups $user) {
                Invoke-Change $row $sam "Remove from $g" { Remove-LabGroup $user $g }
            }
            Invoke-Change $row $sam "Move to $DisabledOU" { Move-LabUser $user $DisabledOU }
        }
    }
}

# ---------------------------------------------------------------- save and report

if ($Sim -and -not $WhatIfPreference) {
    $script:State | ConvertTo-Json -Depth 6 | Set-Content $SimulateState -Encoding utf8
}

# The log is written even with -WhatIf: then it is the dry-run report to review before the real run.
$script:Log | Export-Csv $LogPath -Encoding utf8 -WhatIf:$false @csvOpts

$summary = $script:Log | Group-Object Result | Sort-Object Name | ForEach-Object { "{0} {1}" -f $_.Count, $_.Name }
Write-Host ("JML as of {0}: {1}. Log: {2}" -f $AsOf.ToString('yyyy-MM-dd'), ($summary -join ', '), $LogPath)
$script:Log

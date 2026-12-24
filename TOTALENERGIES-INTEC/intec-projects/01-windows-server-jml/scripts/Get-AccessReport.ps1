<#
.SYNOPSIS
    Access review: finds accounts whose access does not match their status or their role.

.DESCRIPTION
    Checks every account under the lab OU and flags:
      LEAVER_STILL_HAS_ACCESS  disabled account that is still member of a group
      STALE_ACCOUNT            enabled account with no sign-in for -StaleDays days,
                               or never used more than -NeverUsedDays days after creation
      NOT_IN_ROLE              enabled account in a role group of another department
                               (segregation of duties: e.g. HR with access to the ERP)
      MISSING_ROLE_GROUP       enabled account without a role group of its own department
      UNKNOWN_DEPARTMENT       enabled account whose department is not in the role map

    Run it before and after Invoke-JML.ps1: the difference is your evidence.

.EXAMPLE
    ./Get-AccessReport.ps1 -RoleMapCsv ../data/role-map.csv -SimulateState ./state.json -AsOf 2027-01-04
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$RoleMapCsv,
    [string]$SimulateState,
    [datetime]$AsOf = (Get-Date).Date,
    [int]$StaleDays = 90,
    [int]$NeverUsedDays = 14,
    [string]$SearchBase = 'OU=Lab,DC=lab,DC=local',
    [string]$OutCsv
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$roleMap = @{}
foreach ($r in Import-Csv $RoleMapCsv -Encoding utf8) {
    $roleMap[$r.Department] = @(($r.Groups -split ';').Trim() | Where-Object { $_ })
}
$csvOpts = if ($PSVersionTable.PSVersion.Major -lt 6) { @{ NoTypeInformation = $true } } else { @{} }
$parseDay = { param($s) if ($s) { [datetime]::ParseExact($s, 'yyyy-MM-dd', [Globalization.CultureInfo]::InvariantCulture) } else { $null } }
$managedGroups = @($roleMap.Values | ForEach-Object { $_ } | Sort-Object -Unique)

# Normalise both back ends to: Sam, Department, Enabled, LastLogon, Created ([datetime] or $null), Groups
if ($SimulateState) {
    $accounts = (Get-Content $SimulateState -Raw -Encoding utf8 | ConvertFrom-Json).users | ForEach-Object {
        $createdProp = $_.PSObject.Properties['Created']   # older records have no Created field
        [pscustomobject]@{
            Sam        = $_.Sam
            Department = $_.Department
            Enabled    = [bool]$_.Enabled
            LastLogon  = & $parseDay $_.LastLogon
            Created    = if ($createdProp) { & $parseDay $createdProp.Value } else { $null }
            Groups     = @($_.Groups)
        }
    }
} else {
    Import-Module ActiveDirectory
    $accounts = Get-ADUser -SearchBase $SearchBase -Filter * -Properties department, enabled, lastLogonDate, whenCreated | ForEach-Object {
        [pscustomobject]@{
            Sam        = $_.SamAccountName
            Department = $_.Department
            Enabled    = $_.Enabled
            # lastLogonDate comes from lastLogonTimestamp: replicated, up to ~14 days behind. Fine for 90 days.
            LastLogon  = $_.LastLogonDate
            Created    = $_.whenCreated
            Groups     = @(Get-ADPrincipalGroupMembership -Identity $_ | Where-Object Name -ne 'Domain Users' |
                           Select-Object -ExpandProperty Name)
        }
    }
}

$findings = foreach ($a in $accounts) {
    $f = { param($code, $detail) [pscustomobject]@{ Sam = $a.Sam; Department = $a.Department; Enabled = $a.Enabled; Finding = $code; Detail = $detail } }

    if (-not $a.Enabled) {
        if ($a.Groups.Count -gt 0) { & $f 'LEAVER_STILL_HAS_ACCESS' ($a.Groups -join '; ') }
        continue
    }
    if (-not $a.LastLogon) {
        # A new joiner who has not signed in yet is normal; only flag it after -NeverUsedDays.
        if (-not $a.Created -or ($AsOf - $a.Created).TotalDays -gt $NeverUsedDays) {
            & $f 'STALE_ACCOUNT' 'never signed in'
        }
    } elseif (($AsOf - $a.LastLogon).TotalDays -gt $StaleDays) {
        & $f 'STALE_ACCOUNT' ("last sign-in {0} ({1} days)" -f $a.LastLogon.ToString('yyyy-MM-dd'), [int]($AsOf - $a.LastLogon).TotalDays)
    }
    if (-not $a.Department -or -not $roleMap.ContainsKey($a.Department)) {
        & $f 'UNKNOWN_DEPARTMENT' "department '$($a.Department)'"
        continue
    }
    $own = $roleMap[$a.Department]
    foreach ($g in $a.Groups | Where-Object { $managedGroups -contains $_ -and $own -notcontains $_ }) {
        & $f 'NOT_IN_ROLE' $g
    }
    foreach ($g in $own | Where-Object { $a.Groups -notcontains $_ }) {
        & $f 'MISSING_ROLE_GROUP' $g
    }
}
$findings = @($findings)

if ($OutCsv) { $findings | Export-Csv $OutCsv -Encoding utf8 @csvOpts }

$enabled = @($accounts | Where-Object Enabled).Count
Write-Host ("Access review as of {0}: {1} accounts ({2} enabled), {3} findings." -f $AsOf.ToString('yyyy-MM-dd'), @($accounts).Count, $enabled, $findings.Count)
$findings | Group-Object Finding | Sort-Object Name | ForEach-Object { Write-Host ("  {0,-24} {1}" -f $_.Name, $_.Count) }
$findings

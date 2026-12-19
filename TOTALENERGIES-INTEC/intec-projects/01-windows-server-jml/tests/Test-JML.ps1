<#
.SYNOPSIS
    Runs the JML script in simulation mode on the sample data and checks every outcome.
    Works on any OS with PowerShell 7:  pwsh ./tests/Test-JML.ps1
#>
$ErrorActionPreference = 'Stop'
$root    = Split-Path $PSScriptRoot -Parent
$work    = Join-Path ([IO.Path]::GetTempPath()) ("jml-test-" + [guid]::NewGuid())
New-Item -ItemType Directory $work | Out-Null
$state   = Join-Path $work 'state.json'
Copy-Item (Join-Path $root 'data/sim-directory.json') $state

$common  = @{ RoleMapCsv = Join-Path $root 'data/role-map.csv'; SimulateState = $state; AsOf = [datetime]'2027-01-04' }
$failed  = 0
function Check([string]$Name, $Ok) {
    if ([bool]$Ok) { Write-Host "PASS  $Name" -ForegroundColor Green }
    else     { Write-Host "FAIL  $Name" -ForegroundColor Red; $script:failed++ }
}
function U([string]$Id) { (Get-Content $state -Raw | ConvertFrom-Json).users | Where-Object EmployeeId -eq $Id }

$before = @(& (Join-Path $root 'scripts/Get-AccessReport.ps1') @common 6>$null)

# Dry run first: -WhatIf must change nothing.
$hash = (Get-FileHash $state).Hash
$null = & (Join-Path $root 'scripts/Invoke-JML.ps1') @common -ChangesCsv (Join-Path $root 'data/hr-changes.csv') -LogPath (Join-Path $work 'whatif.csv') -WhatIf 6>$null
Check 'WhatIf still writes the dry-run log' ((Import-Csv (Join-Path $work 'whatif.csv')).Result -contains 'WhatIf')
Check 'WhatIf changes nothing' ((Get-FileHash $state).Hash -eq $hash)

$log = @(& (Join-Path $root 'scripts/Invoke-JML.ps1') @common -ChangesCsv (Join-Path $root 'data/hr-changes.csv') -LogPath (Join-Path $work 'log.csv') 6>$null)

# Joiners
$e = U 'E2001'
Check 'Joiner created with accent removed (Élodie -> elambert)' ($e.Sam -eq 'elambert')
Check 'Joiner in Finance OU'      ($e.OU -eq 'OU=Finance,OU=Users,OU=Lab,DC=lab,DC=local')
Check 'Joiner has Finance roles'  ((@($e.Groups) -join ',') -eq 'G_Finance_Users,G_App_ERP')
Check 'Name clash gets a number (jwouters taken -> jwouters2)' ((U 'E2006').Sam -eq 'jwouters2')
Check 'Duplicate employee ID is skipped, not created twice' (@((Get-Content $state -Raw | ConvertFrom-Json).users | Where-Object EmployeeId -eq 'E1001').Count -eq 1)
Check 'Future joiner is pending, not created'               (-not (U 'E2004') -and ($log | Where-Object { $_.EmployeeId -eq 'E2004' -and $_.Result -eq 'Pending' }))
Check 'Unknown department is an error, not created'         (-not (U 'E2005') -and ($log | Where-Object { $_.EmployeeId -eq 'E2005' -and $_.Result -eq 'Error' }))

# Movers
$t = U 'E1002'
Check 'Mover lost old Sales roles'     (-not (@($t.Groups) | Where-Object { $_ -like 'G_*Sales*' -or $_ -eq 'G_App_CRM' }))
Check 'Mover has new HR roles'         ((@($t.Groups) -join ',') -eq 'G_HR_Users,G_App_Payroll')
Check 'Mover moved and updated'        ($t.OU -like 'OU=HR,*' -and $t.Department -eq 'HR' -and $t.Title -eq 'HR Business Partner')
$removeIdx = ($log | Where-Object { $_.EmployeeId -eq 'E1002' }).Change.IndexOf('Remove from G_Sales_Users')
$addIdx    = ($log | Where-Object { $_.EmployeeId -eq 'E1002' }).Change.IndexOf('Add to G_HR_Users')
Check 'Mover: old rights removed before new rights added' ($removeIdx -ge 0 -and $removeIdx -lt $addIdx)

# Leavers
foreach ($id in 'E1004', 'E1007') {
    $l = U $id
    Check "Leaver $id disabled, no groups, in Disabled OU" (-not $l.Enabled -and @($l.Groups).Count -eq 0 -and $l.OU -eq 'OU=Disabled,OU=Lab,DC=lab,DC=local')
}
Check 'Leavers processed before joiners' (
    [array]::IndexOf(@($log.EmployeeId), 'E1004') -lt [array]::IndexOf(@($log.EmployeeId), 'E2001'))

# Every change is in the log
Check 'Log file written'         (Test-Path (Join-Path $work 'log.csv'))
Check 'No unexpected errors'     (@($log | Where-Object Result -eq 'Error').Count -eq 1)

# Access review before vs after
$after = @(& (Join-Path $root 'scripts/Get-AccessReport.ps1') @common 6>$null)
Check 'New joiners are not flagged as stale on day 1' (-not ($after | Where-Object { $_.Sam -in 'elambert', 'yhaddad', 'lvermeulen', 'jwouters2' }))
Check 'Old leaver with access is still found (JML does not hide it)' ($after | Where-Object { $_.Sam -eq 'jwouters' -and $_.Finding -eq 'LEAVER_STILL_HAS_ACCESS' })
Check 'Report finds the SoD issue (HR user with ERP)' ($after | Where-Object { $_.Sam -eq 'nmaes' -and $_.Finding -eq 'NOT_IN_ROLE' })

Write-Host ("Access review findings: before {0}, after {1}" -f $before.Count, $after.Count)
Remove-Item $work -Recurse -Force
if ($failed) { Write-Host "$failed check(s) failed" -ForegroundColor Red; exit 1 }
Write-Host 'All checks passed' -ForegroundColor Green

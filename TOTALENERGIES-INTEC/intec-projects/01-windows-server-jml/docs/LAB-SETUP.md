# Lab setup: from an empty VM to a working JML domain

About 6 sessions of 2–3 hours. Each session ends with something that works and a screenshot.

## What you need

- A PC with 16 GB RAM and virtualisation turned on in the BIOS (INTEC module *Virtualisatie*).
- Hyper-V (Windows Pro) or VirtualBox.
- Windows Server 2022 or 2025 evaluation ISO from the Microsoft Evaluation Center. It is free for 180 days.
- Optional: a Windows 11 evaluation VM as a client, to see the GPO and the shares as a user.

## Session 1: the server VM

1. Create the VM: 2 vCPU, 4 GB RAM, 60 GB disk, attached to an **internal / host-only** network named `LabNet`. The lab never touches your home or work network.
2. Install *Windows Server 2022 Standard (Desktop Experience)*.
3. Set the local Administrator password: at least 15 characters, stored in a password manager.
4. In PowerShell (as Administrator):

```powershell
Rename-Computer -NewName DC01 -Restart
# after the restart:
New-NetIPAddress -InterfaceAlias 'Ethernet' -IPAddress 192.168.50.10 -PrefixLength 24
Set-DnsClientServerAddress -InterfaceAlias 'Ethernet' -ServerAddresses 127.0.0.1
```

Screenshot 1: `Get-NetIPConfiguration` showing 192.168.50.10.

## Session 2: the domain

```powershell
Install-WindowsFeature AD-Domain-Services, DNS -IncludeManagementTools
Install-ADDSForest -DomainName lab.local -DomainNetbiosName LAB -InstallDns   # asks for the DSRM password, then reboots
```

After the reboot, sign in as `LAB\Administrator` and check:

```powershell
Get-ADDomain | Select-Object DNSRoot, NetBIOSName, DomainMode
Resolve-DnsName lab.local
```

Screenshot 2: the `Get-ADDomain` output.

## Session 3: the lab structure

Copy this project folder to `C:\JML` on DC01, through a shared folder or an ISO. Then:

```powershell
Set-ExecutionPolicy -Scope Process RemoteSigned
cd C:\JML
.\scripts\Build-Lab.ps1 -SeedJson .\data\sim-directory.json
```

Check in **Active Directory Users and Computers**:
- OU `Lab` holds `Users\Finance, HR, IT, Sales`, `Groups`, `Computers` and `Disabled`.
- Group `DL_Share_Finance_RW` has the member `G_Finance_Users` (AGDLP).
- `jwouters` sits in `Disabled` and is still in 2 groups. That is on purpose: the report must find it.

Screenshot 3: the OU tree. Screenshot 4: the members of `DL_Share_Finance_RW`.

## Session 4: access review and dry run

```powershell
.\scripts\Get-AccessReport.ps1 -RoleMapCsv .\data\role-map.csv -OutCsv .\before.csv
.\scripts\Invoke-JML.ps1 -ChangesCsv .\data\hr-changes.csv -RoleMapCsv .\data\role-map.csv -AsOf 2027-01-04 -WhatIf
```

Read every `What if:` line. Would you approve each change? That is what a manager or the IAM team does before a real run.

Note: on a fresh lab no one has signed in yet, so the report flags the seed accounts as `STALE_ACCOUNT`. Sign in once as a few of them on the Windows 11 client to see the difference. `lastLogonDate` can be up to 14 days behind, which is normal in AD.

Screenshot 5: the report. Screenshot 6: the `-WhatIf` output.

## Session 5: the real run

```powershell
.\scripts\Invoke-JML.ps1 -ChangesCsv .\data\hr-changes.csv -RoleMapCsv .\data\role-map.csv -AsOf 2027-01-04
.\scripts\Get-AccessReport.ps1 -RoleMapCsv .\data\role-map.csv -OutCsv .\after.csv
```

Check:
- `ldubois` and `eclaes` are disabled, in `Disabled`, with no groups (only *Domain Users*).
- `tpeeters` is in `Users\HR`, in `G_HR_Users` and no longer in `G_Sales_Users`.
- `elambert`, `yhaddad`, `lvermeulen` and `jwouters2` exist in the right OUs.
- The log `jml-log-*.csv` has one line per change.

Screenshot 7: the `tpeeters` *Member Of* tab. Screenshot 8: the log opened in Excel.

## Session 6: test as a user (optional, needs the Windows 11 VM)

1. Join the Windows 11 VM to `lab.local`. It needs DNS 192.168.50.10 on `LabNet`.
2. Sign in as `elambert` (set a temporary password in ADUC first: the identity check on day 1).
3. Open `\\DC01\Finance$`: it works. Open `\\DC01\HR$`: access denied. With ABE on, a user only sees the folders they can open.
4. Wait 10 minutes: the screen locks (GPO `Lab - User baseline`).
5. Run `gpresult /r`: the GPO is applied.

Screenshot 9: the access denied on `HR$`. Screenshot 10: `gpresult /r`.

## Troubleshooting

| Symptom | Likely cause | Check |
| --- | --- | --- |
| `Install-ADDSForest` fails on DNS | Static IP or DNS not set | `Get-NetIPConfiguration` |
| `Import-Module ActiveDirectory` fails | RSAT not installed | `Install-WindowsFeature RSAT-AD-PowerShell` |
| Script is blocked | Execution policy | `Set-ExecutionPolicy -Scope Process RemoteSigned` |
| Client cannot join the domain | Client DNS points to the router | Set DNS to 192.168.50.10 |
| `Add-ADGroupMember` says the group was not found | `Build-Lab.ps1` not run yet | Run session 3 again; it only creates what is missing |
| GPO not applied | Wrong OU, or no refresh | `gpupdate /force`, then `gpresult /r` |

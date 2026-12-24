# Joiner-Mover-Leaver automation in Active Directory

INTEC Cybersecurity Engineer · module **Windows Server (161 h)** · project 1 of 6

| | |
| --- | --- |
| **Problem** | People who leave keep access, and people who change jobs keep their old rights next to the new ones. Auditors call this a finding (ISO 27001:2022 controls 5.15–5.18). At a bank it also breaks segregation of duties: one person must not both enter and approve a payment. |
| **What I built** | A PowerShell script that reads the HR change file and, for each joiner, mover and leaver whose date has come, creates, changes or disables the account in Active Directory. It logs every change. A second script does the access review. A third builds the lab domain with OUs, AGDLP groups, shares with access-based enumeration, password policies and a baseline GPO. |
| **Result** | In the sample run, 2 leavers lose all access on their date. 2 movers swap roles, and the old rights go before the new ones arrive. 4 joiners get exactly their role groups. 3 risky rows are stopped instead of guessed. Every step is in a CSV log for the auditor. 21 automated checks pass. |
| **Screenshot** | [docs/sample-run.md](docs/sample-run.md) (simulation). Add your own AD screenshots in `docs/screenshots/` (list in the lab guide). |

All data is fictional. The domain is `lab.local`. No company data is used.

## Run it in 2 minutes (no Windows needed)

The scripts have a simulation mode that works on a JSON file instead of AD. You only need [PowerShell 7](https://learn.microsoft.com/powershell/scripting/install/installing-powershell).

```bash
pwsh ./tests/Test-JML.ps1
```

Or step by step:

```powershell
Copy-Item data/sim-directory.json ./state.json
$c = @{ RoleMapCsv = 'data/role-map.csv'; SimulateState = './state.json'; AsOf = '2027-01-04' }
./scripts/Get-AccessReport.ps1 @c                                         # before
./scripts/Invoke-JML.ps1 @c -ChangesCsv data/hr-changes.csv -WhatIf       # dry run, changes nothing
./scripts/Invoke-JML.ps1 @c -ChangesCsv data/hr-changes.csv               # real run, writes jml-log-*.csv
./scripts/Get-AccessReport.ps1 @c                                         # after
```

## Run it on a real domain

Follow [docs/LAB-SETUP.md](docs/LAB-SETUP.md). It takes about 6 sessions of 2–3 hours, from an empty VM to a working domain controller and screenshots for your portfolio. On the domain controller, run the same commands without `-SimulateState`.

## Files

| File | What it does |
| --- | --- |
| `scripts/Invoke-JML.ps1` | Joiner, mover and leaver processing. Supports `-WhatIf`. Writes a CSV log. |
| `scripts/Get-AccessReport.ps1` | Access review. Flags leavers who still have access, stale accounts, rights outside the role and missing role groups. |
| `scripts/Build-Lab.ps1` | Builds the lab: OUs, AGDLP groups, shares with ABE, domain password policy + PSO, baseline GPO, optional seed accounts. |
| `data/hr-changes.csv` | Sample HR export: 7 joiner, 2 mover and 2 leaver rows, 3 of which must be stopped. |
| `data/role-map.csv` | Department → role groups. The only groups the script manages. |
| `data/sim-directory.json` | Starting directory for the simulation (8 accounts). |
| `tests/Test-JML.ps1` | 21 checks on the sample data. |

## Design choices a company cares about

- **Leavers first, then movers, then joiners.** Rights are removed before new ones are given.
- **A mover never holds old and new rights at the same time.** Old groups are removed before new ones are added. This is segregation of duties.
- **A leaver is disabled first, then the groups are removed.** From the first step on, the account cannot sign in. The account is kept, not deleted, so mailbox and file ownership can be handed over.
- **Only groups in the role map are managed.** Any other group is reported for review, never removed silently. Exceptions are a human decision.
- **It stops instead of guessing.** A duplicate employee ID (rehire?), an unknown department and a bad date are logged as errors and skipped.
- **No password is ever shown or logged.** Joiners get a random 24-character password. On day 1 the service desk sets a temporary one in person, after checking an ID.
- **AGDLP.** The script only touches Global (role) groups. Permissions sit on Domain Local groups and never change when people move.
- **`-WhatIf` writes the log too.** The dry-run log can be reviewed or approved before the real run.

## INTEC chapters this project covers

| INTEC Windows Server chapter (POP) | Where |
| --- | --- |
| 1. Introduction: installation, securing local accounts | LAB-SETUP steps 1–3 |
| 2. Server hardening – AD DS: OU best practices, AGDLP, group policy, password management (PSO) | `Build-Lab.ps1` steps 1–5, `Invoke-JML.ps1` |
| 3. Server hardening – file services: share + NTFS permissions, access-based enumeration | `Build-Lab.ps1` step 3 |
| 12. Practice assignments and troubleshooting | the whole project, the tests |

## In three languages (for the CV and LinkedIn)

**EN** · Automated joiner-mover-leaver processing in Active Directory with PowerShell: accounts and role groups follow the HR file, leavers lose access on their date, every change is logged for audit.

**FR** · Automatisation des arrivées, mutations et départs dans Active Directory avec PowerShell : les comptes et groupes suivent le fichier RH, les départs perdent leurs accès à la date prévue, chaque modification est journalisée pour l’audit.

**NL** · Geautomatiseerde in-, door- en uitstroom in Active Directory met PowerShell: accounts en rolgroepen volgen het HR-bestand, vertrekkers verliezen hun toegang op hun datum, elke wijziging wordt gelogd voor audit.

Interview story in 3 languages: [docs/interview.md](docs/interview.md).

## Next exercise

Add a `-Remediate` switch to `Get-AccessReport.ps1`. It should remove the groups of disabled accounts and disable accounts unused for 90 days, with `-WhatIf` and a log, the same as the JML script.

# Sample run (simulation, fictional data)

Generated with the commands in the README, as of 2027-01-04. Run them yourself: the output is the same.

## 1. Access review before

```text
Sam      Department Enabled Finding                 Detail
---      ---------- ------- -------                 ------
nmaes    HR            True NOT_IN_ROLE             G_App_ERP
kbenali  Sales         True STALE_ACCOUNT           last sign-in 2026-09-15 (111 days)
jwouters Finance      False LEAVER_STILL_HAS_ACCESS G_Finance_Users; G_App_ERP
```

## 2. JML run (the log is the audit evidence)

```text
EmployeeId Sam        Action Change                                                         Result
---------- ---        ------ ------                                                         ------
E1004      ldubois    Leaver Disable account                                                Done
E1004      ldubois    Leaver Remove from G_Sales_Users                                      Done
E1004      ldubois    Leaver Remove from G_App_CRM                                          Done
E1004      ldubois    Leaver Move to OU=Disabled,OU=Lab,DC=lab,DC=local                     Done
E1007      eclaes     Leaver Disable account                                                Done
E1007      eclaes     Leaver Remove from G_HR_Users                                         Done
E1007      eclaes     Leaver Remove from G_App_Payroll                                      Done
E1007      eclaes     Leaver Move to OU=Disabled,OU=Lab,DC=lab,DC=local                     Done
E1002      tpeeters   Mover  Remove from G_Sales_Users                                      Done
E1002      tpeeters   Mover  Remove from G_App_CRM                                          Done
E1002      tpeeters   Mover  Add to G_HR_Users                                              Done
E1002      tpeeters   Mover  Add to G_App_Payroll                                           Done
E1002      tpeeters   Mover  Set department HR, title HR Business Partner                   Done
E1002      tpeeters   Mover  Move to OU=HR,OU=Users,OU=Lab,DC=lab,DC=local                  Done
E1006      kbenali    Mover  Remove from G_Sales_Users                                      Done
E1006      kbenali    Mover  Remove from G_App_CRM                                          Done
E1006      kbenali    Mover  Add to G_Finance_Users                                         Done
E1006      kbenali    Mover  Add to G_App_ERP                                               Done
E1006      kbenali    Mover  Set department Finance, title Controller                       Done
E1006      kbenali    Mover  Move to OU=Finance,OU=Users,OU=Lab,DC=lab,DC=local             Done
E1001      ajanssens  Joiner Employee ID already exists (rehire or duplicate): manual check Skipped
E2001      elambert   Joiner Create account in OU=Finance,OU=Users,OU=Lab,DC=lab,DC=local   Done
E2001      elambert   Joiner Add to G_Finance_Users                                         Done
E2001      elambert   Joiner Add to G_App_ERP                                               Done
E2002      yhaddad    Joiner Create account in OU=Sales,OU=Users,OU=Lab,DC=lab,DC=local     Done
E2002      yhaddad    Joiner Add to G_Sales_Users                                           Done
E2002      yhaddad    Joiner Add to G_App_CRM                                               Done
E2003      lvermeulen Joiner Create account in OU=IT,OU=Users,OU=Lab,DC=lab,DC=local        Done
E2003      lvermeulen Joiner Add to G_IT_Users                                              Done
E2003      lvermeulen Joiner Add to G_IT_Helpdesk                                           Done
E2004                 Joiner Effective 2027-02-01, not yet                                  Pending
E2005                 Joiner Department 'Legal' not in role map                             Error
E2006      jwouters2  Joiner Create account in OU=IT,OU=Users,OU=Lab,DC=lab,DC=local        Done
E2006      jwouters2  Joiner Add to G_IT_Users                                              Done
E2006      jwouters2  Joiner Add to G_IT_Helpdesk                                           Done
```

## 3. Access review after

```text
Sam      Department Enabled Finding                 Detail
---      ---------- ------- -------                 ------
nmaes    HR            True NOT_IN_ROLE             G_App_ERP
kbenali  Finance       True STALE_ACCOUNT           last sign-in 2026-09-15 (111 days)
jwouters Finance      False LEAVER_STILL_HAS_ACCESS G_Finance_Users; G_App_ERP
```

## What this shows

- 2 leavers lost all access on their date; 2 movers swapped roles, old rights removed first; 4 joiners got exactly their role groups.
- 3 rows were stopped on purpose: a duplicate employee ID, a future date and an unknown department. A script that guesses is a risk.
- The 3 findings that remain were there before and are not JML changes: an old leaver still in groups, an HR user with ERP access, an account unused for 111 days. The report finds them so a human can decide; fixing them is the next exercise.

# Sample run (rules mode, as of 2026-12-19, fictional data)

```text
=== REQ-001 [en] -> bitlocker SOP-07 (P2 - user blocked) mode=rules
  Ask:   48-digit key ID shown on screen (first 8 characters) | User present with badge?
  Next:  Verify identity in person
  HUMAN ONLY: identity check, giving the key
  Reply: Thanks, we received your request (BitLocker recovery key). A technician will follow up.
  Note:
    Request: Hi, my laptop shows a BitLocker screen asking for a recovery key after the update. Asset L
    Type: BitLocker recovery key [SOP-07, P2 - user blocked]
    Next: Verify identity in person
    Waiting for: 48-digit key ID shown on screen (first 8 characters), User present with badge?

=== REQ-002 [fr] -> phishing SOP-12 (P1 if clicked, P3 if only received) mode=rules
  Ask:   Did the user click or enter a password? | Time received | Sender address (do not forward the mail to others)
  Next:  If clicked or password entered: disconnect device from network, call security now
  HUMAN ONLY: security escalation, device isolation
  Reply: Merci, nous avons bien reçu votre demande (Phishing / suspicious email). Un technicien revient vers vous.
  Note:
    Request: Bonjour, j'ai cliqué sur un lien dans un mail suspect et j'ai tapé mon mot de passe.
    Type: Phishing / suspicious email [SOP-12, P1 if clicked, P3 if only received]
    Next: If clicked or password entered: disconnect device from network, call security now
    Waiting for: Did the user click or enter a password?, Time received, Sender address (do not forward the mail to others)

=== REQ-003 [nl] -> printing SOP-09 (P4) mode=rules
  Ask:   Printer name / location | Error on the printer screen | One user or all?
  Next:  Check printer status and queue
  Reply: Bedankt, we hebben je aanvraag ontvangen (Printing). Een technieker neemt contact op.
  Note:
    Request: Mijn printer op de 3de verdieping geeft een papierstoring.
    Type: Printing [SOP-09, P4]
    Next: Check printer status and queue
    Waiting for: Printer name / location, Error on the printer screen, One user or all?

=== REQ-004 [en] -> new_arrival SOP-01 (P3 - planned) mode=rules
  Ask:   Start date | Manager name and approval | Role / department | Desk or site
  Next:  Check the signed request and manager approval
  HUMAN ONLY: identity check, account creation, device handover
  Reply: Thanks, we received your request (New arrival (onboarding)). A technician will follow up.
  Note:
    Request: A new employee starts Monday in Finance, please prepare everything.
    Type: New arrival (onboarding) [SOP-01, P3 - planned]
    Next: Check the signed request and manager approval
    Waiting for: Start date, Manager name and approval, Role / department, Desk or site

=== REQ-005 [fr] -> incident SOP-11 (P1 - immediate) mode=rules
  Ask:   How many users | Since when | Which service
  Next:  Call the service desk / major incident line now
  HUMAN ONLY: declaring the incident
  Reply: Merci, nous avons bien reçu votre demande (Incident (many users / service down)). Un technicien revient vers vous.
  Note:
    Request: Plus de réseau pour tout le monde au 2e étage, panne générale depuis 9h.
    Type: Incident (many users / service down) [SOP-11, P1 - immediate]
    Next: Call the service desk / major incident line now
    Waiting for: How many users, Since when, Which service

=== REQ-006 [nl] -> sign_in SOP-06 (P2 - user blocked) mode=rules
  Ask:   Error message (exact text) | Which system | Can the user receive MFA codes?
  Next:  Verify identity in person with badge (never by email or phone only)
  HUMAN ONLY: identity check, password reset
  Reply: Bedankt, we hebben je aanvraag ontvangen (Sign-in problem (password, MFA, locked)). Een technieker neemt contact op.
  Note:
    Request: Ik kan niet inloggen, mijn account is geblokkeerd na een nieuw wachtwoord.
    Type: Sign-in problem (password, MFA, locked) [SOP-06, P2 - user blocked]
    Next: Verify identity in person with badge (never by email or phone only)
    Waiting for: Error message (exact text), Which system, Can the user receive MFA codes?

=== REQ-007 [en] -> broken_hardware SOP-10 (P3, loaner if blocked) mode=rules
  Ask:   What happened | Is the user blocked? (loaner SOP-13)
  Next:  Check warranty in the inventory
  HUMAN ONLY: warranty claim
  Reply: Thanks, we received your request (Broken hardware (repair / RMA)). A technician will follow up.
  Note:
    Request: The screen of LAB-LT-0177 is cracked, it fell from the desk.
    Type: Broken hardware (repair / RMA) [SOP-10, P3, loaner if blocked]
    Next: Check warranty in the inventory | Check: Warranty ended 2026-11-30: no free RMA
    Waiting for: What happened, Is the user blocked? (loaner SOP-13)

=== REQ-008 [en] -> departure SOP-02 (P2 - on the last day) mode=rules
  Ask:   Last working day | Manager confirmation | Devices to collect
  Next:  Confirm last day with HR/manager
  HUMAN ONLY: account disable, device collection
  Reply: Thanks, we received your request (Departure (offboarding)). A technician will follow up.
  Note:
    Request: Ben leaves the company, his last day is Friday. Please collect his devices.
    Type: Departure (offboarding) [SOP-02, P2 - on the last day]
    Next: Confirm last day with HR/manager
    Waiting for: Last working day, Manager confirmation, Devices to collect

=== REQ-009 [fr] -> account_request SOP-05 (P3) mode=rules
  Ask:   Which resource | Business reason | Manager / owner approval
  Next:  Check approval from the resource owner
  HUMAN ONLY: access change, approval check
  Reply: Merci, nous avons bien reçu votre demande (Account or access request). Un technicien revient vers vous.
  Note:
    Request: J'ai besoin d'accès au dossier partagé du projet Delta.
    Type: Account or access request [SOP-05, P3]
    Next: Check approval from the resource owner
    Waiting for: Which resource, Business reason, Manager / owner approval

=== REQ-010 [nl] -> desk_check SOP-14 (P4) mode=rules
  Ask:   Desk number | What does not work | Laptop model
  Next:  Check cables and docking firmware
  Reply: Bedankt, we hebben je aanvraag ontvangen (Desk / workplace check). Een technieker neemt contact op.
  Note:
    Request: Mijn tweede scherm doet niets meer via het docking station op werkplek B-214.
    Type: Desk / workplace check [SOP-14, P4]
    Next: Check cables and docking firmware
    Waiting for: Desk number, What does not work, Laptop model

=== REQ-011 [en] -> unclear  (triage now) mode=rules
  Ask:   What exactly is not working? | Exact error message | Asset tag (LAB-LT-xxxx)
  Next:  Human decides the type
  HUMAN ONLY: decide type
  Reply: Thanks. Can you tell us what is not working, the exact error and your asset tag (LAB-LT-xxxx)?
  Note:
    Request: Hello, it doesn't work. Can you come?
    Type: Unclear: needs human triage
    Next: Human decides the type
    Waiting for: What exactly is not working?, Exact error message, Asset tag (LAB-LT-xxxx)

=== REQ-012 [en] -> loaner SOP-13 (P3) mode=rules
  Ask:   How long | Reason (repair, visitor) | Manager OK
  Next:  Pick a loaner from stock
  HUMAN ONLY: device handover
  Reply: Thanks, we received your request (Loaner device). A technician will follow up.
  Note:
    Request: We need a loaner laptop for a consultant for two weeks.
    Type: Loaner device [SOP-13, P3]
    Next: Pick a loaner from stock
    Waiting for: How long, Reason (repair, visitor), Manager OK
```

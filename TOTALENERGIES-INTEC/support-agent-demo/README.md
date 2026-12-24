# On-site IT support triage agent (demo)

**Problem.** On-site IT support gets requests by mail, chat and at the desk, in French, Dutch and English. Each one needs the right protocol, the right questions and a clean ticket note. Sorting them by hand is slow and easy to get wrong, especially for phishing and outages, where minutes count.

**What I built.** A small agent that reads a request and:

1. sorts it into one of 14 protocol types (SOP-01 to SOP-14);
2. asks only for the information that is missing;
3. shows the next protocol step;
4. drafts a reply in the requester's language;
5. drafts a 4-line ticket note.

**It never acts.** It does not reset passwords, hand out BitLocker keys, wipe devices, change access or close tickets. The steps that need a human come from `data/protocols.json`, never from the model.

All data is fictional (`lab.local`, `LAB-LT-xxxx`).

## Run

```bash
python agent.py                       # offline rules mode, all 12 demo requests
```

```bash
python agent.py --id REQ-007          # one request
```

```bash
python agent.py --text "Mijn printer werkt niet"
```

```bash
python -m pytest -q                   # 22 tests, no key needed
```

Claude mode (optional) needs `pip install -r requirements.txt` and credentials: `ant auth login` or set `ANTHROPIC_API_KEY`.

```bash
python agent.py --mode claude --id REQ-011
```

Output for all requests: [sample-run.md](sample-run.md).

## How it works

| Part | Rules mode (default) | Claude mode |
|---|---|---|
| Sort | Counts keyword hits in FR, NL and EN. Phishing and incidents win over everything else. No hit, or a tie between types: **unclear → human decides**. | Claude (Opus 5.5, low effort) picks the type and may call read-only tools. |
| Tools | none | `get_protocol` and `lookup_inventory` (read-only); `submit_triage` to finish |
| Safety | Human-only steps are always read from the protocol file. `actions_taken` is always empty. | Same. An unknown type becomes "unclear". If Claude refuses or never submits, the agent falls back to rules mode and says so. |
| Inventory | Asset tags are checked against `data/inventory.csv`. It warns on an unknown tag or an expired warranty. | Same |

## Results on the demo set

- All 12 fictional requests (FR/NL/EN) are routed to the expected protocol.
- A vague request ("it doesn't work") is sent to a human with 3 questions.
- A phishing request that also mentions a password goes to SOP-12 (security), not to the password-reset protocol.
- A cracked screen on a laptop whose warranty has ended is flagged "no free RMA" before anyone opens a repair.

## Design choices (interview talking points)

- **The agent drafts, the human decides.** Identity checks, keys, wipes and access changes stay with a person. This matches the AGDLP and segregation-of-duties ideas from the Windows Server project.
- **Gates live in data, not in the prompt.** A model cannot remove a human-only step, because the code merges it from the file after the model answers.
- **Offline first.** The rules mode runs with no key, no network and no ticket data. It works as a baseline, and as a fallback when Claude is unavailable.
- **Real use needs company approval.** In a real company: use only company-approved AI tools, get the manager's OK, use no personal data in prompts, and export totals only.

## INTEC link

| Module | What this shows |
|---|---|
| Windows Client | BitLocker, sign-in, printing and docking protocols |
| Windows Server | Accounts and access by approval only (SOP-05) |
| CCST Cybersecurity | Phishing first, identity checks, least privilege |
| Network Essentials | One user vs. many users → incident (SOP-11) |

## CV line

- **EN:** Built a multilingual (FR/NL/EN) IT support triage agent in Python: it maps requests to 14 SOPs, keeps human approval for every sensitive step, and runs offline or with the Claude API (22 automated tests).
- **FR :** Développement d'un agent de tri du support IT multilingue (FR/NL/EN) en Python : il associe chaque demande à l'une des 14 procédures, garde une validation humaine pour chaque étape sensible, et fonctionne hors ligne ou avec l'API Claude (22 tests automatisés).
- **NL:** Een meertalige (FR/NL/EN) IT-support-triage-agent gebouwd in Python: hij koppelt elke aanvraag aan een van 14 procedures, laat elke gevoelige stap door een mens goedkeuren, en werkt offline of met de Claude API (22 geautomatiseerde tests).

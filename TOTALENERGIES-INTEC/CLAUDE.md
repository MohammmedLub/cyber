# Project memory: TotalEnergies × INTEC learning project

Goal: help the owner recognise an IT problem fast, ask the right questions, follow the right protocol, know when to escalate, and show this as portfolio work (target: on-site IT / IT support job in Belgium).

Read `docs/PROGRESS.md` before starting work. Update it at the end.

## Parts
- `index.html` + `assets/`: reference site, NL/FR. Text lives in `assets/content*.js`.
- `it-map.html`: one-page connection map, EN/FR/NL.
- `workplace/`: simulator, EN/FR/NL/AR. `engine.js` = rules, `data.js` = people, tickets, texts, `company.js` = the first screen: departments, steps, systems, problems (EN/AR), `guide.js` = chat lines and step texts, `app.js` = desktop, windows and apps.
- `pipeline/incidents.py`: export -> anonymous Parquet -> totals (Polars, DuckDB).
- `support-agent-demo/`: ticket triage demo in Python.

## Rules
- This repository is public. Never add company data: names, e-mail, ticket numbers, device names, internal links, screenshots, internal figures. Incident exports never enter git (`pipeline/data/` is ignored).
- Simulator data is fictional. Say so on screen.
- Do not invent causes or solutions for real incidents. Unknown stays "not classified".
- No build step and no network calls in the web parts: they must open by double-click.
- A new mission needs: ticket in `seed`, a `fault` rule in `fixed()`, a `story` in 4 languages, `changed` and `step` texts in `guide.js`, steps in `stepsOf()`, a full-score path in the tests.

## Checks
```
node --test workplace/tests/engine.test.js
python -m pytest pipeline/tests support-agent-demo/tests
```

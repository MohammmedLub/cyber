# Audit, 24 December 2026

Scope: `TOTALENERGIES-INTEC/`. The rest of the repository (`PROJECTS/`, `ROADMAPS/` ...) is a copy of a public cybersecurity collection and was only listed, not reviewed.

## What existed and works
| Part | Checked | Result |
|---|---|---|
| Site: 23 sections, 14 protocols, 14 process diagrams, 25 problem cards | Loaded in a browser | No script errors, no dead internal links, no duplicate ids |
| IT map: 16 parts, 5 cases | Every step in 3 languages | No errors |
| Triage demo | 22 tests, earlier this week | Passed |

## Gaps
| # | Gap | Answer | Status |
|---|---|---|---|
| 1 | Screens were pictures: no tool shared data with another | `workplace/` on one data model | Done |
| 2 | Nothing could read a large incident export | `pipeline/` | Done, tested on invented data only |
| 3 | No link between department, process, application and infrastructure that reacts to a fault | Company map in `workplace/` | Done, general model |
| 4 | No Arabic | Simulator in 4 languages | Done there; site stays NL/FR, map EN/FR/NL |
| 5 | Problem and change management only as text | Simple flow in the outage mission | Basic |
| 6 | Problem texts exist in three places (site, map, simulator) | Make one source | Open |
| 7 | Protocols not based on real frequency | Needs an authorised export | Waiting |

## How the parts depend on each other
```
incident export -> pipeline -> report.json -> workplace: Incident totals
data.js (people, devices, services, tickets) -> engine.js (rules) -> all workplace screens
site start page -> it-map.html, workplace/
```

## Proposed technology that was not used
| Proposal | Decision |
|---|---|
| React, React Flow, FastAPI, SQLite | Not needed: the page opens by double-click on a locked-down laptop, without installation |
| Polars, DuckDB, Parquet | Used |
| Ollama, Qdrant | Later, only if keyword search is not good enough |
| 20 agents | None. One rules file with tests does the control work; agents would add cost, not quality |

## Acceptance criteria used
1. Every mission can be finished with 100 points and no incident counts as solved before work is done.
2. An unsafe action (no identity check, restart of an infected laptop, wipe in the wrong order, change without approval) is refused or costs points.
3. A change in one tool is visible in the others and survives a page reload.
4. Every text exists in 4 languages; no sideways page scroll at 360 px.
5. 2 million rows are processed on a normal computer and no name reaches the output.

"""On-site IT support triage agent (demo, fictional data).

The agent READS a request, SORTS it into one of 14 protocol types, ASKS for
missing info, SHOWS the next protocol step and DRAFTS a 4-line ticket note.
It never acts: no reset, no key, no wipe, no access change, no ticket close.
Human-only steps come from protocols.json, never from the model.

Modes:
  rules   offline keyword scoring (default, no key needed)
  claude  Claude API with read-only tools (needs ANTHROPIC_API_KEY or `ant auth login`)

Usage:
  python agent.py                      # triage all demo requests
  python agent.py --id REQ-002         # one request
  python agent.py --text "printer jam" # free text
  python agent.py --mode claude --id REQ-011
"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE / "data"
ASSET_RE = re.compile(r"\bLAB-LT-\d{4}\b", re.IGNORECASE)
SAFETY_FIRST = ("phishing", "incident")  # any hit on these wins: security and outages first
MODEL = "claude-opus-5-5"

REPLY = {
    "en": "Thanks, we received your request ({name}). A technician will follow up.",
    "fr": "Merci, nous avons bien reçu votre demande ({name}). Un technicien revient vers vous.",
    "nl": "Bedankt, we hebben je aanvraag ontvangen ({name}). Een technieker neemt contact op.",
}
UNCLEAR_REPLY = {
    "en": "Thanks. Can you tell us what is not working, the exact error and your asset tag (LAB-LT-xxxx)?",
    "fr": "Merci. Pouvez-vous préciser ce qui ne marche pas, le message d'erreur exact et votre numéro d'asset (LAB-LT-xxxx) ?",
    "nl": "Bedankt. Kun je zeggen wat er niet werkt, de exacte foutmelding en je assetnummer (LAB-LT-xxxx)?",
}


def load_protocols() -> dict[str, dict]:
    return {p["id"]: p for p in json.loads((DATA / "protocols.json").read_text(encoding="utf-8"))}


def load_inventory() -> dict[str, dict]:
    with open(DATA / "inventory.csv", newline="", encoding="utf-8") as f:
        return {row["asset_tag"].upper(): row for row in csv.DictReader(f)}


def load_requests() -> list[dict]:
    lines = (DATA / "requests.jsonl").read_text(encoding="utf-8").splitlines()
    return [json.loads(line) for line in lines if line.strip()]


def guess_lang(text: str) -> str:
    t = f" {text.lower()} "
    fr = sum(w in t for w in (" je ", " j'", " le ", " la ", " mon ", " pour ", " bonjour", " merci", " est "))
    nl = sum(w in t for w in (" ik ", " mijn ", " het ", " een ", " niet ", " op ", " geen ", " werkt "))
    return "fr" if fr > max(nl, 1) else "nl" if nl > max(fr, 1) else "en"


def inventory_facts(text: str, inventory: dict, as_of: dt.date) -> list[dict]:
    facts = []
    for tag in sorted({m.upper() for m in ASSET_RE.findall(text)}):
        row = inventory.get(tag)
        if row is None:
            facts.append({"asset_tag": tag, "found": False, "warning": "Asset tag not in inventory: check the label"})
            continue
        warranty_ok = dt.date.fromisoformat(row["warranty_end"]) >= as_of
        facts.append({"asset_tag": tag, "found": True, "model": row["model"], "status": row["status"],
                      "warranty_ok": warranty_ok,
                      **({} if warranty_ok else {"warning": f"Warranty ended {row['warranty_end']}: no free RMA"})})
    return facts


def score(text: str, protocols: dict) -> dict[str, int]:
    t = text.lower()
    return {pid: sum(k in t for k in p["keywords"]) for pid, p in protocols.items()}


def classify(text: str, protocols: dict) -> tuple[str, list[str]]:
    """Return (type_id or 'unclear', candidates)."""
    scores = score(text, protocols)
    for pid in SAFETY_FIRST:
        if scores[pid] > 0:
            return pid, [pid]
    best = max(scores.values())
    if best == 0:
        return "unclear", []
    top = [pid for pid, s in scores.items() if s == best]
    return (top[0], top) if len(top) == 1 else ("unclear", top)


def build_result(req: dict, type_id: str, candidates: list[str], protocols: dict, facts: list[dict],
                 questions: list[str] | None = None, reply: str | None = None, mode: str = "rules") -> dict:
    lang = req.get("lang") or guess_lang(req["text"])
    if type_id == "unclear":
        p = None
        questions = questions or ["What exactly is not working?", "Exact error message", "Asset tag (LAB-LT-xxxx)"]
        next_step = "Human decides the type" + (f" (candidates: {', '.join(candidates)})" if candidates else "")
        gates = ["decide type"]
        reply = reply or UNCLEAR_REPLY.get(lang, UNCLEAR_REPLY["en"])
    else:
        p = protocols[type_id]
        if questions is None:
            questions = [q for q in p["ask"] if not (facts and q.lower().startswith(("asset tag", "current asset")))]
        next_step = p["steps"][0]
        gates = p["human_only"]  # always from the file, never from the model
        reply = reply or REPLY.get(lang, REPLY["en"]).format(name=p["name"])
    warnings = [f["warning"] for f in facts if "warning" in f]
    label = f"{p['name']} [{p['sop']}, {p['urgency']}]" if p else "Unclear: needs human triage"
    note = [
        f"Request: {req['text'][:90]}",
        f"Type: {label}",
        f"Next: {next_step}" + (f" | Check: {'; '.join(warnings)}" if warnings else ""),
        f"Waiting for: {', '.join(questions) if questions else 'nothing'}",
    ]
    return {"id": req.get("id", "FREE-TEXT"), "mode": mode, "lang": lang, "type": type_id,
            "sop": p["sop"] if p else None, "urgency": p["urgency"] if p else "triage now",
            "questions": questions, "next_step": next_step, "human_only": gates,
            "inventory": facts, "reply_draft": reply, "ticket_note": note,
            "actions_taken": [], "inventory_reminder": "Update the asset record if a device moved."}


def triage_rules(req: dict, protocols: dict, inventory: dict, as_of: dt.date) -> dict:
    type_id, candidates = classify(req["text"], protocols)
    return build_result(req, type_id, candidates, protocols, inventory_facts(req["text"], inventory, as_of))


# ---------------------------------------------------------------- Claude mode
TOOLS = [
    {"name": "get_protocol", "strict": True,
     "description": "Read-only. Return one support protocol (SOP) by type id: questions to ask, steps, human-only steps.",
     "input_schema": {"type": "object", "additionalProperties": False, "required": ["type_id"],
                      "properties": {"type_id": {"type": "string"}}}},
    {"name": "lookup_inventory", "strict": True,
     "description": "Read-only. Look up a device by asset tag (format LAB-LT-0000): model, status, warranty.",
     "input_schema": {"type": "object", "additionalProperties": False, "required": ["asset_tag"],
                      "properties": {"asset_tag": {"type": "string"}}}},
    {"name": "submit_triage", "strict": True,
     "description": "Submit the final triage. Call exactly once, at the end. type_id is a protocol id or 'unclear'.",
     "input_schema": {"type": "object", "additionalProperties": False,
                      "required": ["type_id", "questions", "reply_to_user"],
                      "properties": {"type_id": {"type": "string"},
                                     "questions": {"type": "array", "items": {"type": "string"}},
                                     "reply_to_user": {"type": "string"}}}},
]


def system_prompt(protocols: dict) -> str:
    types = "\n".join(f"- {pid}: {p['name']} ({p['sop']})" for pid, p in protocols.items())
    return (
        "You triage on-site IT support requests for a fictional lab company. You only read and draft: "
        "you never reset passwords, give BitLocker keys, wipe devices, change access or close tickets.\n"
        f"Protocol types:\n{types}\n"
        "Steps: 1) pick the type; phishing and incidents (many users) win over everything else. "
        "2) call get_protocol for it, and lookup_inventory for any asset tag in the request. "
        "3) list only the questions whose answers are not already in the request. "
        "4) write a 1-2 sentence reply in the requester's language (FR, NL or EN), no promises, no secrets. "
        "5) call submit_triage. If the request is too vague to pick one type, use type_id 'unclear'."
    )


def run_tool(name: str, args: dict, protocols: dict, inventory: dict, as_of: dt.date) -> tuple[str, bool]:
    if name == "get_protocol":
        p = protocols.get(args.get("type_id", ""))
        return (json.dumps(p), False) if p else (f"Unknown type_id. Valid: {', '.join(protocols)}", True)
    if name == "lookup_inventory":
        facts = inventory_facts(str(args.get("asset_tag", "")), inventory, as_of)
        return (json.dumps(facts[0]), False) if facts else ("Not an asset tag (format LAB-LT-0000)", True)
    return f"Unknown tool {name}", True


def triage_claude(req: dict, protocols: dict, inventory: dict, as_of: dt.date, max_turns: int = 6) -> dict:
    import anthropic  # only needed in this mode

    client = anthropic.Anthropic()
    messages = [{"role": "user", "content": f"Request {req.get('id', '')}:\n{req['text']}"}]
    for _ in range(max_turns):
        response = client.beta.messages.create(
            model=MODEL, max_tokens=16000,
            thinking={"type": "adaptive"}, output_config={"effort": "low"},
            betas=["server-side-fallback-2026-07-01"], fallbacks="default",
            system=system_prompt(protocols), tools=TOOLS, messages=messages,
        )
        if response.stop_reason == "refusal":
            break
        messages.append({"role": "assistant", "content": response.content})
        calls = [b for b in response.content if b.type == "tool_use"]
        if not calls:
            messages.append({"role": "user", "content": "Call submit_triage now."})
            continue
        results = []
        for call in calls:
            if call.name == "submit_triage":
                args = call.input
                type_id = args["type_id"] if args["type_id"] in protocols else "unclear"
                facts = inventory_facts(req["text"], inventory, as_of)
                return build_result(req, type_id, [], protocols, facts, questions=list(args["questions"]),
                                    reply=args["reply_to_user"], mode="claude")
            content, is_error = run_tool(call.name, call.input, protocols, inventory, as_of)
            results.append({"type": "tool_result", "tool_use_id": call.id, "content": content, "is_error": is_error})
        messages.append({"role": "user", "content": results})
    # model refused or never submitted: fall back to the offline rules, say so
    result = triage_rules(req, protocols, inventory, as_of)
    result["mode"] = "claude->rules fallback"
    return result


# ---------------------------------------------------------------- CLI
def render(r: dict) -> str:
    lines = [f"=== {r['id']} [{r['lang']}] -> {r['type']} {r['sop'] or ''} ({r['urgency']}) mode={r['mode']}"]
    if r["questions"]:
        lines.append("  Ask:   " + " | ".join(r["questions"]))
    lines.append(f"  Next:  {r['next_step']}")
    if r["human_only"]:
        lines.append("  HUMAN ONLY: " + ", ".join(r["human_only"]))
    lines.append(f"  Reply: {r['reply_draft']}")
    lines.append("  Note:")
    lines += [f"    {n}" for n in r["ticket_note"]]
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--mode", choices=["rules", "claude"], default="rules")
    ap.add_argument("--id", help="triage one demo request, e.g. REQ-002")
    ap.add_argument("--text", help="triage free text instead of the demo file")
    ap.add_argument("--asof", default=dt.date.today().isoformat(), help="date for warranty checks (YYYY-MM-DD)")
    ap.add_argument("--json", action="store_true", help="print JSON instead of text")
    a = ap.parse_args(argv)

    protocols, inventory, as_of = load_protocols(), load_inventory(), dt.date.fromisoformat(a.asof)
    reqs = [{"id": "FREE-TEXT", "text": a.text}] if a.text else load_requests()
    if a.id:
        reqs = [r for r in reqs if r["id"] == a.id]
        if not reqs:
            print(f"No request {a.id}", file=sys.stderr)
            return 2
    triage = triage_claude if a.mode == "claude" else triage_rules
    results = [triage(r, protocols, inventory, as_of) for r in reqs]
    print(json.dumps(results, ensure_ascii=False, indent=2) if a.json else "\n\n".join(map(render, results)))
    return 0


if __name__ == "__main__":
    sys.exit(main())

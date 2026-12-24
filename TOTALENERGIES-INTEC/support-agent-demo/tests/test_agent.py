import datetime as dt
import sys
import types
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import agent  # noqa: E402

AS_OF = dt.date(2026, 12, 19)
EXPECTED = {
    "REQ-001": "bitlocker", "REQ-002": "phishing", "REQ-003": "printing", "REQ-004": "new_arrival",
    "REQ-005": "incident", "REQ-006": "sign_in", "REQ-007": "broken_hardware", "REQ-008": "departure",
    "REQ-009": "account_request", "REQ-010": "desk_check", "REQ-011": "unclear", "REQ-012": "loaner",
}


@pytest.fixture(scope="module")
def ctx():
    return agent.load_protocols(), agent.load_inventory()


def test_fourteen_protocols_with_sop(ctx):
    protocols, _ = ctx
    assert len(protocols) == 14
    assert sorted(p["sop"] for p in protocols.values()) == [f"SOP-{i:02d}" for i in range(1, 15)]


@pytest.mark.parametrize("req", agent.load_requests(), ids=lambda r: r["id"])
def test_rules_classify_demo_requests(req, ctx):
    assert agent.triage_rules(req, *ctx, AS_OF)["type"] == EXPECTED[req["id"]]


def test_safety_first_phishing_beats_password(ctx):
    r = agent.triage_rules({"text": "I clicked a link in a phishing mail and typed my password"}, *ctx, AS_OF)
    assert r["type"] == "phishing" and "security escalation" in r["human_only"]


def test_agent_never_acts(ctx):
    for req in agent.load_requests():
        r = agent.triage_rules(req, *ctx, AS_OF)
        assert r["actions_taken"] == []
        assert len(r["ticket_note"]) == 4


def test_bitlocker_key_is_human_only(ctx):
    r = agent.triage_rules({"text": "BitLocker recovery key please"}, *ctx, AS_OF)
    assert "giving the key" in r["human_only"]


def test_asset_known_question_dropped_and_warranty_flagged(ctx):
    r = agent.triage_rules({"text": "Screen of LAB-LT-0177 is cracked"}, *ctx, AS_OF)
    assert not any(q.lower().startswith("asset tag") for q in r["questions"])
    assert "Warranty ended" in r["ticket_note"][2]


def test_unknown_asset_tag_warned(ctx):
    facts = agent.inventory_facts("laptop LAB-LT-9999 broken", ctx[1], AS_OF)
    assert facts == [{"asset_tag": "LAB-LT-9999", "found": False,
                      "warning": "Asset tag not in inventory: check the label"}]


def test_reply_in_requester_language(ctx):
    r = agent.triage_rules({"text": "Mijn printer werkt niet"}, *ctx, AS_OF)
    assert r["lang"] == "nl" and r["reply_draft"].startswith("Bedankt")


# ---- Claude mode with a fake client: tests the loop and the gates, no network, no key
def _block(**kw):
    return types.SimpleNamespace(**kw)


class FakeMessages:
    def __init__(self, script):
        self.script, self.calls = list(script), []

    def create(self, **kwargs):
        self.calls.append({**kwargs, "messages": list(kwargs["messages"])})
        return self.script.pop(0)


def install_fake(monkeypatch, script):
    fake_messages = FakeMessages(script)
    client = types.SimpleNamespace(beta=types.SimpleNamespace(messages=fake_messages))
    monkeypatch.setitem(sys.modules, "anthropic", types.SimpleNamespace(Anthropic=lambda: client))
    return fake_messages


def test_claude_loop_uses_tools_then_submits(monkeypatch, ctx):
    script = [
        _block(stop_reason="tool_use", content=[
            _block(type="tool_use", id="t1", name="lookup_inventory", input={"asset_tag": "LAB-LT-0142"})]),
        _block(stop_reason="tool_use", content=[
            _block(type="tool_use", id="t2", name="submit_triage", input={
                "type_id": "bitlocker", "questions": ["Key ID first 8 characters"],
                "reply_to_user": "Thanks, a technician will come to your desk."})]),
    ]
    fake = install_fake(monkeypatch, script)
    req = {"id": "REQ-001", "lang": "en", "text": "BitLocker asks a recovery key, LAB-LT-0142"}
    r = agent.triage_claude(req, *ctx, AS_OF)
    assert r["mode"] == "claude" and r["type"] == "bitlocker"
    assert r["human_only"] == ctx[0]["bitlocker"]["human_only"]  # gates from file, not model
    assert r["actions_taken"] == []
    tool_result = fake.calls[1]["messages"][-1]["content"][0]
    assert tool_result["tool_use_id"] == "t1" and '"found": true' in tool_result["content"]
    assert fake.calls[0]["model"] == "claude-opus-5-5"


def test_claude_unknown_type_becomes_unclear(monkeypatch, ctx):
    install_fake(monkeypatch, [_block(stop_reason="tool_use", content=[
        _block(type="tool_use", id="t1", name="submit_triage",
               input={"type_id": "reset_password_now", "questions": [], "reply_to_user": "ok"})])])
    r = agent.triage_claude({"text": "help"}, *ctx, AS_OF)
    assert r["type"] == "unclear" and r["human_only"] == ["decide type"]


def test_claude_refusal_falls_back_to_rules(monkeypatch, ctx):
    install_fake(monkeypatch, [_block(stop_reason="refusal", content=[])])
    r = agent.triage_claude({"text": "printer paper jam"}, *ctx, AS_OF)
    assert r["mode"] == "claude->rules fallback" and r["type"] == "printing"

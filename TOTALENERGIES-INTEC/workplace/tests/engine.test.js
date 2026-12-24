const test = require("node:test"), assert = require("node:assert/strict");
const E = require("../engine.js"), D = require("../data.js");
const fresh = () => E.clone(D.seed);
const good = (s, n, a) => { const r = E.act(s, n, a); assert.ok(r.ok, n + JSON.stringify(a) + " -> " + r.msg[0]); return r; };
const bad = (s, n, a, msg) => { const r = E.act(s, n, a); assert.ok(!r.ok); if (msg) assert.equal(r.msg, E.M[msg]); };
const NOTE = "Checked and written down.";
function finish(s, id, impact, urgency, code = "Fixed on site") {
  good(s, "setField", { id, field: "impact", value: impact }); good(s, "setField", { id, field: "urgency", value: urgency });
  good(s, "note", { id, text: NOTE }); good(s, "test", { id }); good(s, "resolve", { id, code });
  const t = E.ticket(s, id); assert.equal(t.state, "Resolved"); assert.equal(t.score, 100, id); assert.ok(t.priorityOk);
}
const PRI = { 1: [1, 1], 2: [2, 1], 3: [2, 2], 4: [3, 2], 5: [3, 3] };

test("every mission can be finished with a full score", () => {
  let s = fresh();
  E.run(s, "LAP-05", "ipconfig /all"); good(s, "note", { id: "INC-101", text: NOTE }); good(s, "assign", { id: "INC-101", team: "Network" }); finish(s, "INC-101", ...PRI[3]);
  E.run(s, "LAP-02", "Set-DnsClientServerAddress -InterfaceAlias Ethernet -ResetServerAddresses"); finish(s, "INC-102", ...PRI[3]);
  good(s, "desk", { device: "LAP-01", op: "restart" }); finish(s, "INC-103", ...PRI[3]);
  good(s, "desk", { device: "LAP-06", op: "relogin" }); finish(s, "INC-104", ...PRI[3]);
  good(s, "identity", { id: "INC-105" }); good(s, "entra", { user: "u03", op: "tap" }); finish(s, "INC-105", ...PRI[3]);
  good(s, "askOwner", { id: "INC-106" }); good(s, "entra", { user: "u04", op: "addGroup", group: "GRP-Project-Files" }); finish(s, "INC-106", ...PRI[4]);
  good(s, "desk", { device: "LAP-07", op: "dock" }); finish(s, "INC-107", ...PRI[5]);
  good(s, "note", { id: "INC-108", text: NOTE }); good(s, "assign", { id: "INC-108", team: "Security" }); good(s, "identity", { id: "INC-108" });
  good(s, "entra", { user: "u08", op: "revoke" }); good(s, "entra", { user: "u08", op: "resetPassword" }); finish(s, "INC-108", ...PRI[2]);
  assert.match(E.run(s, "LAP-13", "ipconfig").out, /7A3F-19C2/); good(s, "identity", { id: "INC-112" }); good(s, "entra", { user: "u13", op: "bitlocker", group: "7A3F-19C2" }); finish(s, "INC-112", ...PRI[3]);
  assert.match(E.run(s, "LAP-14", "Get-WinEvent -LogName System -MaxEvents 5").out, /usbdock/); good(s, "desk", { device: "LAP-14", op: "rollback" }); finish(s, "INC-113", ...PRI[3]);
  good(s, "desk", { device: "LAP-15", op: "clean" }); assert.match(E.run(s, "LAP-15", "Get-PSDrive C").out, /116/); finish(s, "INC-114", ...PRI[4]);
  good(s, "desk", { device: "LAP-16", op: "webmail" }); good(s, "desk", { device: "LAP-16", op: "profile" }); finish(s, "INC-115", ...PRI[4]);
  good(s, "desk", { device: "LAP-17", op: "audio" }); finish(s, "INC-116", ...PRI[3]);
  const a = (op, value) => good(s, "asset", { device: "LAP-21", op, value });
  a("cmdb", "Quarantine"); a("stock", "To recycle"); a("apRequest"); a("intuneDelete"); a("entraDelete"); a("wipe"); a("verify"); finish(s, "REQ-201", ...PRI[4]);
  assert.equal(E.device(s, "LAP-21").cmdb, "Retired");
  const e = (user, op, group) => good(s, "entra", { user, op, group });
  e("u10", "disable"); e("u10", "revoke"); e("u10", "mailbox"); e("u10", "licence"); e("u10", "removeGroup", "GRP-Sales"); e("u10", "removeGroup", "GRP-CRM");
  good(s, "asset", { device: "LAP-10", op: "collect" }); finish(s, "REQ-202", ...PRI[3]);
  e("u11", "create"); e("u11", "licence"); good(s, "askOwner", { id: "REQ-203" }); e("u11", "addGroup", "GRP-Procurement");
  good(s, "asset", { device: "LAP-20", op: "give", value: "u11" }); good(s, "identity", { id: "REQ-203" }); e("u11", "tap"); finish(s, "REQ-203", ...PRI[3]);
  D.outage(s); assert.equal(E.isUp(s, "erp"), false); assert.equal(E.isUp(s, "mes"), false); assert.equal(E.isUp(s, "crm"), true);
  good(s, "major", { id: "INC-110" }); E.run(s, "LAP-09", "Test-NetConnection erp.example -Port 3200");
  good(s, "note", { id: "INC-110", text: NOTE }); good(s, "assign", { id: "INC-110", team: "Applications" });
  good(s, "change", { id: "CHG-01", step: "approve" }); good(s, "change", { id: "CHG-01", step: "implement" }); good(s, "problem", { id: "INC-110" });
  finish(s, "INC-110", 1, 1, "Service restored"); assert.equal(E.ticket(s, "INC-111").state, "Resolved"); assert.ok(E.isUp(s, "erp"));
  assert.ok(s.tickets.every(t => t.state === "Resolved"));
});
test("no incident counts as solved before work is done", () => {
  const s = fresh(); D.outage(s);
  for (const t of s.tickets) bad(s, "test", { id: t.id });
});
test("cannot resolve without note, code or test", () => {
  const s = fresh(), id = "INC-107";
  bad(s, "resolve", { id, code: "Fixed on site" }, "needNote"); good(s, "note", { id, text: NOTE });
  bad(s, "resolve", { id, code: "" }, "needCode"); bad(s, "resolve", { id, code: "Fixed on site" }, "needTest");
  bad(s, "note", { id, text: "short" }, "needNote");
});
test("security rules cost points", () => {
  const s = fresh(), score = id => E.ticket(s, id).score;
  bad(s, "entra", { user: "u03", op: "tap" }, "needId"); assert.equal(score("INC-105"), 85); assert.equal(E.user(s, "u03").mfa, "lost phone");
  bad(s, "entra", { user: "u04", op: "addGroup", group: "GRP-Project-Files" }, "needApproval"); assert.equal(score("INC-106"), 85);
  bad(s, "desk", { device: "LAP-08", op: "restart" }, "evidenceLost"); assert.equal(score("INC-108"), 75);
  assert.ok(!E.run(s, "LAP-08", "Restart-Computer").res.ok);
  bad(s, "entra", { user: "u10", op: "delete" }, "noDelete"); bad(s, "entra", { user: "u10", op: "licence" }, "mailFirst");
  bad(s, "entra", { user: "u05", op: "tap" }, "needId");
});
test("Windows and Outlook missions refuse guessing", () => {
  const s = fresh(), key = group => ({ user: "u13", op: "bitlocker", group });
  bad(s, "entra", key("7A3F-19C2"), "needId"); good(s, "identity", { id: "INC-112" }); bad(s, "entra", key("B810-44DE"), "wrongKey");
  bad(s, "desk", { device: "LAP-13", op: "restart" }, "locked"); assert.equal(E.ticket(s, "INC-112").score, 80);
  bad(s, "desk", { device: "LAP-14", op: "rollback" }, "readLog"); bad(s, "desk", { device: "LAP-16", op: "profile" }, "webFirst");
});
test("an attached article is not a test result", () => {
  const s = fresh(); good(s, "attach", { id: "INC-101", code: "NET-001" }); E.act(s, "attach", { id: "INC-101", code: "NET-001" });
  assert.deepEqual(E.ticket(s, "INC-101").kb, ["NET-001"]); assert.equal(E.ticket(s, "INC-101").evidence.length, 0);
});
test("every article sits in exactly one knowledge base", () => {
  const G = require("../guide.js"), D = require("../data.js");
  for (const m of Object.values(D.story)) if (m) assert.equal(G.bases.filter(b => b[1].includes(m.code.split("-")[0])).length, 1, m.code);
});
test("company model is complete and connected", () => {
  const C = require("../company.js"), two = a => assert.ok(Array.isArray(a) && a.length === 2 && a.every(x => x.trim()), JSON.stringify(a)), up = D.seed.services.map(x => x.id);
  const all = [...Object.keys(D.story)];
  for (const [k, x] of Object.entries(C.SYS)) { two(x[0]); two(x[1]); x[2].forEach(n => assert.ok(C.SYS[n], k + n)); x[3].forEach(i => assert.ok(all.includes(i), i)); if (x[4]) assert.ok(up.includes(x[4]), x[4]); }
  for (const [k, d] of Object.entries(C.DEP)) { two(d.n); two(d.d); assert.equal(d.s.length, 4); d.s.forEach(x => { two(x[0]); assert.ok(C.SYS[x[1]], k + x[1]); [2, 3, 4].forEach(i => two(x[i])); assert.ok(C.TEAM[x[5]], x[5]); }); }
  for (const [k, i] of Object.entries(C.PLAY)) { assert.ok(all.includes(i)); assert.ok(C.DEP[k.slice(0, -1)].s[+k.slice(-1)]); }
});
test("people without a ticket cannot be changed", () => { const s = fresh(); bad(s, "entra", { user: "u09", op: "revoke" }, "needTicket"); });
test("escalation needs the right team and evidence", () => {
  const s = fresh(), id = "INC-101";
  bad(s, "assign", { id, team: "Network" }, "needNote"); good(s, "note", { id, text: NOTE });
  bad(s, "assign", { id, team: "Applications" }, "bounceTeam"); bad(s, "assign", { id, team: "Network" }, "bounceEvidence");
  E.run(s, "LAP-05", "help"); bad(s, "assign", { id, team: "Network" }, "bounceEvidence");
  E.run(s, "LAP-05", "ipconfig"); good(s, "assign", { id, team: "Network" });
});
test("retirement order is enforced and devices in use are protected", () => {
  const s = fresh(), a = (op, value, msg) => bad(s, "asset", { device: "LAP-21", op, value }, msg);
  a("wipe", 0, "wipeEarly"); a("apRequest", 0, "apCmdb"); a("entraDelete", 0, "entraBlocked"); a("verify", 0, "verifyFail"); a("cmdb", "Retired", "verifyFail");
  for (const op of ["wipe", "intuneDelete", "entraDelete", "apRequest", "stock"]) bad(s, "asset", { device: "LAP-09", op }, "inUse");
  bad(s, "asset", { device: "LAP-21", op: "give", value: "u11" });
});
test("a change cannot run before approval, a major incident needs proof", () => {
  const s = fresh(); bad(s, "major", { id: "INC-103" }, "majorEarly"); D.outage(s); D.outage(s);
  assert.equal(s.tickets.filter(t => t.id === "INC-110").length, 1);
  E.run(s, "LAP-09", "ipconfig"); good(s, "note", { id: "INC-110", text: NOTE }); good(s, "assign", { id: "INC-110", team: "Applications" });
  bad(s, "change", { id: "CHG-01", step: "implement" }, "chgOrder"); assert.equal(E.isUp(s, "erp"), false);
});
test("console output follows the shared data", () => {
  const s = fresh(), out = (d, c) => E.run(s, d, c).out;
  assert.match(out("LAP-05", "ipconfig"), /169\.254/); assert.match(out("LAP-02", "ping 192.0.2.1"), /Reply/); assert.match(out("LAP-02", "ping intranet.example"), /could not find/);
  assert.match(out("LAP-01", "Get-CimInstance Win32_OperatingSystem"), /restart required/); assert.match(out("LAP-09", "Test-NetConnection erp.example -Port 3200"), /True/);
  assert.match(out("LAP-06", "nslookup intranet.example"), /dns01/); assert.match(out("LAP-06", "Test-NetConnection intranet.example -Port 443"), /False/);
  assert.ok(E.run(s, "LAP-09", "rm -rf /").unknown);
});
test("priority matrix", () => assert.deepEqual([[1, 1], [2, 1], [2, 2], [3, 2], [3, 3]].map(([impact, urgency]) => E.priority({ impact, urgency })), [1, 2, 3, 4, 5]));
test("all texts exist in four languages and every link in the tree leads somewhere", () => {
  const check = (x, path) => { if (Array.isArray(x) && typeof x[0] === "string") { assert.equal(x.length, 4, path); x.forEach(y => assert.ok(y.trim(), path)); assert.match(x[3], /[\u0600-\u06ff]/, path); } else if (x && typeof x === "object") for (const k in x) check(x[k], path + "." + k); };
  check(E.M, "M"); check(D.story, "story"); D.seed.processes.forEach(p => check(p[1], p[0]));
  const s = fresh(); D.outage(s); s.tickets.forEach(t => assert.ok(D.story[t.id], t.id));
  for (const k in D.tree) { check(D.tree[k].q, k); for (const [label, to] of D.tree[k].a) { check(label, k); const [w, id] = to.split(":"); assert.ok(w === "to" ? D.tree[id] : D.story[id], to); } }
});

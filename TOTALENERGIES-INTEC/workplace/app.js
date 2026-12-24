{
const E = Engine, D = Data, G = Guide, $ = i => document.getElementById(i), KEY = "it-workplace-1", LG = ["en", "fr", "nl", "ar"];
const esc = x => String(x ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
let mem = {}; try { mem = JSON.parse(localStorage[KEY] || "{}"); } catch (e) {}
let li = LG.indexOf(new URLSearchParams(location.search).get("lang")); if (li < 0) li = LG.indexOf(mem.l); if (li < 0) li = Math.max(0, LG.indexOf((navigator.language || "").slice(0, 2)));
let s = mem.s || E.clone(D.seed);
/* Progress saved by an older version gets the new missions added. */
for (const k of ["users", "devices", "tickets"]) D.seed[k].forEach(x => { if (!s[k].some(y => y.id === x.id)) s[k].push(E.clone(x)); });
let cur = mem.cur || null, chat = mem.chat || {}, guided = mem.guided !== false, sure = false;
const V = { desk: { p: "inc", id: null, f: "", st: "" }, chat: null, lap: { d: "LAP-05", app: null, set: "net", page: "erp", dm: "" }, entra: { p: "users", id: null, tab: "auth" }, intune: { p: "dev", id: null }, bench: { d: "LAP-21", p: "sys" }, map: null, diag: "start" };
let logs = {}, draft = {}, code = {}, clip = "", shown = {}, busy = null, crashed = {}, loggedOut = {}, rep = window.SAMPLE_REPORT, own = false, seenMap = !!mem.seenMap, subs = mem.subs || {};
const t = a => a[li], u = k => t(G.ui[k]), T = id => E.ticket(s, id), C = () => cur && T(cur);
const save = () => { try { localStorage[KEY] = JSON.stringify({ s, l: LG[li], cur, chat, guided, seenMap, subs }); } catch (e) {} };
const rtl = li => li === 3 ? 'dir="rtl"' : 'dir="ltr"';
const subj = x => E.user(s, x.subject || x.caller), uname = id => esc(E.user(s, id)?.name || "");
const I = { desk: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5", chat: "M5 5h14v10H10l-5 4zM9 10h.01M12 10h.01M15 10h.01", lap: "M5 5h14v10H5zM2 19h20l-2-4H4z", entra: "M12 3l9 8-9 4-9-4zM3 11v4l9 5 9-5v-4", intune: "M3 5h12v9H3zM17 9h4v11h-6v-4M6 18h6", sheet: "M4 4h16v16H4zM4 9h16M4 14h16M10 4v16", bench: "M14 6a4 4 0 0 1 5 5l-9 9-4-4 9-9zM5 5l4 4", map: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4", data: "M4 20V10M10 20V4M16 20v-8M21 20H3",
  gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2", web: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c4 5 4 13 0 18M12 3c-4 5-4 13 0 18", mail: "M3 6h18v12H3zM3 7l9 7 9-7", term: "M3 5h18v14H3zM7 9l3 3-3 3M12 15h5", ev: "M5 3h14v18H5zM8 8h8M8 12h8M8 16h4", dm: "M8 8h8v8H8zM10 4v4M14 4v4M10 16v4M14 16v4M4 10h4M4 14h4M16 10h4M16 14h4", lock: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4", team: "M4 8h11v9H4zM15 11l5-3v9l-5-3" };
const ic = (k, c) => `<span class="ic" style="--c:${c}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg></span>`;
const APPS = { desk: ["Service desk", "#1f5f56"], chat: ["Chat", "#5b5fc7"], lap: ["User's laptop", "#3b4a59"], entra: ["Entra ID", "#0f6cbd"], intune: ["Intune", "#1b7f9c"], sheet: ["Inventory", "#107c41"], bench: ["Workbench", "#8a5a12"], data: ["Incident data", "#6a4b8c"] };
const LAPS = { gear: ["Settings", "#5a6b78"], web: ["Browser", "#1b7fc4"], mail: ["Outlook", "#0f6cbd"], team: ["Teams", "#5b5fc7"], lock: ["Secure access", "#1d7a5c"], term: ["PowerShell", "#23395b"], ev: ["Event Viewer", "#7a5a2a"], dm: ["Device Manager", "#5d5d6b"] };
const b = (a, l, x = "", c = "") => `<button type="button" data-a="${a}" ${x}${c ? ` class="${c}"` : ""}>${esc(l)}</button>`;
const opts = (l, c) => l.map(o => { const [v, n] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${v == c ? " selected" : ""}>${esc(n)}</option>`; }).join("");
const table = (h, r) => `<div class="tw"><table><thead><tr>${h.map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${r.map(c => `<tr>${c.map(x => `<td>${x}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${h.length}">No records</td></tr>`}</tbody></table></div>`;
const pill = (x, c = "") => `<span class="pill ${c}">${esc(x)}</span>`, yn = (v, bad) => pill(v ? "Yes" : "No", v ? (bad ? "r" : "g") : "");
const pr = x => { const p = E.priority(x); return pill(["", "1 - Critical", "2 - High", "3 - Moderate", "4 - Low", "5 - Planning"][p], p < 3 ? "r" : p === 3 ? "y" : ""); };
const sp = x => pill(x.state, x.state === "Resolved" ? "g" : x.state === "New" ? "y" : "");
const lk = (a, l, x) => b(a, l, x, "lk"), side = (items, c, a) => `<nav class="side">${items.map(([k, l]) => `<button type="button" data-a="${a}" data-p="${k}"${k === c ? ' aria-current="true"' : ""}>${esc(l)}</button>`).join("")}</nav>`;
const main = x => x.id !== "INC-111", has = (x, re) => x.evidence.some(e => re.test(e));

/* ---------- windows ---------- */
let wins = [], z = 1;
const small = () => innerWidth <= 900;
function open(k) {
  let w = wins.find(x => x.k === k);
  if (!w) {
    const el = document.createElement("section"), W = $("desktop").clientWidth, H = $("desktop").clientHeight, n = wins.filter(x => x.k !== "chat").length % 3;
    el.className = "win"; el.dataset.w = k; el.setAttribute("aria-label", APPS[k][0]);
    const cw = Math.max(300, Math.min(370, W * .36)), ch = k === "chat";
    Object.assign(el.style, ch ? { left: W - cw - 10 + "px", top: "10px", width: cw + "px", height: H - 20 + "px" } : { left: 10 + n * 14 + "px", top: 10 + n * 14 + "px", width: Math.max(320, W - cw - 30 - n * 14) + "px", height: H - 20 - n * 14 + "px" });
    if (k === "data") el.style.width = Math.min(W - 40, 900) + "px";
    el.innerHTML = `<div class="tb">${ic(k, APPS[k][1])}<b>${esc(APPS[k][0])}</b><button type="button" data-wa="min" aria-label="Minimise ${esc(APPS[k][0])}">–</button><button type="button" data-wa="max" aria-label="Maximise ${esc(APPS[k][0])}">□</button><button type="button" data-wa="close" aria-label="Close ${esc(APPS[k][0])}">✕</button></div><div class="body"></div>`;
    $("desktop").append(el); w = { k, el }; wins.push(w);
  }
  w.el.classList.remove("min"); front(w);
}
function front(w) { w.el.style.zIndex = w.z = ++z; }
const topW = () => wins.filter(w => !w.el.classList.contains("min")).sort((a, c) => c.z - a.z)[0];
function toast(msg, no) { const d = document.createElement("div"); d.textContent = msg; if (no) d.className = "no"; d.dir = "auto"; $("toasts").replaceChildren(d); setTimeout(() => d.remove(), no ? 6000 : 3000); }

/* ---------- service desk ---------- */
const devOf = x => x.device ? E.device(s, x.device) : E.deviceOf(s, x.subject || x.caller);
const R = {};
R.desk = () => {
  const v = V.desk; let p;
  if (v.id && T(v.id)) p = form(T(v.id));
  else if (v.p === "inc" || v.p === "req") {
    const l = s.tickets.filter(x => (x.kind === "incident") === (v.p === "inc") && (!v.st || x.state === v.st) && (x.id + uname(x.caller) + D.story[x.id].title.join()).toLowerCase().includes(v.f.toLowerCase()));
    p = `<h1>${v.p === "inc" ? "Incidents" : "Requests"}</h1><div class="row"><input id="df" placeholder="Search" aria-label="Search" value="${esc(v.f)}"><select id="ds" aria-label="State">${opts([["", "All states"], "New", "In progress", "Resolved"], v.st)}</select></div>` +
      table(["Number", "Priority", "State", "Caller", "Short description", "Assigned to"], l.map(x => [lk("tk", x.id, `data-id="${x.id}"`), pr(x), sp(x), uname(x.caller), `<span dir="auto">${esc(t(D.story[x.id].title))}</span>`, esc(x.team)]));
  } else if (v.p === "chg") p = `<h1>Changes</h1>` + table(["Number", "Service", "State", ""], s.changes.map(c => [c.id, esc(E.service(s, c.service).name), pill(c.state, c.state === "Done" ? "g" : "y"), c.state === "Done" ? "" : `<div class="row">${b("chg", "Approve", `data-id="${c.id}" data-op="approve"`)}${b("chg", "Implement", `data-id="${c.id}" data-op="implement"`)}</div>`]));
  else if (v.p === "prb") p = `<h1>Problems</h1>` + table(["Number", "From", "State"], s.problems.map(x => [x.id, lk("tk", x.ticket, `data-id="${x.ticket}"`), pill(x.state, "y")]));
  else if (v.p === "ci") p = v.d ? asset(E.device(s, v.d)) : `<h1>Assets (CMDB)</h1>` + table(["Device", "Model", "Status", "Assigned to", "Department"], s.devices.map(d => [lk("ci", d.id, `data-id="${d.id}"`), esc(d.model), pill(d.cmdb, d.cmdb === "Quarantine" ? "y" : ""), uname(d.user), esc(E.user(s, d.user)?.dept || "")]));
  else p = know();
  return `<div style="display:contents;--sb:#17332f;--sc:#e2efeb;--sa:#2f6e63">${side([["inc", "Incidents"], ["req", "Requests"], ["chg", "Changes"], ["prb", "Problems"], ["ci", "Assets (CMDB)"], ["kb", "Knowledge"]], v.p, "dp")}</div><div class="pane" data-s="desk${v.p}${v.id || ""}${v.d || ""}${v.kb || ""}${v.base ?? ""}">${p}</div>`;
};
function form(x) {
  const m = D.story[x.id], off = x.state === "Resolved" ? "disabled" : "", d = devOf(x), F = (l, c) => `<label class="fld"><span>${l}</span>${c}</label>`, L = [[1, "1 - High"], [2, "2 - Medium"], [3, "3 - Low"]];
  return `<div class="crumb">${b("tk", "‹ Back to list", 'data-id=""')}</div>
  <div class="cmd"><h1 style="margin-right:auto">${x.id}</h1>${x.kind === "incident" ? b("major", "Declare major incident", off) + b("problem", "Create problem") : ""}${b("askOwner", x.approved ? "Approved by owner ✓" : "Request approval", off)}${b("find", u("find"))}${b("resolve", "Resolve", off + ' data-k="resolve"', "pri")}</div>
  <h2 dir="auto">${esc(t(m.title))}</h2>
  <div class="grid">${F("Caller", `<b>${lk("usr", E.user(s, x.caller).name, `data-id="${x.caller}"`)}</b>`)}${F("State", `<b>${sp(x)}</b>`)}${F("Department", `<b>${esc(E.user(s, x.caller).dept)}</b>`)}${F("Priority", `<b>${pr(x)}</b>`)}
  ${F("Service", `<b>${esc(x.service ? E.service(s, x.service).name : "Workplace")}</b>`)}${F("Impact", `<select data-tf="impact" ${off}>${opts(L, x.impact)}</select>`)}${F("Device", `<b>${d ? lk("ci", d.id, `data-id="${d.id}"`) : "–"}</b>`)}${F("Urgency", `<select data-tf="urgency" ${off}>${opts(L, x.urgency)}</select>`)}</div>
  <div class="row"><span class="sm">Assignment group</span><select id="tm" aria-label="Assignment group" ${off}>${opts(E.TEAMS, x.team)}</select>${b("assign", "Assign", off)}</div>
  ${x.tasks.length ? `<div class="box"><h2>Tasks</h2>${x.tasks.map(k => `<div>${E.TASKS[k](s, x) ? pill("Done", "g") : pill("Open")} <span dir="auto">${esc(t(G.step[{ inventory: "sheet", autopilot: "apreq", cloud: "endel", group: "group", laptop: "give", firstlogin: "tap" }[k] || k]))}</span></div>`).join("")}</div>` : ""}
  <div class="box"><h2>Work notes</h2><textarea id="nt" aria-label="Work note" placeholder="What did you see? What did you do?" ${off}>${esc(draft[x.id])}</textarea>${b("note", "Post", off)}
  <ul class="act">${[...x.notes].reverse().map(n => `<li><b>${esc(n.by)}</b><br>${esc(n.text)}</li>`).join("")}${(x.kb || []).map(c => `<li class="sys">Knowledge: ${lk("kbo", c, `data-c="${c}"`)}</li>`).join("")}${x.evidence.map(e => `<li class="sys">Test result: ${esc(e)}</li>`).join("")}</ul></div>
  <div class="row"><span class="sm">Resolution code</span><select id="rc" aria-label="Resolution code" ${off}>${opts([["", "– None –"], ...E.CODES], x.code || code[x.id] || "")}</select></div>`;
}
function asset(d) {
  const w = E.user(s, d.user), pc = w && s.processes.find(p => p[0] === w.dept);
  return `<div class="crumb">${b("ci", "‹ All assets", 'data-id=""')}</div><h1>${d.id}</h1><div class="grid"><label class="fld"><span>Model</span><b>${esc(d.model)}</b></label><label class="fld"><span>Status</span><select data-as="cmdb" data-id="${d.id}">${opts(["In use", "In stock", "Quarantine", "Retired"], d.cmdb)}</select></label><label class="fld"><span>User</span><b>${w ? lk("usr", w.name, `data-id="${w.id}"`) : "–"}</b></label></div>
  ${w ? `<div class="box"><h2>Relations</h2><p>${d.id} → ${esc(w.name)} → ${esc(w.dept)}${pc ? ` → ${esc(pc[1][0])} → ${pc[2].map(i => esc(E.service(s, i).name)).join(", ")}` : ""}</p></div>${b("as", "Collect device from user", `data-op="collect" data-id="${d.id}"`)}` : `<div class="row"><select id="gu" aria-label="New user">${opts([["", "– Choose user –"], ...s.users.filter(y => !E.deviceOf(s, y.id)).map(y => [y.id, y.name])], V.gu)}</select>${b("give", "Assign to user", `data-id="${d.id}"`)}</div>`}`;
}
function know() {
  const v = V.desk, n = D.tree[V.diag], k = v.kb && D.story[v.kb], ids = Object.keys(D.story).filter(i => i !== "INC-111"), inB = (i, c) => c[1].includes(D.story[i].code.split("-")[0]), dir = rtl(li);
  const list = l => `<div class="arts" ${dir}>${l.map(i => `<button type="button" data-a="kb" data-id="${i}"><b>${esc(t(D.story[i].title))}</b><span>${esc(t(D.story[i].say))}</span><small>${D.story[i].code}</small></button>`).join("")}</div>`;
  if (k) {
    const x = C(), on = x && (x.kb || []).includes(k.code), part = (h, c) => `<h2>${u(h)}</h2>${c}`;
    return `<div class="crumb">${b("kb", "‹ " + u("kbs"), 'data-id=""')}</div><article class="art" ${dir}><p class="sm">${k.code}</p><h1>${esc(t(k.title))}</h1>${x && x.state !== "Resolved" ? b("attach", (on ? "✓ " : "") + u("att") + " " + x.id, on ? "disabled" : "", "pri") : ""}${part("sym", `<p>“${esc(t(k.say))}”</p>`)}${part("sol", `<ol>${k.steps.map(y => `<li>${esc(t(y))}</li>`).join("")}</ol>`)}${part("tellU", `<p class="say">${esc(t(k.tell))}</p>`)}${part("riskU", `<p>${esc(t(k.risk))}</p>`)}${part("escU", `<p>${esc(t(k.esc))}</p>`)}</article>`;
  }
  const q = (v.q || "").toLowerCase().trim(), words = q.split(/\s+/).filter(w => w.length > 2 || /\d/.test(w));
  const hits = words.length ? ids.map(i => { const m = D.story[i], txt = [m.code, i, ...m.title, ...m.say, ...m.steps.flat()].join(" ").toLowerCase(), ti = m.title.join(" ").toLowerCase(); return [i, words.reduce((a, w) => a + (ti.includes(w) ? 3 : txt.includes(w) ? 1 : 0), 0)]; }).filter(y => y[1]).sort((a, c) => c[1] - a[1]).slice(0, 6).map(y => y[0]) : null;
  const B = v.base != null && G.bases[v.base], sub = G.bases.map((_, i) => i).filter(i => subs[i]);
  const ask = `<div class="box" ${dir}><h2>${esc(t(n.q))}</h2><div class="row">${n.a.map(([l, to]) => b("dq", t(l), `data-to="${to}"`)).join("")}</div>${V.diag === "start" ? "" : b("dq", "↺", 'data-to="to:start" aria-label="Start again"')}</div>`;
  const find = `<input id="kq" ${dir} aria-label="${u("kbs1")}" placeholder="${u("kbs1")}" value="${esc(v.q)}">`;
  if (B && !hits) return `<div class="crumb">${b("base", "‹ " + u("kbs"), 'data-i=""')}</div><h1 ${dir}>${esc(t(B[0]))}</h1>${find}${list(ids.filter(i => inB(i, B)))}`;
  return `<h1 ${dir}>${u("kbs")}</h1>${find}${hits ? (hits.length ? list(hits) : `<p ${dir}>${u("none")}</p>${ask}`) : `<div class="bases" ${dir}>${G.bases.map((c, i) => `<div style="--k:${c[2]}"><button type="button" data-a="base" data-i="${i}">${esc(t(c[0]))}</button><span class="sm">${u("count")} : ${ids.filter(y => inB(y, c)).length}</span><button type="button" class="sub" data-a="sub" data-i="${i}" aria-pressed="${!!subs[i]}">${subs[i] ? "✓ " + u("subbed") : "○ " + u("sub")}</button></div>`).join("")}</div>${sub.length ? `<h2 ${dir}>${u("mine")}</h2>${list(ids.filter(y => sub.some(i => inB(y, G.bases[i]))))}` : ""}${ask}`}`;
}
/* ---------- chat ---------- */
R.chat = () => {
  const x = T(V.chat || cur); if (!x) return `<div class="chat"><div class="msgs"><p>${u("queue")}</p></div></div>`;
  const w = E.user(s, x.caller), ul = LG.indexOf(w.lang), log = chat[x.id] || [], off = x.state === "Resolved";
  const line = (a, me) => `<div class="m${me ? " me" : ""}"><span lang="${w.lang}">${esc(a[ul]).replace(/ ([?!:;»])/g, "\u00a0$1")}</span>${ul === li ? "" : `<small dir="auto">${esc(t(a))}</small>`}</div>`;
  const q = [["qChanged"], ["qOnly"], ["qBadge"], ["qTest"]].map(([k]) => b("say", t(G.chat[k]), `data-q="${k}" dir="auto"${off ? " disabled" : ""}`)).join("");
  return `<div class="chat"><div class="who"><span class="av">${esc(w.name.split(" ").map(y => y[0]).join(""))}</span><div><b>${esc(w.name)}</b><div class="sm">${esc(w.dept)} · ${x.id}</div></div></div><div class="msgs" data-s="chat${x.id}" data-end="1">${line(D.story[x.id].say)}${line(G.chat.hello, 1)}${log.map(l => line(l.k === "changed" ? G.changed[x.id] : l.k === "tell" ? D.story[x.id].tell : G.chat[l.k], l.me)).join("")}</div><div class="ask">${q}</div></div>`;
};
function talk(q) {
  const x = T(V.chat || cur), l = chat[x.id] = chat[x.id] || []; l.push({ k: q, me: 1 });
  if (q === "qChanged") l.push({ k: "changed" });
  if (q === "qOnly") l.push({ k: x.fault === "service" ? "aAll" : "aOnly" });
  if (q === "qBadge") { E.act(s, "identity", { id: x.id }); l.push({ k: "aBadge" }); }
  if (q === "qTest") { const r = E.act(s, "test", { id: x.id }); l.push({ k: r.ok ? "aYes" : x.kind === "request" ? "aReqNo" : "aNo" }); if (r.ok) l.push({ k: "tell", me: 1 }); }
}
/* ---------- the user's laptop ---------- */
R.lap = () => {
  const v = V.lap, d = E.device(s, v.d), w = E.user(s, d.user);
  const phys = `<div class="phys"><select id="ld" aria-label="Laptop">${opts(s.devices.filter(x => x.user).map(x => [x.id, `${x.id} · ${E.user(s, x.user).name}`]), v.d)}</select>${b("ds", "Change cable", 'data-op="cable"')}${b("ds", "Unplug dock 30 s", 'data-op="dock"')}${b("ds", "Look at next desk", 'data-op="neighbour"')}${b("ds", "Restart", 'data-op="restart"')}</div>`;
  let inner;
  if (!w) inner = `<div class="full black"><p>No user</p></div>`;
  else if (busy) inner = `<div class="full ${busy.c}">${busy.h}</div>`;
  else if (d.isolated) inner = `<div class="full black"><h1>Device isolated</h1><p>The security team is investigating this laptop.</p></div>`;
  else if (d.bitlocker === "locked") inner = `<div class="full blue"><h1>BitLocker recovery</h1><p>Enter the recovery key for this drive</p><form data-form="key" class="row"><input id="rk" aria-label="Recovery key" autocomplete="off" placeholder="000000-000000-…" value="${esc(draft.rk)}">${b("paste", "Paste")}<button>Continue</button></form><p>Recovery key ID: <b>${d.keyId}</b></p><p>Why? The start-up settings changed after an update.</p></div>`;
  else inner = `<div class="dk"><div class="li">${Object.keys(LAPS).map(k => `<button type="button" data-a="la" data-p="${k}">${ic(k, LAPS[k][1])}${LAPS[k][0]}</button>`).join("")}</div>${d.infected ? `<div class="pop" style="right:20px;top:22px">C:\\&gt; sending files… 31%</div><div class="pop" style="right:64px;top:88px">C:\\&gt; connecting 203.0.113.7</div>` : ""}${v.app ? `<div class="iw"><header><span>${LAPS[v.app][0]}</span><button type="button" data-a="la" data-p="" aria-label="Close ${LAPS[v.app][0]}">✕</button></header><div class="in">${L[v.app](d, w)}</div></div>` : ""}</div><div class="tk"><span>${E.blocker(s, d, "lan") === "noip" ? "⚠ No network" : "Network"}</span><span>${d.dock === "fault" ? "⚠ Display 2" : ""}</span><span>10:05</span></div>`;
  return `<div class="lap">${phys}<div class="scr">${inner}</div></div>`;
};
const saw = (d, text) => { const x = E.openTicket(s, d.user); if (x) E.act(s, "saw", { id: x.id, text }); };
const L = {
  gear(d) {
    const p = V.lap.set, noip = E.blocker(s, d, "lan") === "noip"; let c;
    if (p === "net") c = `<h1>Network</h1><p>${noip ? pill("No internet", "r") : pill("Connected", "g")} Ethernet</p>${table(["Property", "Value"], [["IPv4 address", noip ? "169.254.18.77" : "192.0.2." + (40 + s.devices.indexOf(d))], ["Gateway", noip ? "–" : "192.0.2.1"], ["DNS server", noip ? "–" : d.dns === "manual" ? "203.0.113.99" : "192.0.2.10"]])}<label class="fld"><span>DNS setting</span><select id="dn">${opts([["auto", "Automatic (DHCP)"], ["manual", "Manual"]], d.dns)}</select></label>`;
    if (p === "disp") c = `<h1>Display</h1><div class="mon"><div>1</div><div class="${d.dock === "fault" ? "bad" : ""}">2</div></div><label class="fld"><span>Display 1</span><select>${opts(["1920 × 1080 (Recommended)"])}</select></label><label class="fld"><span>Display 2</span><select>${opts(d.dock === "fault" ? ["1024 × 768"] : ["1920 × 1080 (Recommended)", "1600 × 900", "1024 × 768"])}</select></label>${d.dock === "fault" ? "<p>Windows could not read this display.</p>" : ""}`;
    if (p === "upd") c = `<h1>Windows Update</h1>${d.restart ? `<p>${pill("Restart required", "y")}</p><p>BIOS and network client were updated 9 days ago.</p>${b("ds", "Restart now", 'data-op="restart"', "pri")}` : `<p>${pill("You're up to date", "g")}</p>`}`;
    if (p === "sto") { const f = d.disk === "full"; c = `<h1>Storage</h1><p>${f ? "236.1 GB used, 1.4 GB free" : "121 GB used, 116.5 GB free"}</p><div class="meter"><i class="${f ? "r" : ""}" style="width:${f ? 99 : 51}%"></i></div>${table(["Type", "Size"], [["Apps", "64 GB"], ["Documents", "41 GB"], ["Temporary files", f ? "115 GB" : "0 GB"]])}${b("ds", "Remove temporary files", 'data-op="clean"', "pri")}`; }
    return side([["net", "Network"], ["disp", "Display"], ["upd", "Windows Update"], ["sto", "Storage"]], p, "ls") + `<div class="pane">${c}</div>`;
  },
  web(d, w) {
    const p = V.lap.page, B = { erp: ["ERP", "erp.example"], portal: ["Intranet", "intranet.example"], files: ["SharePoint", "files.example/project"], owa: ["Outlook web", "mail.example"], pub: ["Public news", "news.example"] };
    const k = p === "owa" || p === "pub" ? "entra" : p; let r = E.blocker(s, d, k); if ((p === "owa" || p === "pub") && ["restart", "ztna"].includes(r)) r = "";
    const er = (h, x, c) => `<div class="err"><h1>${h}</h1><p>${x}</p><p><code>${c}</code></p></div>`, x = E.openTicket(s, w.id); let c;
    if (r === "noip") c = er("You're not connected", "Check the network cable.", "ERR_INTERNET_DISCONNECTED");
    else if (r === "dns") c = er("This site can't be reached", `The address of ${B[p][1]} could not be found.`, "DNS_PROBE_FINISHED_NXDOMAIN");
    else if (r === "restart" || r === "ztna") c = er("This site can't be reached", `${B[p][1]} took too long to respond.`, "ERR_CONNECTION_TIMED_OUT");
    else if (r) c = er("Service unavailable", "The application cannot reach its database.", "HTTP 503");
    else if (p !== "pub" && w.mfa !== "ok") c = er("Approve sign-in request", "Open your Authenticator app and enter the number 47.<br><b>We didn't hear from you.</b>", "Request timed out");
    else if (p === "files" && x && x.fault === "access" && !w.groups.includes(x.group)) c = er("You need permission to access this site", "Ask the site owner to give you access.", "Signed in as " + esc(w.name));
    else if (p === "erp") c = `<h1>Purchase order</h1><div class="grid"><label class="fld"><span>Supplier</span><input value="Example Pumps"></label><label class="fld"><span>Quantity</span><input value="4"></label></div><button type="button" class="pri">Send for approval</button>`;
    else if (p === "files") c = `<h1>Project files</h1>` + table(["Name", "Changed"], [["Budget.xlsx", "Today"], ["Drawing-A.pdf", "Yesterday"], ["Planning.docx", "Monday"]]);
    else if (p === "owa") c = inbox(); else c = `<h1>${B[p][0]}</h1><p>Welcome, ${esc(w.name)}.</p>` + table(["Today"], [["Transport planning"], ["Company news"], ["Canteen menu"]]);
    return `<div style="flex:1;display:flex;flex-direction:column"><div class="url"><div>https://${B[p][1]}</div></div><div class="fav">${Object.keys(B).map(i => b("lb", B[i][0], `data-p="${i}"`)).join("")}</div><div class="page">${c}</div></div>`;
  },
  mail: d => d.outlook === "broken" ? `<div class="page" style="text-align:center"><div class="spin"></div><h1>Outlook</h1><p>Loading profile…</p><div class="box" style="max-width:380px;margin:20px auto 0"><h2>Mail setup</h2><p>Profile: Outlook (damaged)</p>${b("ds", "Add new profile", 'data-op="profile"')}</div></div>` : `<div class="page">${inbox()}</div>`,
  team: d => `<div class="page"><div class="meet"><div><h1>Meeting</h1><p>${d.teams === "wrong device" ? "“We cannot hear you!”" : "“We hear you well.”"}</p></div></div><label class="fld"><span>Microphone</span><select id="mc">${opts([["dock", "USB dock microphone"], ["head", "Headset"], ["lap", "Laptop microphone"]], d.teams === "wrong device" ? "dock" : "head")}</select></label></div>`,
  lock: d => { const o = loggedOut[d.id], bad = d.ztna === "stuck"; return `<div class="page"><h1>Secure access</h1>${o ? `<p>You are logged out.</p>${b("zin", "Sign in", "", "pri")}` : table(["Service", "Status"], [["Internet security", pill("ON", "g")], ["Private access", bad ? pill("Connecting…", "y") : pill("ON", "g")]]) + b("zout", "Log out")}</div>`; },
  term: d => `<div class="term"><pre data-s="term" data-end="1">${esc(logs[d.id] || "Type help to see the commands.\n")}</pre><form data-form="cmd"><span>PS C:\\&gt;</span><input id="ci" aria-label="Command" autocomplete="off" autocapitalize="off" spellcheck="false"></form></div>`,
  ev: d => `<div class="pane"><h1>System log</h1><pre style="white-space:pre-wrap;font:14px/1.6 Consolas,monospace;margin:12px 0 0">${esc(E.run(s, d.id, "Get-WinEvent -LogName System -MaxEvents 5").out)}</pre></div>`,
  dm: d => `<div class="pane"><ul class="tree" style="padding:0"><li>▾ Network adapters<ul class="tree"><li>Ethernet controller</li></ul></li><li>▾ Display adapters<ul class="tree"><li>Integrated graphics</li></ul></li><li>▾ USB devices<ul class="tree"><li>${b("dm", "USB dock (usbdock.sys)", V.lap.dm ? 'aria-current="true"' : "")}</li></ul></li></ul>${V.lap.dm ? `<div class="box"><h2>USB dock: Driver</h2><p>Version ${d.driver === "bad" ? "4.2, installed 2 days ago" : "4.1, installed last year"}</p>${b("ds", "Roll Back Driver", 'data-op="rollback"')}</div>` : ""}</div>`,
};
const inbox = () => `<h1>Inbox</h1>` + table(["From", "Subject"], [["Example Pumps", "Price offer"], ["HR team", "Holiday planning"], ["IT support", "Your ticket"]]);
/* ---------- Entra ID ---------- */
R.entra = () => {
  const v = V.entra; let p; const o = (op, l, x = "") => b("en", l, `data-op="${op}" ${x}`);
  if (v.p === "users" && v.id) {
    const w = E.user(s, v.id), G2 = ["GRP-Project-Files", "GRP-Procurement", "GRP-Finance", "GRP-CRM", "GRP-Managers"];
    const tabs = { auth: `<h2>Authentication methods</h2>${table(["Method", "State"], [["Password", w.pwReset ? "Reset today" : "Active"], ["Microsoft Authenticator", pill(w.mfa, w.mfa === "ok" ? "g" : "r")]])}<div class="row">${o("tap", "Add Temporary Access Pass")}</div>`,
      grp: `<h2>Groups</h2>${table(["Group", ""], w.groups.map(g => [esc(g), o("removeGroup", "Remove", `data-g="${esc(g)}"`)]))}<div class="row"><select id="gr" aria-label="Group">${opts(G2, v.g)}</select>${o("addGroup", "Add membership")}</div>`,
      lic: `<h2>Licence and mailbox</h2>${table(["Item", "Value"], [["Microsoft 365 licence", yn(w.licence)], ["Mailbox access", uname(w.mailboxTo) || "Owner only"]])}<div class="row">${o("licence", w.licence ? "Remove licence" : "Assign licence")}${o("mailbox", "Give mailbox to manager")}</div>` };
    p = `<div class="crumb">${b("usr", "‹ All users", 'data-id=""')}</div><h1>${esc(w.name)}</h1><p>${pill(w.account === "none" ? "No account yet" : w.account, w.account === "enabled" ? "g" : "r")} ${esc(w.dept)}</p><div class="cmd">${w.account === "none" ? o("create", "Create account") : o(w.account === "enabled" ? "disable" : "enable", w.account === "enabled" ? "Disable account" : "Enable account") + o("resetPassword", "Reset password") + o("revoke", w.revoked ? "Sessions revoked ✓" : "Revoke sessions") + o("delete", "Delete")}</div><div class="row">${[["auth", "Authentication methods"], ["grp", "Groups"], ["lic", "Licences"]].map(([k, l]) => b("et", l, `data-p="${k}"${v.tab === k ? ' aria-pressed="true"' : ""}`, v.tab === k ? "pri" : "")).join("")}</div>${tabs[v.tab]}`;
  } else if (v.p === "users") p = `<h1>Users</h1>` + table(["Name", "Department", "Account", "MFA"], s.users.map(w => [lk("usr", w.name, `data-id="${w.id}"`), esc(w.dept), pill(w.account, w.account === "enabled" ? "g" : "r"), esc(w.mfa)]));
  else if (v.d) { const d = E.device(s, v.d); p = `<div class="crumb">${b("ed", "‹ All devices", 'data-id=""')}</div><h1>${d.id}</h1><p>${esc(d.model)} · ${uname(d.user) || "no user"} · In Entra: ${yn(d.entra)}</p><div class="cmd">${d.entra ? b("as", "Delete device", `data-op="entraDelete" data-id="${d.id}"`) : ""}</div><h2>BitLocker keys</h2>${table(["Key ID", "Recovery key", ""], (d.keys || []).map(k => [k, shown[k] ? `<code>${G.keys[k]}</code>` : "••••••", shown[k] ? b("copy", "Copy", `data-key="${k}"`) : b("showKey", "Show recovery key", `data-key="${k}" data-id="${d.user}"`)]))}`; }
  else p = `<h1>Devices</h1>` + table(["Device", "User", "In Entra"], s.devices.map(d => [lk("ed", d.id, `data-id="${d.id}"`), uname(d.user), yn(d.entra)]));
  return side([["users", "Users"], ["dev", "Devices"]], v.p, "ep") + `<div class="pane" data-s="en${v.p}${v.id}">${p}</div>`;
};
/* ---------- Intune ---------- */
R.intune = () => {
  const v = V.intune; let p; const d = v.id && E.device(s, v.id);
  if (v.p === "ap") p = `<h1>Autopilot devices</h1>` + table(["Device", "Model", "Registered", "Deletion", ""], s.devices.map(x => [x.id, esc(x.model), yn(x.autopilot), x.apRequested ? pill(x.autopilot ? "Requested" : "Removed", x.autopilot ? "y" : "g") : "–", b("as", "Request deletion", `data-op="apRequest" data-id="${x.id}"`)]));
  else if (d) p = `<div class="crumb">${b("id", "‹ All devices", 'data-id=""')}</div><h1>${d.id}</h1><div class="cmd">${b("as", "Sync", `data-op="sync" data-id="${d.id}"`)}${d.intune ? b("as", "Delete", `data-op="intuneDelete" data-id="${d.id}"`) : ""}</div>${table(["Hardware and status", ""], [["Managed", yn(d.intune)], ["User", uname(d.user) || "–"], ["Free storage", d.disk === "full" ? pill("1.4 GB", "r") : "116 GB"], ["Restart needed", yn(d.restart, 1)], ["Last start", esc(d.lastBoot)]])}`;
  else p = `<h1>All devices</h1>` + table(["Device", "User", "Managed", "Compliance"], s.devices.map(x => [lk("id", x.id, `data-id="${x.id}"`), uname(x.user), yn(x.intune), x.intune ? (x.restart || x.disk === "full" ? pill("Attention", "y") : pill("Compliant", "g")) : "–"]));
  return side([["dev", "All devices"], ["ap", "Autopilot"]], v.p, "ip") + `<div class="pane" data-s="in${v.p}${v.id}">${p}</div>`;
};
/* ---------- inventory sheet, workbench ---------- */
R.sheet = () => `<div class="xl" data-s="xl"><table><thead><tr><th></th>${"ABCDE".split("").map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody><tr class="hd"><td>1</td><td>Device</td><td>Model</td><td>User</td><td>Stock status</td><td>Wiped</td></tr>${s.devices.map((d, i) => `<tr><td>${i + 2}</td><td>${d.id}</td><td>${esc(d.model)}</td><td>${uname(d.user)}</td><td><select data-as="stock" data-id="${d.id}" aria-label="Stock status ${d.id}">${opts(["Issued", "In stock", "To recycle"], d.stock)}</select></td><td>${d.wiped ? "Yes" : "No"}</td></tr>`).join("")}</tbody></table></div>`;
R.bench = () => {
  const v = V.bench, d = E.device(s, v.d), free = s.devices.filter(x => !x.user); let p;
  if (v.p === "sys") p = `<h1>System information</h1><label class="fld"><span style="color:#cfdcf0">On the bench</span><select id="bd">${opts(free.map(x => x.id), v.d)}</select></label><p>Model: ${esc(d.model)}</p><p>Drive: 256 GB, ${d.wiped ? "empty" : "contains data"}</p>`;
  if (v.p === "wipe") p = `<h1>Data Wipe</h1>${busy ? `<p>${busy.h}</p>` : d.wiped ? `<p>Wipe finished. Certificate saved.</p>` : `<p>This erases ${d.id} for ever. Type the device name to confirm.</p><form data-form="wipe" class="row"><input id="wn" aria-label="Device name" autocomplete="off"><button>Start Data Wipe</button></form>`}`;
  if (v.p === "chk") p = `<h1>Final check</h1>${[["CMDB: Quarantine", ["Quarantine", "Retired"].includes(d.cmdb)], ["Inventory: To recycle", d.stock === "To recycle"], ["Not in Autopilot", !d.autopilot], ["Not in Intune", !d.intune], ["Not in Entra ID", !d.entra], ["Drive wiped", d.wiped]].map(([l, k]) => `<p>${k ? pill("OK", "g") : pill("Missing", "r")} ${l}</p>`).join("")}${d.verified ? `<p><b>Retired. Ready for recycling.</b></p>` : b("as", "Confirm final check", `data-op="verify" data-id="${d.id}"`)}`;
  return `<div class="bios">${side([["sys", "System"], ["wipe", "Data Wipe"], ["chk", "Final check"]], v.p, "bp")}<div class="pane">${p}</div></div>`;
};
/* ---------- the company: the first screen ---------- */
const CO = Company, co = { on: true, d: "log", st: 0, sys: null, q: "" }, c2 = a => a[li === 3 ? 1 : 0], cu = k => CO.ui[k][li];
const needsAll = k => [k, ...CO.SYS[k][2].flatMap(needsAll)], broken = k => needsAll(k).some(i => CO.SYS[i][4] && !E.isUp(s, CO.SYS[i][4]));
const uses = (d, k) => CO.DEP[d].s.some(x => needsAll(x[1]).includes(k));
const SCENE = {
  prod: `<path class="f2" d="M40 176h150v14H40zM58 190l-10 74h10l12-74zM172 190l10 74h-10l-12-74zM60 226h110v6H60z"/><path class="f1" d="M56 136h54v40H56zM118 150h60v26h-60z"/><path class="f3" d="M128 150l12-92h8l12 92h-8l-3-22h-10l-3 22zM141 112h6l-2-24h-2z"/><path class="w" d="M64 144h10v10H64zM80 144h10v10H80zM96 144h10v10H96z"/>`,
  ref: `<path class="f1" d="M250 92a14 14 0 0 1 28 0v158h-28zM290 128a17 17 0 0 1 34 0v122h-34zM336 70a11 11 0 0 1 22 0v180h-22z"/><path class="f2" d="M246 160h130v6H246zM246 200h130v6H246zM278 120h58v5h-58z"/><path class="f3" d="M390 96h7v154h-7z"/><path class="fl" d="M393 96c-16-14-4-24-2-42 14 14 20 28 6 42z"/><path class="f2" d="M368 214h52v36h-52z"/>`,
  log: `<path class="f1" d="M462 160h82v90h-82z"/><path class="f2" d="M462 160q41-22 82 0zM462 196h82v5h-82z"/><path class="f1" d="M552 186h50v64h-50z"/><path class="f2" d="M552 186q25-14 50 0z"/><path class="f3" d="M560 216h70v24h-70z"/><path class="f2" d="M634 210h20l12 16v14h-32z"/><path class="w" d="M640 214h12l8 11h-20z"/><circle class="k" cx="576" cy="244" r="8"/><circle class="k" cx="612" cy="244" r="8"/><circle class="k" cx="650" cy="244" r="8"/>`,
  maint: `<path class="f1" d="M690 178l28-20v20l28-20v20l28-20v92h-84z"/><path class="f2" d="M716 206h36v44h-36z"/><path class="f3" d="M782 96h7v154h-7zM744 96h74v7h-74zM752 103h3v34h-3z"/><path class="f2" d="M746 137h15v12h-15z"/>`,
  sales: `<path class="f3" d="M836 156h140v18H836z"/><path class="f2" d="M852 174h7v76h-7zM950 174h7v76h-7z"/><path class="f1" d="M878 204h20v46h-20zM914 204h20v46h-20z"/><path class="w" d="M882 209h12v12h-12zM918 209h12v12h-12z"/><path class="f1" d="M982 190h26v60h-26z"/>`,
};
const FLOOR = ["proc", "fin", "hr", "hse", "it"], LX = { prod: 116, ref: 334, log: 562, maint: 754, sales: 936 }, LW = { prod: 150, ref: 150, log: 208, maint: 140, sales: 196 };
function company() {
  const q = co.q.toLowerCase().trim(), D2 = CO.DEP[co.d], x = D2.s[co.st], k = co.sys || x[1], S1 = CO.SYS[k], F = Object.keys(CO.DEP);
  const mark = d => co.sys ? uses(d, co.sys) : CO.DEP[d].s.some(y => broken(y[1])), cls = d => `dep${d === co.d ? " sel" : ""}${mark(d) ? " hit" : ""}`;
  const at2 = d => `class="${cls(d)}" data-d="${d}" tabindex="0" role="button" aria-label="${esc(c2(CO.DEP[d].n))}${mark(d) ? ", " + cu("down") : ""}"`;
  const scene = `<svg viewBox="0 0 1220 310" direction="${li === 3 ? "rtl" : "ltr"}" role="group" aria-label="${cu("home")}"><path class="hill" d="M200 250Q420 130 660 210T1220 180H2000V310H200z"/><path class="sea" d="M-800 240h1032v70H-800z"/><path class="gr" d="M226 250h1774v60H214z"/><path class="pipe" d="M190 246H680M680 246h330"/>${Object.keys(SCENE).map(d => `<g ${at2(d)}><rect class="hitbox" x="${LX[d] - LW[d] / 2}" y="50" width="${LW[d]}" height="250"/>${SCENE[d]}<rect class="lb" x="${LX[d] - LW[d] / 2}" y="266" width="${LW[d]}" height="34" rx="17"/><text x="${LX[d]}" y="289" text-anchor="middle">${esc(c2(CO.DEP[d].n))}</text>${mark(d) ? `<circle class="al" cx="${LX[d] + LW[d] / 2 - 10}" cy="262" r="13"/><text class="ex" x="${LX[d] + LW[d] / 2 - 10}" y="268" text-anchor="middle">!</text>` : ""}</g>`).join("")}<path class="roof" d="M1024 40h176v8h-176z"/>${FLOOR.map((d, i) => `<g ${at2(d)}><rect class="fl0" x="1020" y="${48 + i * 41}" width="184" height="41"/><text x="1112" y="${74 + i * 41}" text-anchor="middle">${esc(c2(CO.DEP[d].n).split(":")[0])}</text>${mark(d) ? `<circle class="al" cx="1204" cy="${68 + i * 41}" r="12"/><text class="ex" x="1204" y="${74 + i * 41}" text-anchor="middle">!</text>` : ""}</g>`).join("")}</svg>`;
  let hits = "";
  if (q.length > 1) {
    const r = F.flatMap(d => CO.DEP[d].s.map((y, i) => [d, i, y])).filter(([d, , y]) => [...CO.DEP[d].n, ...y[0], ...y[2], ...y[3], ...y[4], ...CO.SYS[y[1]][0], ...CO.SYS[y[1]][1]].join(" ").toLowerCase().includes(q)).slice(0, 8);
    hits = `<div class="hits">${r.map(([d, i, y]) => `<button type="button" data-a="cgo" data-d2="${d}" data-i="${i}"><b>${esc(c2(y[2]))}</b><span>${esc(c2(CO.DEP[d].n))} · ${esc(c2(y[0]))}</span></button>`).join("") || `<p>${cu("none")}</p>`}</div>`;
  }
  const chip = i => `<button type="button" data-a="csys" data-k="${i}" aria-pressed="${co.sys === i}" class="${broken(i) ? "bad" : ""}">${esc(c2(CO.SYS[i][0]))}</button>`;
  const need = [...new Set(needsAll(x[1]))], p = CO.PLAY[co.d + co.st], more = S1[3].filter(i => (i !== p || co.sys) && D.story[i]);
  const prob = co.sys ? `<h2>${esc(c2(S1[0]))}</h2><p class="lead">${esc(c2(S1[1]))}${broken(k) ? ` ${pill(cu("down"), "r")}` : ""}</p><p><b>${cu("hit")}</b> ${F.filter(d => uses(d, k)).map(d => esc(c2(CO.DEP[d].n).split(":")[0])).join(li === 3 ? "، " : ", ")}</p>`
    : `<h2>${cu("says")}</h2><p class="lead">“${esc(c2(x[2]))}”</p><dl><div><dt>${cu("stops")}</dt><dd>${esc(c2(x[3]))}</dd></div><div><dt>${cu("check")}</dt><dd>${esc(c2(x[4]))}</dd></div><div><dt>${cu("who")}</dt><dd>${esc(c2(CO.TEAM[x[5]]))}</dd></div></dl>${p ? `<button type="button" class="go" data-a="cplay" data-id="${p}">${cu("play")}</button>` : ""}`;
  return `<header><b>${cu("home")}</b><div class="sr"><input id="cq" type="search" autocomplete="off" aria-label="${cu("search")}" placeholder="${cu("search")}" value="${esc(co.q)}">${hits}</div><button type="button" data-a="cdesk">${cu("desk")}</button><div class="lang">${["EN", "FR", "NL", "ع"].map((y, i) => `<button type="button" data-l="${i}" aria-pressed="${i === li}" aria-label="${["English", "Français", "Nederlands", "العربية"][i]}">${y}</button>`).join("")}</div></header>
  <div class="scene" data-s="scene">${scene}</div>
  <section class="flow"><div class="dn"><h1>${esc(c2(D2.n))}</h1><p>${esc(c2(D2.d))}</p></div><ol>${D2.s.map((y, i) => `<li><button type="button" data-a="cst" data-i="${i}" aria-pressed="${i === co.st}" class="${broken(y[1]) ? "bad" : ""}"><b>${esc(c2(y[0]))}</b><span>${esc(c2(CO.SYS[y[1]][0]))}</span></button></li>`).join("")}</ol></section>
  <section class="what"><div class="prob">${prob}</div><div class="dep2"><h3>${cu("needs")}</h3><div class="chips">${need.map(chip).join("")}</div>${more.length ? `<h3>${cu("other")} ${esc(c2(S1[0]))}</h3><div class="more">${more.map(i => `<button type="button" data-a="cplay" data-id="${i}">${esc(t(D.story[i].title))}</button>`).join("")}</div>` : ""}</div></section><p class="note">${cu("note")}</p>`;
}
function home(o) { Object.assign(co, { on: true, q: "" }, o); draw(); $("company").scrollTop = 0; const e = $("company").querySelector(".sel"); if (small() && e) e.scrollIntoView({ block: "nearest", inline: "center" }); }
R.data = () => {
  const n = x => x == null ? "–" : Number(x).toLocaleString("en"), mx = Math.max(1, ...rep.families.map(f => +f.tickets || 0));
  return `<div class="pane" data-s="data"><h1>${own ? "Your report" : "Sample report"}: ${n(rep.total)} tickets</h1><p dir="auto">${u("insP")}</p><input type="file" id="rf" accept=".json" aria-label="report.json">${table(["Problem family", "", "Tickets", "Share %", "Median hours", "Not reassigned %"], rep.families.map(f => [esc(f.name), `<span class="br" style="width:${Math.round(130 * f.tickets / mx)}px"></span>`, n(f.tickets), n(f.share), n(f.median_hours), n(f.no_reassign_pct)]))}<h2>Candidates for problem management</h2>${table(["Service", "Problem family", "Tickets"], (rep.problem_candidates || []).map(f => [esc(f.service), esc(f.family), n(f.tickets)]))}</div>`;
};
/* ---------- guide panel ---------- */
const at = {
  tk: (p, sel) => x => { V.desk = { ...V.desk, p: "inc", id: x.id, d: null }; return ["desk", sel]; },
  chat: q => x => { V.chat = x.id; return ["chat", `[data-q=${q}]`]; },
  lap: (app, sel, sub) => x => { V.lap.d = devOf(x).id; V.lap.app = app; Object.assign(V.lap, sub); return ["lap", sel]; },
  en: (tab, sel) => x => { V.entra = { p: "users", id: subj(x).id, tab, g: x.group }; return ["entra", sel]; },
  ed: sel => x => { V.entra = { p: "dev", id: null, d: devOf(x).id }; return ["entra", sel]; },
  ci: sel => (x) => { V.desk = { ...V.desk, p: "ci", id: null, d: x.id === "REQ-203" ? "LAP-20" : x.id === "REQ-202" ? "LAP-10" : x.device }; return ["desk", sel]; },
};
const op = o => `[data-a=ds][data-op=${o}]`, eo = o => `[data-a=en][data-op=${o}]`;
function stepsOf(x) {
  const d = devOf(x), w = subj(x), K = (k, ok, go) => ({ k, ok: !!ok, go }), noted = x.notes.some(n => n.by === "You");
  const note = K("note", noted, at.tk(0, "#nt")), chg = s.changes.find(c => c.ticket === x.id), page = V.desk;
  const go = (p, sel) => () => { V.desk = { ...V.desk, p, id: null, d: null }; return ["desk", sel]; };
  const mid = {
    port: () => [K("net", has(x, /ipconfig|Settings: network/), at.lap("gear", '[data-a=ls][data-p=net]', { set: "net" })), K("cable", x.evidence.includes("cable changed"), at.lap(null, op("cable"))), note, K("toNet", d.port === "on", at.tk(0, "[data-a=assign]"))],
    dns: () => [K("net", has(x, /ipconfig|Settings: network/), at.lap("gear", '[data-a=ls][data-p=net]', { set: "net" })), K("dns", d.dns !== "manual", at.lap("gear", "#dn", { set: "net" }))],
    restart: () => [K("erp", has(x, /ERP|erp/), at.lap("web", '[data-a=lb][data-p=erp]')), K("restart", !d.restart, at.lap("gear", ".iw " + op("restart"), { set: "upd" }))],
    ztna: () => [K("intra", has(x, /Intranet|intranet/), at.lap("web", '[data-a=lb][data-p=portal]')), K("ztna", d.ztna !== "stuck", at.lap("lock", "[data-a=zout],[data-a=zin]"))],
    mfa: () => [K("badge", x.identity, at.chat("qBadge")), K("tap", w.mfa === "ok", at.en("auth", eo("tap")))],
    access: () => [K("sp", has(x, /SharePoint/), at.lap("web", '[data-a=lb][data-p=files]')), K("owner", x.approved, at.tk(0, "[data-a=askOwner]")), K("group", w.groups.includes(x.group), at.en("grp", eo("addGroup")))],
    dock: () => [K("disp", has(x, /display/), at.lap("gear", '[data-a=ls][data-p=disp]', { set: "disp" })), K("dock", d.dock === "ok", at.lap("gear", op("dock"), { set: "disp" }))],
    phish: () => [note, K("toSoc", x.soc, at.tk(0, "[data-a=assign]")), K("badge", x.identity, at.chat("qBadge")), K("revoke", w.revoked, at.en("auth", eo("revoke"))), K("pw", w.pwReset, at.en("auth", eo("resetPassword")))],
    service: () => [K("map", seenMap, () => ["company", "[data-a=csys][data-k=db]"]), K("major", x.major, at.tk(0, "[data-a=major]")), K("erp", has(x, /ERP|erp/), at.lap("web", '[data-a=lb][data-p=erp]')), note, K("toApp", chg, at.tk(0, "[data-a=assign]")), K("appr", chg && chg.state !== "To approve", go("chg", "[data-op=approve]")), K("impl", chg && chg.state === "Done", go("chg", "[data-op=implement]")), K("prob", s.problems.some(p => p.ticket === x.id), at.tk(0, "[data-a=problem]"))],
    bitlocker: () => [K("keyid", has(x, /key ID/), at.lap(null, "#rk")), K("badge", x.identity, at.chat("qBadge")), K("key", d.bitlocker !== "locked", y => clip === G.keys[d.keyId] ? at.lap(null, "[data-a=paste]")(y) : at.ed(`[data-key="${d.keyId}"]`)(y))],
    driver: () => [K("events", has(x, /^Get-WinEvent/i), at.lap(null, '[data-a=la][data-p=ev]')), K("roll", d.driver !== "bad", at.lap("dm", op("rollback") + ",[data-a=dm]"))],
    disk: () => [K("disk", has(x, /storage|psdrive/i), at.lap("gear", '[data-a=ls][data-p=sto]', { set: "sto" })), K("clean", d.disk !== "full", at.lap("gear", op("clean"), { set: "sto" }))],
    outlook: () => [K("owa", has(x, /Outlook on the web/), at.lap("web", '[data-a=lb][data-p=owa]')), K("prof", d.outlook !== "broken", at.lap("mail", op("profile")))],
    teams: () => [K("mic", d.teams !== "wrong device", at.lap("team", "#mc"))],
  }[x.fault];
  const Z = k => E.TASKS[k](s, x);
  const req = { "REQ-201": () => [K("quarantine", Z("quarantine"), at.ci("[data-as=cmdb]")), K("sheet", Z("inventory"), () => ["sheet", "[data-as=stock][data-id=LAP-21]"]), K("apreq", Z("autopilot"), () => { V.intune = { p: "ap" }; return ["intune", "[data-op=apRequest][data-id=LAP-21]"]; }), K("indel", !d.intune, () => { V.intune = { p: "dev", id: "LAP-21" }; return ["intune", "[data-op=intuneDelete]"]; }), K("endel", !d.entra, at.ed("[data-op=entraDelete]")), K("wipe", d.wiped, () => { V.bench = { d: "LAP-21", p: "wipe" }; return ["bench", "#wn"]; }), K("verify", d.verified, () => { V.bench = { d: "LAP-21", p: "chk" }; return ["bench", "[data-op=verify]"]; })],
    "REQ-202": () => [K("disable", Z("disable"), at.en("lic", eo("disable"))), K("revoke", Z("revoke"), at.en("lic", eo("revoke"))), K("mailbox", Z("mailbox"), at.en("lic", eo("mailbox"))), K("rights", Z("rights"), y => at.en(w.groups.length ? "grp" : "lic", w.groups.length ? eo("removeGroup") : eo("licence"))(y)), K("collect", Z("collect"), at.ci("[data-op=collect]"))],
    "REQ-203": () => [K("account", Z("account"), at.en("lic", eo("create"))), K("licence", Z("licence"), at.en("lic", eo("licence"))), K("owner", x.approved, at.tk(0, "[data-a=askOwner]")), K("group", Z("group"), at.en("grp", eo("addGroup"))), K("give", Z("laptop"), y => at.ci(V.gu === y.subject ? "[data-a=give]" : "#gu")(y)), K("badge", x.identity, at.chat("qBadge")), K("tap", w.mfa === "ok", at.en("auth", eo("tap")))] }[x.id];
  const m = (mid || req)();
  return [K("talk", (chat[x.id] || []).length, at.chat("qChanged")), K("prio", E.priority(x) === x.expected, at.tk(0, "[data-tf=impact]")), ...m, K("test", x.tested, at.chat("qTest")), ...(m.includes(note) ? [] : [note]), K("resolve", x.state === "Resolved", at.tk(0, code[x.id] ? "[data-k=resolve]" : "#rc"))];
}
function coach() {
  const x = C(); let h;
  if (!x) {
    const l = s.tickets.filter(main), done = l.filter(y => y.state === "Resolved");
    h = `<h1>${u("queue")}</h1><p>${done.length} / ${l.length} ${u("solved")}</p><div class="q">${l.map(y => `<button type="button" data-a="go" data-id="${y.id}"><span>${esc(t(D.story[y.id].title))}</span>${y.state === "Resolved" ? `<span class="ok">✓ ${y.score}</span>` : `<small>${"●".repeat(D.story[y.id].level)}</small>`}<small>${uname(y.caller)} · ${y.id}</small></button>`).join("")}${T("INC-110") ? "" : b("outage", u("outage"))}</div>${b("reset", sure ? u("sure") : u("reset"))}<p class="sm">${u("sim")}</p>`;
  } else {
    const m = D.story[x.id], st = stepsOf(x), c = st.find(k => !k.ok), done = x.state === "Resolved";
    h = `<div class="row">${b("list", (li === 3 ? "→ " : "← ") + u("back"))}</div><div><h1>${esc(t(m.title))}</h1><p class="sm">${uname(x.caller)} · ${x.id}</p></div>` + (done
      ? `<div class="do"><span class="big">${x.score}</span> ${u("points")}<p>${x.mistakes.length || !x.priorityOk ? "" : u("clean")}</p>${b("next", u("nextT"))}</div>${x.priorityOk ? "" : `<p>${u("wrongP")}: P${x.expected}</p>`}${x.mistakes.length ? `<ul>${x.mistakes.map(y => `<li>${esc(t(y))}</li>`).join("")}</ul>` : ""}`
      : guided && c ? `<div class="do"><span class="sm">${u("now")}</span><p>${esc(t(G.step[c.k]))}</p>${b("show", u("show"))}</div>${c.k === "prio" ? `<p class="sm">${u("prioP")}</p>` : ""}` : `<p>${u("aloneP")}</p>`) +
      (guided || done ? `<ul class="steps">${st.map(k => `<li class="${k.ok ? "ok" : k === c ? "cur" : ""}"><span>${k.ok ? "✓" : k === c ? "●" : "○"}</span><span>${esc(t(G.step[k.k]))}</span></li>`).join("")}</ul>` : "") +
      `<div class="why"><h3>${u("effect")}</h3><p>${esc(t(m.effect))}</p></div>` + (done ? "" : `<div class="seg">${[["1", "help"], ["", "alone"]].map(([v, k]) => `<button type="button" data-a="mode" data-v="${v}" aria-pressed="${guided === !!v}">${u(k)}</button>`).join("")}</div>`);
  }
  $("coach").innerHTML = h; $("coach").dir = li === 3 ? "rtl" : "ltr"; $("coach").lang = LG[li];
}
/* ---------- drawing ---------- */
function key(e) { if (!e || !e.closest) return null; if (e.id) return "#" + e.id; const a = [...e.attributes].filter(x => x.name.startsWith("data-")); return a.length ? a.map(x => `[${x.name}="${CSS.escape(x.value)}"]`).join("") : null; }
function draw() {
  const f = document.activeElement, fk = key(f), fw = f?.closest?.("[data-w]")?.dataset.w, sc = {}; let pos = null; try { pos = f.selectionStart; } catch (e) {}
  document.querySelectorAll("[data-s]").forEach(e => sc[e.dataset.s] = [e.scrollTop, e.scrollLeft, e.childNodes.length]); const cs = $("coach").scrollTop;
  const tw = topW();
  wins.forEach(w => { w.el.classList.toggle("top", w === tw); w.el.querySelector(".body").innerHTML = R[w.k](); });
  coach(); $("coach").scrollTop = cs;
  const ce = $("company"); ce.hidden = !co.on; ce.innerHTML = co.on ? company() : ""; ce.dir = li === 3 ? "rtl" : "ltr"; ce.lang = LG[li]; for (const i of ["desktop", "coach", "bar"]) $(i).inert = co.on;
  document.querySelectorAll("[data-s]").forEach(e => { const o = sc[e.dataset.s]; if (e.dataset.end && (!o || o[2] !== e.childNodes.length || e.tagName === "PRE")) e.scrollTop = e.scrollHeight; else if (o) { e.scrollTop = o[0]; e.scrollLeft = o[1]; } });
  let ics = $("desktop").querySelector(".icons"); if (!ics) { ics = document.createElement("div"); ics.className = "icons"; $("desktop").prepend(ics); ics.innerHTML = Object.keys(APPS).map(k => `<button type="button" data-app="${k}">${ic(k, APPS[k][1])}${APPS[k][0]}</button>`).join(""); }
  const bs = $("bar").scrollLeft;
  $("bar").innerHTML = `<button type="button" class="hm" data-a="home">${cu("home")}</button><div class="apps">${Object.keys(APPS).map(k => { const w = wins.find(x => x.k === k); return `<button type="button" class="app${w ? " open" : ""}${w && w === tw ? " top" : ""}" data-app="${k}" title="${APPS[k][0]}" aria-label="${APPS[k][0]}">${ic(k, APPS[k][1])}</button>`; }).join("")}</div><div class="lang row">${["EN", "FR", "NL", "ع"].map((x, i) => `<button type="button" data-l="${i}" aria-pressed="${i === li}" aria-label="${["English", "Français", "Nederlands", "العربية"][i]}">${x}</button>`).join("")}</div><time>10:05</time>`; $("bar").scrollLeft = bs;
  if (fk) { const e = (fw && document.querySelector(`[data-w=${fw}] ${fk}`)) || document.querySelector(fk); if (e && e !== document.activeElement) { e.focus({ preventScroll: true }); if (pos != null) try { e.setSelectionRange(pos, pos); } catch (x) {} } }
}
function res(r) { if (r) toast(t(r.msg), !r.ok); save(); draw(); }
function wait(c, h, ms, fn) { busy = { c, h }; draw(); setTimeout(() => { busy = null; fn(); save(); draw(); }, ms); }
function showMe() {
  const x = C(), c = stepsOf(x).find(k => !k.ok); if (!c) return;
  const [app, sel] = c.go(x); if (app === "company") { seenMap = true; save(); return home({ d: "fin", st: 0, sys: "db" }); } open(app); draw();
  if (app === "lap") visit();
  const e = document.querySelector(`[data-w=${app}] ${sel.split(",")[0]}`) || document.querySelector(sel);
  if (e) { e.scrollIntoView({ block: "nearest", inline: "nearest" }); e.classList.add("pulse"); e.focus({ preventScroll: true }); setTimeout(() => e.classList.remove("pulse"), 3500); }
}
/* What you look at on the laptop is saved as a test result. */
function visit() {
  const v = V.lap, d = E.device(s, v.d); if (!d.user || busy) return;
  if (d.driver === "bad" && !crashed[d.id]) { crashed[d.id] = 1; return wait("blue", `<p style="font-size:64px;line-height:1">:(</p><h1>Your device ran into a problem and needs to restart.</h1><p>Stop code: DRIVER_IRQL_NOT_LESS_OR_EQUAL</p><p>What failed: usbdock.sys</p>`, 2600, () => {}); }
  if (d.bitlocker === "locked") saw(d, "BitLocker screen, key ID " + d.keyId);
  else if (v.app === "gear" && v.set === "net") saw(d, "Settings: network, address " + (E.blocker(s, d, "lan") === "noip" ? "169.254.18.77" : "valid, DNS " + (d.dns === "manual" ? "set by hand" : "automatic")));
  else if (v.app === "gear" && v.set === "disp") saw(d, "Settings: display 2 at " + (d.dock === "fault" ? "1024 x 768" : "1920 x 1080"));
  else if (v.app === "gear" && v.set === "sto") saw(d, "Settings: storage, " + (d.disk === "full" ? "1.4 GB free" : "116.5 GB free"));
  else if (v.app === "web" && v.page === "owa") { if (!E.blocker(s, d, "entra")) E.act(s, "desk", { device: d.id, op: "webmail" }); }
  else if (v.app === "web" && v.page !== "pub") saw(d, { erp: "ERP", portal: "Intranet", files: "SharePoint" }[v.page] + " in browser: " + (E.blocker(s, d, v.page) ? "does not open" : "page opens"));
  save(); draw();
}
function start(id) { co.on = false; cur = id; V.chat = id; V.desk = { ...V.desk, p: "inc", id, d: null }; const d = devOf(T(id)); if (d && d.user) V.lap = { d: d.id, app: null, set: "net", page: "erp", dm: "" }; open("desk"); open("chat"); save(); draw(); if (small()) $("coach").scrollTop = 0; }

const A = {
  home: () => home(), cdesk: () => { co.on = false; draw(); }, cst: x => { co.st = +x.i; co.sys = null; draw(); }, csys: x => { co.sys = co.sys === x.k ? null : x.k; draw(); }, cgo: x => home({ d: x.d2, st: +x.i, sys: null }),
  cplay: x => { if (x.id === "INC-110" && !T(x.id)) return A.outage(); start(x.id); },
  go: x => start(x.id), list: () => { cur = null; save(); draw(); }, show: showMe, mode: x => { guided = !!x.v; save(); draw(); },
  next: () => { const n = s.tickets.find(y => main(y) && y.state !== "Resolved"); if (n) start(n.id); else { cur = null; draw(); } },
  outage: () => { D.outage(s); seenMap = false; start("INC-110"); },
  reset: () => { if (!sure) { sure = true; return draw(); } sure = false; s = E.clone(D.seed); chat = {}; draft = {}; code = {}; logs = {}; shown = {}; crashed = {}; loggedOut = {}; clip = ""; cur = null; seenMap = false; wins.forEach(w => w.el.remove()); wins = []; V.desk = { p: "inc", id: null, f: "", st: "" }; V.chat = null; save(); draw(); },
  dp: x => { V.desk = { ...V.desk, p: x.p, id: null, d: null, kb: null, base: null, q: "" }; V.diag = "start"; draw(); },
  tk: x => { V.desk = { ...V.desk, id: x.id || null, p: x.id ? (T(x.id).kind === "incident" ? "inc" : "req") : V.desk.p }; if (x.id && main(T(x.id))) { cur = x.id; V.chat = x.id; save(); } open("desk"); draw(); },
  ci: x => { V.desk = { ...V.desk, p: "ci", id: null, d: x.id || null }; open("desk"); draw(); }, usr: x => { V.entra = { ...V.entra, p: "users", id: x.id || null }; open("entra"); draw(); },
  base: x => { V.desk.base = x.i === "" ? null : +x.i; draw(); }, sub: x => { if (subs[x.i]) delete subs[x.i]; else subs[x.i] = 1; save(); draw(); },
  kbo: x => { const i = Object.keys(D.story).find(y => D.story[y].code === x.c); V.desk = { ...V.desk, p: "kb", id: null, d: null, kb: i }; draw(); },
  attach: () => res(E.act(s, "attach", { id: cur, code: D.story[V.desk.kb].code })), find: () => { V.desk = { ...V.desk, p: "kb", id: null, d: null, kb: null, base: null, q: "" }; V.diag = "start"; draw(); $("kq").focus(); },
  kb: x => { V.desk.kb = x.id || null; draw(); }, dq: x => { const [k, i] = x.to.split(":"); if (k === "to") V.diag = i; else { V.desk.kb = i; V.diag = "start"; } draw(); },
  chg: x => res(E.act(s, "change", { id: x.id, step: x.op })),
  say: x => { talk(x.q); save(); draw(); },
  la: x => { V.lap.app = x.p || null; const d = E.device(s, V.lap.d); if (x.p && d.disk === "full") return wait("black", '<div class="spin"></div><p>Please wait…</p>', 1500, visit); draw(); if (x.p) visit(); },
  ls: x => { V.lap.set = x.p; draw(); visit(); }, lb: x => { V.lap.page = x.p; draw(); visit(); }, dm: () => { V.lap.dm = V.lap.dm ? "" : "dock"; draw(); },
  ds: x => { const d = E.device(s, V.lap.d), run = () => { const r = E.act(s, "desk", { device: d.id, op: x.op }); toast(t(r.msg), !r.ok); }; if (busy || !d.user) return;
    if (x.op === "restart" && d.bitlocker !== "locked" && !d.isolated) { V.lap.app = null; return wait("black", '<div class="spin"></div><p>Restarting…</p>', 1500, run); }
    if (x.op === "clean" || x.op === "dock") return wait("black", `<div class="spin"></div><p>${x.op === "dock" ? "No signal. Dock is off (30 s)…" : "Cleaning…"}</p>`, 1400, run); run(); save(); draw(); },
  zout: () => { loggedOut[V.lap.d] = 1; draw(); }, zin: () => { delete loggedOut[V.lap.d]; res(E.act(s, "desk", { device: V.lap.d, op: "relogin" })); },
  paste: () => { if (!clip) return toast(u("nokey"), 1); draft.rk = clip; draw(); },
  ep: x => { V.entra = { p: x.p, id: null, tab: "auth" }; draw(); }, et: x => { V.entra.tab = x.p; draw(); }, ed: x => { V.entra = { p: "dev", id: null, d: x.id || null, tab: "auth" }; draw(); },
  en: x => res(E.act(s, "entra", { user: V.entra.id, op: x.op, group: x.g || $("gr")?.value })),
  showKey: x => { if (!x.id) return; const r = E.act(s, "entra", { user: x.id, op: "showKey" }); if (r.ok) { shown[x.key] = 1; save(); draw(); } else res(r); },
  copy: x => { clip = G.keys[x.key]; toast(u("copied")); try { navigator.clipboard.writeText(clip).catch(() => {}); } catch (e) {} },
  ip: x => { V.intune = { p: x.p, id: null }; draw(); }, id: x => { V.intune = { p: "dev", id: x.id || null }; draw(); }, bp: x => { V.bench.p = x.p; draw(); },
  as: x => { const o = V.lap.d; const r = E.act(s, "asset", { device: x.id, op: x.op }); if (x.op === "collect" && r.ok && o === x.id) V.lap.d = "LAP-05"; res(r); }, give: x => $("gu").value && res(E.act(s, "asset", { device: x.id, op: "give", value: $("gu").value })),
  note: () => { const r = E.act(s, "note", { id: V.desk.id, text: $("nt").value }); if (r.ok) delete draft[V.desk.id]; res(r); },
  assign: () => res(E.act(s, "assign", { id: V.desk.id, team: $("tm").value })), resolve: () => res(E.act(s, "resolve", { id: V.desk.id, code: $("rc").value })),
  major: () => res(E.act(s, "major", { id: V.desk.id })), problem: () => res(E.act(s, "problem", { id: V.desk.id })), askOwner: () => res(E.act(s, "askOwner", { id: V.desk.id })),
};
document.addEventListener("click", e => {
  const n = e.target.closest("[data-d]"); if (n) return pickDep(n.dataset.d);
  const x = e.target.closest("button"); if (!x) return; const d = x.dataset;
  if (d.wa) { const w = wins.find(y => y.el.contains(x)); if (d.wa === "close") { w.el.remove(); wins = wins.filter(y => y !== w); } else w.el.classList.toggle(d.wa); return draw(); }
  if (d.app) { const w = wins.find(y => y.k === d.app); if (w && w === topW() && x.closest("#bar") && !small()) w.el.classList.add("min"); else open(d.app); return draw(); }
  if (d.l) { li = +d.l; save(); return draw(); }
  if (d.a) { if (d.a !== "reset") sure = false; A[d.a](d); }
});
function pickDep(d) { Object.assign(co, { d, st: 0, sys: null, q: "" }); draw(); }
document.addEventListener("keydown", e => { const n = e.target.closest?.("[data-d]"); if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pickDep(n.dataset.d); } });
document.addEventListener("input", e => { const x = e.target; if (x.id === "nt") draft[V.desk.id] = x.value; if (x.id === "rk") draft.rk = x.value; if (x.id === "cq") { co.q = x.value; draw(); } if (x.id === "kq") { V.desk.q = x.value; draw(); } if (x.id === "df") { V.desk.f = x.value; draw(); } });
document.addEventListener("change", e => {
  const x = e.target, d = x.dataset, lap = V.lap.d;
  if (x.id === "ds") { V.desk.st = x.value; draw(); }
  else if (x.id === "rc") { code[V.desk.id] = x.value; draw(); }
  else if (x.id === "gr") V.entra.g = x.value;
  else if (x.id === "gu") V.gu = x.value;
  else if (x.id === "ld") { V.lap = { d: x.value, app: null, set: "net", page: "erp", dm: "" }; draw(); visit(); }
  else if (x.id === "bd") { V.bench.d = x.value; draw(); }
  else if (x.id === "dn") { if (x.value === "auto") { E.run(s, lap, "Set-DnsClientServerAddress -InterfaceAlias Ethernet -ResetServerAddresses"); res({ ok: true, msg: E.M.done }); } else draw(); }
  else if (x.id === "mc") { if (x.value === "head") res(E.act(s, "desk", { device: lap, op: "audio" })); }
  else if (d.as) res(E.act(s, "asset", { device: d.id, op: d.as, value: x.value }));
  else if (d.tf) { E.act(s, "setField", { id: V.desk.id, field: d.tf, value: x.value }); save(); draw(); }
  else if (x.id === "rf" && x.files[0]) x.files[0].text().then(y => { const r = JSON.parse(y); if (!Array.isArray(r.families) || !(r.total >= 0)) throw 0; rep = r; own = true; draw(); }).catch(() => toast(u("badfile"), 1));
});
document.addEventListener("submit", e => {
  e.preventDefault(); const f = e.target.dataset.form, d = E.device(s, V.lap.d);
  if (f === "cmd") { const c = $("ci").value, r = E.run(s, d.id, c); logs[d.id] = (logs[d.id] || "") + "PS C:\\> " + c + "\n" + r.out + "\n\n"; if (r.res) toast(t(r.res.msg), !r.res.ok); save(); draw(); $("ci").value = ""; }
  if (f === "key") { const v = $("rk").value.trim(), k = Object.keys(G.keys).find(i => G.keys[i] === v); draft.rk = ""; res(E.act(s, "entra", { user: d.user, op: "bitlocker", group: k || "" })); }
  if (f === "wipe") { const y = E.device(s, V.bench.d); if ($("wn").value.trim().toUpperCase() !== y.id) return toast(u("nameWrong"), 1); const r = E.act(s, "asset", { device: y.id, op: "wipe" }); if (!r.ok) return res(r); wait("", "Wiping… do not switch off.", 1800, () => toast(t(r.msg))); }
});
/* move windows */
let drag = null;
$("desktop").addEventListener("pointerdown", e => {
  const el = e.target.closest(".win"); if (!el) return; const w = wins.find(y => y.el === el);
  if (w !== topW()) { front(w); wins.forEach(y => y.el.classList.toggle("top", y === w)); }
  if (small() || el.classList.contains("max") || !e.target.closest(".tb") || e.target.closest("button")) return;
  drag = { el, x: e.clientX - el.offsetLeft, y: e.clientY - el.offsetTop }; e.target.closest(".tb").setPointerCapture(e.pointerId);
});
document.addEventListener("pointermove", e => { if (!drag) return; const p = $("desktop"); drag.el.style.left = Math.max(-drag.el.offsetWidth + 90, Math.min(p.clientWidth - 90, e.clientX - drag.x)) + "px"; drag.el.style.top = Math.max(0, Math.min(p.clientHeight - 40, e.clientY - drag.y)) + "px"; });
document.addEventListener("pointerup", () => drag = null);
document.addEventListener("dblclick", e => { const h = e.target.closest(".tb"); if (h && !e.target.closest("button")) h.parentNode.classList.toggle("max"); });

const h = location.hash.slice(1); home();
if (T(h) && main(T(h))) start(h); 
}

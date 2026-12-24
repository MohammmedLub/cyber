/* Renderer — TotalEnergies × INTEC. Geen dependencies / aucune dépendance. */
(function () {
  "use strict";

  const C = window.CONTENT;
  const STORE = "te-intec-v1";
  const state = load();
  let lang = pickLang();

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (_) { return {}; }
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (_) { /* private mode */ }
  }
  function pickLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "nl" || q === "fr") return q;
    if (state.lang === "nl" || state.lang === "fr") return state.lang;
    return (navigator.language || "").toLowerCase().startsWith("fr") ? "fr" : "nl";
  }

  /* t(): string or {nl, fr} -> string in the active language */
  const t = (x) => (x == null ? "" : typeof x === "string" || typeof x === "number" ? String(x) : x[lang] ?? x.nl ?? "");
  const ui = () => C.ui[lang];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const h = (tag, cls, html) => `<${tag}${cls ? ` class="${cls}"` : ""}>${html}</${tag}>`;

  /* ---------- block renderers ---------- */
  const R = {
    prose: (b) => h("div", "prose", t(b.text)),

    callout: (b) => h("div", `callout ${b.kind || "info"}`, t(b.text)),

    cards: (b) =>
      (b.heading ? h("h3", "", t(b.heading)) : "") +
      h("div", "cards", b.items.map((c) => {
        const tags = (c.tags || []).map((x) => h("span", "tag", esc(x))).join("");
        const inner = h("h4", "", t(c.title)) + h("p", "", t(c.text)) + (tags ? h("div", "tags", tags) : "");
        if (c.href) return `<a class="card link" href="${esc(c.href)}">${inner}</a>`;
        return c.link ? `<a class="card link" href="#${c.link}">${inner}</a>` : h("div", "card", inner);
      }).join("")),

    stats: (b) =>
      h("div", "stats", b.items.map((s) => h("div", "stat", h("strong", "", esc(s.value)) + h("span", "", t(s.label)))).join("")) +
      (b.note ? h("p", "note", t(b.note)) : ""),

    table: (b) =>
      `<div class="table-wrap"><table>${b.caption ? h("caption", "", t(b.caption)) : ""}` +
      `<thead><tr>${b.head.map((c) => h("th", "", t(c))).join("")}</tr></thead>` +
      `<tbody>${b.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? h("th", "", t(c)) : h("td", "", t(c)))).join("")}</tr>`).join("")}</tbody></table></div>`,

    steps: (b) =>
      (b.heading ? h("h3", "", t(b.heading)) : "") +
      h("ol", "steps", b.items.map((s) => h("li", "", h("strong", "", t(s.title)) + h("p", "", t(s.text)))).join("")),

    sources: (b) =>
      h("details", "sources", h("summary", "", esc(ui().sources)) +
        h("ul", "", b.items.map(([label, url]) => h("li", "", `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`)).join(""))),

    cases: (b) =>
      h("div", "cases", b.items.map((c, i) => {
        const list = (arr) => h("ul", "", arr.map((x) => h("li", "", t(x))).join(""));
        return `<details class="case"${i === 0 ? " open" : ""}>` +
          h("summary", "", t(c.title)) +
          h("div", "case-body",
            h("div", "field", h("b", "", ui().symptom) + h("p", "", t(c.symptom))) +
            h("div", "field", h("b", "", ui().diagnose) + list(c.diagnose)) +
            h("div", "field", h("b", "", ui().fix) + list(c.fix)) +
            h("div", "field warn", h("b", "", ui().escalate) + h("p", "", t(c.escalate))) +
            h("div", "field intec", h("b", "", ui().intecLink) + h("p", "", t(c.intec))) +
            h("div", "field lesson", h("b", "", ui().lesson) + h("p", "", t(c.lesson)))) +
          `</details>`;
      }).join("")),

    templates: (b) =>
      h("h3", "", t(b.heading)) +
      h("div", "cards", b.items.map((x) =>
        h("div", "card template", h("h4", "", t(x.title)) + h("p", "quote", esc(x[lang])) +
          `<button type="button" class="copy" data-copy="${esc(x[lang])}">⧉ Copy</button>`)).join("")),

    skills: (b) => {
      const vals = (state.skills && state.skills[b.key]) || {};
      const levels = ui().levels;
      const scored = b.items.filter((s) => vals[s.id] != null);
      const avg = scored.length ? scored.reduce((a, s) => a + vals[s.id], 0) / (b.items.length * 4) : 0;
      return h("h3", "", t(b.heading)) +
        `<div class="meter" title="${esc(ui().progress)}"><span style="width:${Math.round(avg * 100)}%"></span><em>${esc(ui().progress)}: ${Math.round(avg * 100)}%</em></div>` +
        h("div", "skills", b.items.map((s) => {
          const meta = [s.intec && `INTEC: ${t(s.intec)}`, s.work && `TotalEnergies: ${t(s.work)}`, s.proof && `✓ ${t(s.proof)}`]
            .filter(Boolean).map((m) => h("span", "", esc(m))).join("");
          const btns = levels.map((lv, i) =>
            `<button type="button" class="lvl${vals[s.id] === i ? " on" : ""}" data-skill="${b.key}" data-id="${s.id}" data-lvl="${i}" aria-pressed="${vals[s.id] === i}" title="${esc(lv)}">${i}</button>`).join("");
          const cur = vals[s.id] != null ? levels[vals[s.id]] : "—";
          return h("div", "skill", h("div", "skill-name", h("strong", "", t(s.name)) + h("div", "skill-meta", meta)) +
            h("div", "skill-lvls", btns + h("small", "", esc(cur))));
        }).join("")) +
        h("div", "tools", `<button type="button" data-export>${esc(ui().export)}</button> <button type="button" data-reset="${b.key}">${esc(ui().reset)}</button> <small>${esc(ui().saved)}</small>`);
    },

    plan: (b) => {
      const done = (state.plan && state.plan[b.key]) || {};
      const n = b.items.filter((w) => done[w.week]).length;
      return `<div class="meter"><span style="width:${Math.round((n / b.items.length) * 100)}%"></span><em>${n}/${b.items.length} ${esc(ui().done)}</em></div>` +
        h("div", "plan", b.items.map((w) =>
          `<label class="week${done[w.week] ? " done" : ""}"><input type="checkbox" data-plan="${b.key}" data-week="${w.week}"${done[w.week] ? " checked" : ""}>` +
          h("div", "",
            h("div", "wk", `${esc(ui().week)} ${w.week} · <strong>${t(w.focus)}</strong>`) +
            h("p", "", `<b>INTEC:</b> ${t(w.intec)}<br><b>TotalEnergies:</b> ${t(w.work)}<br><b>→</b> ${t(w.out)}`)) +
          `</label>`).join("")) +
        h("div", "tools", `<small>${esc(ui().saved)}</small>`);
    },

    star: (b) =>
      h("div", "cases", b.items.map((s) =>
        `<details class="case">` + h("summary", "", t(s.title)) +
        h("div", "case-body star", ["s", "t", "a", "r"].map((k) =>
          h("div", "field", h("b", "", `${k.toUpperCase()} · ${esc(ui().star[k])}`) + h("p", "", t(s[k])))).join("")) +
        `</details>`).join("")),

    sops: (b) =>
      h("div", "cases", b.items.map((s) => {
        const done = checks(s.id);
        const n = s.steps.filter((_, i) => done[i]).length;
        const list = (arr) => h("ul", "", arr.map((x) => h("li", "", t(x))).join(""));
        return `<details class="case sop" id="${s.id}">` +
          h("summary", "", `${t(s.title)} <span class="pill">${n}/${s.steps.length}</span>`) +
          h("div", "case-body",
            h("div", "field", h("b", "", ui().trigger) + h("p", "", t(s.trigger))) +
            h("div", "field", h("b", "", ui().roles) + h("p", "", t(s.roles))) +
            h("div", "field", h("b", "", ui().before) + h("p", "", t(s.before))) +
            h("div", "field", h("b", "", ui().stepsLbl) + checklistHtml(s.id, s.steps)) +
            h("div", "field", h("b", "", ui().doneWhen) + h("p", "", t(s.done))) +
            h("div", "field warn", h("b", "", ui().pitfalls) + list(s.pitfalls)) +
            h("div", "field warn", h("b", "", ui().escalate) + h("p", "", t(s.escalate))) +
            h("div", "field", h("b", "", ui().kpi) + h("p", "", t(s.kpi))) +
            h("div", "field intec", h("b", "", ui().intecLink) + h("p", "", t(s.intec)))) +
          `</details>`;
      }).join("")) + h("div", "tools", `<small>${esc(ui().saved)}</small>`),

    checklist: (b) => {
      const done = checks(b.key);
      const n = b.items.filter((_, i) => done[i]).length;
      return (b.heading ? h("h3", "", t(b.heading)) : "") +
        `<div class="meter"><span style="width:${Math.round((n / b.items.length) * 100)}%"></span><em>${n}/${b.items.length} ${esc(ui().done)}</em></div>` +
        checklistHtml(b.key, b.items);
    },

    labs: (b) =>
      h("div", "cases", b.items.map((x) => {
        const done = checks(x.id);
        return `<details class="case" id="${x.id}">` +
          h("summary", "", `${t(x.title)} <span class="pill">${esc(x.module)} · ${esc(x.hours)}</span>${done[0] ? " ✅" : ""}`) +
          h("div", "case-body",
            h("p", "", h("em", "", t(x.goal))) +
            h("ol", "steps-sm", x.steps.map((s) => h("li", "", t(s))).join("")) +
            h("div", "field intec", h("b", "", ui().proof) + h("p", "", t(x.proof))) +
            h("div", "field lesson", h("b", "", ui().validate) + h("p", "", t(x.validate))) +
            checklistHtml(x.id, [{ nl: "Lab afgerond en bewijs online", fr: "Lab terminé et preuve en ligne" }])) +
          `</details>`;
      }).join("")),

    sim: (b) =>
      h("div", "sims", b.items.map((sc) => {
        const st = simState(sc.id);
        const node = sc.nodes[st.node] || sc.nodes.start;
        const log = st.log.map((l) => h("li", l.pts > 0 ? "ok" : "ko", `${t(l.fb)} <b>+${l.pts}</b>`)).join("");
        const opts = node.end ? "" : h("div", "opts", node.options.map((o, i) =>
          `<button type="button" class="opt" data-sim="${sc.id}" data-opt="${i}">${t(o.label)}</button>`).join(""));
        const pct = Math.round((st.score / sc.max) * 100);
        return h("div", "card sim",
          h("h4", "", t(sc.title)) +
          (log ? h("ol", "simlog", log) : "") +
          h("p", node.end ? "simend" : "simq", t(node.text)) + opts +
          h("div", "tools", `<span class="pill">${esc(ui().score)}: ${st.score}/${sc.max} (${pct}%)</span> ` +
            `<button type="button" data-simreset="${sc.id}">${esc(ui().restart)}</button>`));
      }).join("")),

    quiz: (b) => {
      const ans = (state.quiz && state.quiz[b.key]) || {};
      const mods = {};
      b.items.forEach((q, i) => {
        const m = (mods[q.mod] = mods[q.mod] || { n: 0, ok: 0 });
        m.n++; if (ans[i] === q.a) m.ok++;
      });
      const answered = Object.keys(ans).length;
      const summary = h("div", "stats", Object.entries(mods).map(([m, v]) =>
        h("div", "stat", h("strong", "", `${Math.round((v.ok / v.n) * 100)}%`) + h("span", "", `${esc(m)} (${v.ok}/${v.n})`))).join(""));
      return h("h3", "", `${esc(ui().result)} · ${answered}/${b.items.length} ${esc(ui().answered)}`) + summary +
        h("ol", "quiz", b.items.map((q, i) => {
          const a = ans[i];
          const fb = a == null ? "" : h("p", a === q.a ? "qfb ok" : "qfb ko", `${a === q.a ? "✓ " + esc(ui().correct) : "✗ " + esc(ui().wrong)} — ${t(q.why)}`);
          return h("li", "", h("p", "", `<span class="tag">${esc(q.mod)}</span> ${t(q.q)}`) +
            h("div", "opts", q.opts.map((o, j) =>
              `<button type="button" class="opt${a === j ? (j === q.a ? " right" : " wrongsel") : ""}${a != null && j === q.a ? " right" : ""}" data-quiz="${b.key}" data-q="${i}" data-a="${j}">${t(o)}</button>`).join("")) + fb);
        }).join("")) +
        h("div", "tools", `<button type="button" data-quizreset="${b.key}">${esc(ui().reset)}</button> <small>${esc(ui().saved)}</small>`);
    },

    calc: (b) => {
      const v = (state.calc && state.calc[b.key]) || {};
      return h("div", "card calc",
        h("div", "calc-in", b.inputs.map((x) =>
          `<label>${esc(t(x.label))}<input type="number" min="0" step="any" data-calc="${b.key}" data-id="${x.id}" value="${esc(v[x.id] ?? x.value)}"></label>`).join("")) +
        `<div class="calc-out" data-calcout="${b.key}">${calcOut(b)}</div>`);
    },

    problems: (b) => {
      const ans = (state.quiz && state.quiz[b.key]) || {};
      const sopT = {}, labT = {};
      for (const s of C.sections) for (const x of s.blocks) {
        if (x.type === "sops") x.items.forEach((i) => (sopT[i.id] = i.title));
        if (x.type === "labs") x.items.forEach((i) => (labT[i.id] = i.title));
      }
      const solved = b.items.filter((p) => ans[p.id] === p.q.a).length;
      let steps = 0, total = 0;
      b.items.forEach((p) => { const d = checks(p.id); total += p.diag.length; steps += p.diag.filter((_, i) => d[i]).length; });
      const perMod = Object.keys(b.mods).map((m) => {
        const ps = b.items.filter((p) => p.mods.includes(m));
        const ok = ps.filter((p) => ans[p.id] === p.q.a).length;
        return h("div", "stat", h("strong", "", `${ok}/${ps.length}`) + h("span", "", esc(t(b.mods[m]))));
      }).join("");
      const flat = (x) => (typeof x === "string" ? x : `${x.nl} ${x.fr}`);
      const toolbar =
        h("div", "stats", h("div", "stat", h("strong", "", `${solved}/${b.items.length}`) + h("span", "", esc(ui().solved))) +
          h("div", "stat", h("strong", "", `${steps}/${total}`) + h("span", "", esc(ui().stepsDone)))) +
        h("div", "stats mods", perMod) +
        `<input type="search" class="psearch" placeholder="${esc(ui().psearch)}" aria-label="${esc(ui().psearch)}" value="${esc(probQ)}">` +
        h("div", "pfilter", [`all`, ...Object.keys(b.mods)].map((m) =>
          `<button type="button" class="opt${probMod === m ? " right" : ""}" data-pmod="${m}">${esc(m === "all" ? ui().allMods : t(b.mods[m]))}</button>`).join("")) +
        `<p class="pcount"></p>`;
      const card = (p) => {
        const d = checks(p.id);
        const n = p.diag.filter((_, i) => d[i]).length;
        const a = ans[p.id];
        const hay = [p.title, p.cause, p.fix, ...p.symptoms, ...p.cmds, ...p.mods.map((m) => b.mods[m])].map(flat).join(" ").toLowerCase();
        const cmds = h("div", "cmds", p.cmds.map((c) => {
          const txt = t(c);
          return `<div class="cmd"><code>${esc(txt)}</code><button type="button" data-copy="${esc(txt)}" aria-label="${esc(ui().copy)}">⧉</button></div>`;
        }).join(""));
        const quick = h("div", "field quick", h("b", "", esc(ui().quick)) + h("p", "", t(p.q.q)) +
          h("div", "opts", p.q.opts.map((o, j) =>
            `<button type="button" class="opt${a === j ? (j === p.q.a ? " right" : " wrongsel") : ""}${a != null && a !== j && j === p.q.a ? " right" : ""}" data-pq="${b.key}" data-pid="${p.id}" data-a="${j}">${t(o)}</button>`).join("")) +
          (a == null ? "" : h("p", a === p.q.a ? "qfb ok" : "qfb ko", `${a === p.q.a ? "✓ " + esc(ui().correct) : "✗ " + esc(ui().wrong)} — ${t(p.q.why)}`)));
        return `<details class="case prob" id="${p.id}" data-mods="${p.mods.join(" ")}" data-hay="${esc(hay)}">` +
          h("summary", "", `${t(p.title)} ` + p.mods.map((m) => `<span class="tag">${esc(t(b.mods[m]))}</span>`).join(" ") +
            ` <span class="pill">${n}/${p.diag.length}</span>${p.freq ? ` <span class="pill hot">${esc(t(p.freq))}</span>` : ""}${a === p.q.a ? " ✅" : ""}`) +
          h("div", "case-body",
            h("div", "field", h("b", "", esc(ui().symptoms)) + h("ul", "", p.symptoms.map((x) => h("li", "", t(x))).join(""))) +
            h("div", "field", h("b", "", esc(ui().cause)) + h("p", "", t(p.cause))) +
            h("div", "field wide", h("b", "", esc(ui().diag)) + checklistHtml(p.id, p.diag)) +
            h("div", "field wide", h("b", "", esc(ui().cmds)) + cmds) +
            h("div", "field lesson", h("b", "", esc(ui().fix)) + h("p", "", t(p.fix))) +
            h("div", "field warn", h("b", "", esc(ui().escalate)) + h("p", "", t(p.escalate))) +
            h("div", "field", h("b", "", esc(ui().prevent)) + h("p", "", t(p.prevent))) +
            h("div", "field intec", h("b", "", esc(ui().links)) + h("ul", "",
              (sopT[p.sop] ? h("li", "", `<a href="#${p.sop}">${t(sopT[p.sop])}</a>`) : "") +
              h("li", "", p.mods.map((m) => esc(t(b.mods[m]))).join(" · ")) +
              (labT[p.lab] ? h("li", "", `<a href="#${p.lab}">${t(labT[p.lab])}</a>`) : ""))) +
            quick) +
          `</details>`;
      };
      return toolbar + Object.entries(b.families).map(([f, title]) =>
        `<div class="pfam">` + h("h3", "", esc(t(title))) +
        h("div", "cases", b.items.filter((p) => String(p.fam) === f).map(card).join("")) + `</div>`).join("") +
        h("div", "tools", `<button type="button" data-quizreset="${b.key}">${esc(ui().reset)}</button> <small>${esc(ui().saved)}</small>`);
    },

    tracker: (b) => {
      const v = (state.calc && state.calc[b.key]) || {};
      return (b.heading ? h("h3", "", t(b.heading)) : "") +
        `<div class="table-wrap"><table class="tracker"><thead><tr>${b.head.map((c) => h("th", "", t(c))).join("")}</tr></thead><tbody>` +
        b.rows.map((r) => `<tr><th>${r.link ? `<a href="#${r.link}">${t(r.label)}</a>` : t(r.label)}</th>` +
          `<td><input type="number" min="0" step="1" inputmode="numeric" data-calc="${b.key}" data-id="${r.id}" value="${esc(v[r.id] ?? "")}" aria-label="${esc(t(r.label))}"></td>` +
          `<td>${r.ref != null ? esc(r.ref.toLocaleString(lang === "fr" ? "fr-BE" : "nl-BE")) : "—"}</td></tr>`).join("") +
        `</tbody></table></div><div class="calc-out" data-trackout="${b.key}">${trackOut(b)}</div>`;
    },

    bpmn: (b) =>
      (b.map ? bpmnMap(b) : "") +
      h("div", "bpmns", b.items.map((p) => `<div class="card bp" id="bp-${p.id}">${bpmnInner(b, p)}</div>`).join("")),

    glossary: (b) =>
      `<input type="search" class="gsearch" placeholder="${esc(ui().search)}" aria-label="${esc(ui().search)}">` +
      `<div class="table-wrap"><table class="gloss"><thead><tr><th>NL</th><th>FR</th><th>EN</th><th>${lang === "fr" ? "Définition" : "Uitleg"}</th></tr></thead><tbody>` +
      b.items.map((g) => `<tr data-q="${esc((g.nl + " " + g.fr + " " + g.en + " " + g.def.nl + " " + g.def.fr).toLowerCase())}"><th>${esc(g.nl)}</th><td>${esc(g.fr)}</td><td><i>${esc(g.en)}</i></td><td>${esc(t(g.def))}</td></tr>`).join("") +
      `</tbody></table><p class="noresults" hidden>${esc(ui().noResults)}</p></div>`,
  };

  /* ---------- helpers for interactive blocks ---------- */
  function checks(key) { return (state.check && state.check[key]) || {}; }
  function checklistHtml(key, items) {
    const done = checks(key);
    return h("div", "checklist", items.map((x, i) =>
      `<label class="chk${done[i] ? " done" : ""}"><input type="checkbox" data-check="${esc(key)}" data-i="${i}"${done[i] ? " checked" : ""}> <span>${t(x)}</span></label>`).join(""));
  }
  function simState(id) {
    state.sim = state.sim || {};
    return state.sim[id] || { node: "start", score: 0, log: [] };
  }
  function findBlock(type, pred) {
    for (const s of C.sections) for (const b of s.blocks) if (b.type === type && pred(b)) return b;
    return null;
  }
  function calcOut(b) {
    const v = Object.assign({}, ...b.inputs.map((x) => ({ [x.id]: x.value })), (state.calc && state.calc[b.key]) || {});
    const n = (k) => Math.max(0, Number(v[k]) || 0);
    const hours = (n("tickets") * n("min") + n("reopen") * n("reopenMin")) / 60;
    const eur = hours * n("rate");
    const fmt = (x) => Math.round(x).toLocaleString(lang === "fr" ? "fr-BE" : "nl-BE");
    return h("div", "stats",
      h("div", "stat", h("strong", "", `${fmt(hours)} ${lang === "fr" ? "h" : "u"}`) + h("span", "", esc(ui().perMonth))) +
      h("div", "stat", h("strong", "", `€ ${fmt(eur)}`) + h("span", "", esc(ui().perMonth))) +
      h("div", "stat", h("strong", "", `€ ${fmt(eur * 12)}`) + h("span", "", esc(ui().perYear))) +
      h("div", "stat", h("strong", "", `${fmt((hours * 12) / 7.6)}`) + h("span", "", lang === "fr" ? "jours de travail / an" : "werkdagen / jaar")));
  }
  let probQ = "", probMod = "all";
  function filterProblems() {
    const q = probQ.trim().toLowerCase();
    let shown = 0, all = 0;
    document.querySelectorAll(".prob").forEach((d) => {
      all++;
      const ok = (probMod === "all" || d.dataset.mods.split(" ").includes(probMod)) && (!q || d.dataset.hay.includes(q));
      d.hidden = !ok; if (ok) shown++;
    });
    document.querySelectorAll(".pfam").forEach((f) => (f.hidden = !f.querySelector(".prob:not([hidden])")));
    const c = document.querySelector(".pcount");
    if (c) c.textContent = shown ? `${shown}/${all} ${ui().problemsLbl}` : ui().noResults;
  }
  function openHash() {
    if (!location.hash) return;
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!el) return;
    if (el.tagName === "DETAILS") { el.hidden = false; el.open = true; }
    el.scrollIntoView();
  }
  window.addEventListener("hashchange", openHash);
  function trackOut(b) {
    const v = (state.calc && state.calc[b.key]) || {};
    const num = (k) => Math.max(0, Number(v[k]) || 0);
    const fmt = (x) => Math.round(x).toLocaleString(lang === "fr" ? "fr-BE" : "nl-BE");
    const pct = (x) => `${(Math.round(x * 10) / 10).toLocaleString(lang === "fr" ? "fr-BE" : "nl-BE")} %`;
    if (b.mode === "kpi") {
      return h("div", "stats", b.kpis.map((k) => {
        const d = num(k.den), val = d ? (num(k.num) / d) * 100 : null;
        const delta = val == null || k.ref == null ? "" : ` (${lang === "fr" ? "groupe" : "groep"} ${k.ref} %)`;
        return h("div", "stat", h("strong", "", val == null ? "—" : pct(val)) + h("span", "", esc(t(k.label)) + esc(delta)));
      }).join(""));
    }
    const total = b.rows.reduce((a, r) => a + num(r.id), 0);
    if (!total) return h("p", "note", esc(t(b.empty)));
    const refTot = b.rows.reduce((a, r) => a + (r.ref || 0), 0);
    const ranked = b.rows.map((r) => ({ r, n: num(r.id) })).filter((x) => x.n).sort((a, c) => c.n - a.n);
    let cum = 0;
    const lines = ranked.map((x, i) => {
      const share = (x.n / total) * 100; cum += share;
      const g = x.r.ref && refTot ? (x.r.ref / refTot) * 100 : null;
      const flag = g != null && share - g >= 3 ? ` <span class="pill hot">${lang === "fr" ? "spécifique BE" : "BE-specifiek"}</span>` : "";
      return `<li><span class="bar" style="width:${Math.max(2, share)}%"></span><b>${i + 1}. ${t(x.r.label)}</b> — ${fmt(x.n)} · ${pct(share)}` +
        (g != null ? ` <small>(${lang === "fr" ? "groupe" : "groep"} ${pct(g)})</small>` : "") + flag +
        (i === 2 ? ` <small>← top 3 = ${pct(cum)}</small>` : "") + `</li>`;
    }).join("");
    return h("div", "stats", h("div", "stat", h("strong", "", fmt(total)) + h("span", "", lang === "fr" ? "total Belgique" : "totaal België"))) +
      h("ol", "pareto", lines);
  }
  /* ---------- BPMN ---------- */
  const PRINT = new URLSearchParams(location.search).get("print");
  const bpSel = {};
  const beOn = () => (PRINT ? new URLSearchParams(location.search).get("be") === "1" : !!state.bpBE);
  const beNote = (p, id) => (beOn() && p.be && p.be.n && p.be.n[id]) || null;
  const wrapTxt = (str, n, max = 3) => {
    const out = []; let line = "";
    String(str).split(/\s+/).forEach((w) => { if ((line + " " + w).trim().length > n && line) { out.push(line); line = w; } else line = (line + " " + w).trim(); });
    if (line) out.push(line);
    if (out.length > max) { out.length = max; out[max - 1] += "…"; }
    return out;
  };
  function bpmnMap(b) {
    return h("div", "bpmap", b.map.map((m, i) =>
      `${i ? '<span class="arrow" aria-hidden="true">→</span>' : ""}<a class="bpstage" href="#bp-${m.to}"><b>${esc(t(m.title))}</b><small>${esc(t(m.text))}</small></a>`).join(""));
  }
  function bpmnSvg(b, p, sel) {
    const LW = 112, LH = 100, CW = 158, NW = 128, NH = 54;
    const cols = Math.max(...p.nodes.map((n) => n.c)) + 1;
    const W = LW + cols * CW + 12, H = p.lanes.length * LH;
    const lane = (k) => p.lanes.indexOf(k);
    const cx = (n) => LW + n.c * CW + CW / 2, cy = (n) => lane(n.lane) * LH + LH / 2;
    const half = (n) => (n.type === "task" ? NW / 2 : n.type === "gw" ? 22 : 18);
    const byId = Object.fromEntries(p.nodes.map((n) => [n.id, n]));
    const done = checks("bp_" + p.id);
    let g = `<svg class="bpsvg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(t(p.title))}">` +
      `<defs><marker id="ah-${p.id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="ahead"/></marker></defs>`;
    p.lanes.forEach((k, i) => {
      g += `<rect class="lane${i % 2 ? " alt" : ""}" x="0" y="${i * LH}" width="${W}" height="${LH}"/>` +
        `<rect class="lanehd" x="0" y="${i * LH}" width="${LW - 8}" height="${LH}"/>` +
        wrapTxt(t(b.lanes[k]), 13, 4).map((l, j, a) => `<text class="lanetx" x="${(LW - 8) / 2}" y="${i * LH + LH / 2 + (j - (a.length - 1) / 2) * 14 + 4}">${esc(l)}</text>`).join("");
    });
    p.edges.forEach(([a, z, lbl]) => {
      const A = byId[a], Z = byId[z]; if (!A || !Z) return;
      let d, lx, ly;
      if (Z.c > A.c) {
        const sx = cx(A) + half(A), sy = cy(A), tx = cx(Z) - half(Z), ty = cy(Z);
        if (sy === ty) { d = `M${sx},${sy} H${tx}`; lx = (sx + tx) / 2; ly = sy - 6; }
        else { const mx = tx - 16; d = `M${sx},${sy} H${mx} V${ty} H${tx}`; lx = mx - 4; ly = (sy + ty) / 2; }
      } else {
        const by = Math.max(cy(A), cy(Z)) + LH / 2 - 8;
        d = `M${cx(A)},${cy(A) + (A.type === "task" ? NH / 2 : half(A))} V${by} H${cx(Z)} V${cy(Z) + (Z.type === "task" ? NH / 2 : half(Z))}`;
        lx = (cx(A) + cx(Z)) / 2; ly = by - 4;
      }
      g += `<path class="edge" d="${d}" marker-end="url(#ah-${p.id})"/>` + (lbl ? `<text class="edgetx" x="${lx}" y="${ly}">${esc(t(lbl))}</text>` : "");
    });
    p.nodes.forEach((n, i) => {
      const x = cx(n), y = cy(n), on = n.id === sel ? " sel" : "", ok = done[i] ? " ok" : "";
      let shape = "";
      if (n.type === "start") shape = `<circle class="ev start" cx="${x}" cy="${y}" r="18"/>`;
      else if (n.type === "end") shape = `<circle class="ev end" cx="${x}" cy="${y}" r="18"/>`;
      else if (n.type === "timer") shape = `<circle class="ev timer" cx="${x}" cy="${y}" r="18"/><circle class="ev timer" cx="${x}" cy="${y}" r="13"/><path class="clock" d="M${x},${y - 8} V${y} H${x + 6}"/>`;
      else if (n.type === "gw") shape = `<path class="gw" d="M${x},${y - 22} L${x + 22},${y} L${x},${y + 22} L${x - 22},${y} z"/><text class="gwx" x="${x}" y="${y + 5}">×</text>`;
      else shape = `<rect class="task" x="${x - NW / 2}" y="${y - NH / 2}" width="${NW}" height="${NH}" rx="9"/>`;
      const lines = (n.type === "task" ? wrapTxt(t(n.label), 19) : wrapTxt(t(n.label), 21, 2));
      const ty0 = n.type === "task" ? y - ((lines.length - 1) * 13) / 2 + 4 : y + 32;
      g += `<g class="bnode${on}${ok}" data-bp="${p.id}" data-bnode="${n.id}" tabindex="0" role="button" aria-label="${esc(t(n.label))}">${shape}` +
        lines.map((l, j) => `<text class="ntx" x="${x}" y="${ty0 + j * 13}">${esc(l)}</text>`).join("") +
        (n.icon && n.type === "task" ? `<text class="nic" x="${x - NW / 2 + 9}" y="${y - NH / 2 + 15}">${n.icon}</text>` : "") +
        (beNote(p, n.id) ? `<text class="nbe" x="${x + (n.type === "task" ? NW / 2 - 12 : 16)}" y="${y + (n.type === "task" ? NH / 2 - 5 : 18)}">🇧🇪</text>` : "") +
        (done[i] ? `<text class="nok" x="${x + (n.type === "task" ? NW / 2 - 10 : 14)}" y="${y - (n.type === "task" ? NH / 2 - 14 : 12)}">✓</text>` : "") + `</g>`;
    });
    return g + `</svg>`;
  }
  function screenHtml(sc) {
    if (!sc) return "";
    let body = "";
    if (sc.kind === "grid") {
      body = `<div class="table-wrap"><table class="sgrid"><thead><tr>${sc.head.map((c, i) => `<th${(sc.hl || []).includes(i) ? ' class="hl"' : ""}>${esc(t(c))}</th>`).join("")}</tr></thead><tbody>` +
        sc.rows.map((r) => `<tr>${r.map((c, i) => `<td${(sc.hl || []).includes(i) ? ' class="hl"' : ""}>${esc(t(c))}</td>`).join("")}</tr>`).join("") + `</tbody></table></div>`;
    } else if (sc.kind === "term") {
      body = `<pre class="sterm">${sc.lines.map((l) => esc(t(l))).join("\n")}</pre>`;
    } else {
      body = `<div class="sform">${(sc.fields || []).map(([k, v, hl]) => `<div class="sf${hl ? " hl" : ""}"><span>${esc(t(k))}</span><b>${esc(t(v))}</b></div>`).join("")}</div>`;
    }
    const btns = (sc.buttons || []).map((x, i) => `<span class="sbtn${i === 0 ? " pri" : ""}">${esc(t(x))}</span>`).join("");
    return `<figure class="screen"><div class="sbar"><i></i><i></i><i></i><span>${esc(t(sc.app))}</span></div>` +
      (sc.title ? h("div", "stitle", esc(t(sc.title))) : "") + body + (btns ? h("div", "sbtns", btns) : "") +
      `<figcaption>${esc(ui().mock)}</figcaption></figure>`;
  }
  function bpmnStep(b, p, n, i) {
    const done = checks("bp_" + p.id);
    return h("div", "bpstep",
      h("div", "bphead", `<span class="pill">${esc(ui().step)} ${i + 1}/${p.nodes.length}</span> <span class="tag">${esc(t(b.lanes[n.lane]))}</span> <b>${esc(t(n.label))}</b>`) +
      h("div", "case-body",
        (n.how ? h("div", "field wide", h("b", "", esc(ui().how)) + h("ol", "steps-sm", n.how.map((x) => h("li", "", t(x))).join(""))) : "") +
        (n.screen ? h("div", "field wide", h("b", "", esc(ui().screenLbl)) + screenHtml(n.screen)) : "") +
        (n.docs ? h("div", "field intec", h("b", "", esc(ui().docsLbl)) + h("p", "", t(n.docs))) : "") +
        (n.risk ? h("div", "field warn", h("b", "", esc(ui().riskLbl)) + h("p", "", t(n.risk))) : "") +
        (beNote(p, n.id) ? h("div", "field wide be", h("b", "", "🇧🇪 " + esc(ui().beLbl)) + h("ul", "", beNote(p, n.id).map((x) => h("li", "", t(x))).join(""))) : "") +
        (PRINT ? "" : h("div", "field wide", `<label class="chk${done[i] ? " done" : ""}"><input type="checkbox" data-check="bp_${p.id}" data-i="${i}"${done[i] ? " checked" : ""}> <span>${esc(ui().stepDone)}</span></label>`))));
  }
  function bpmnInner(b, p) {
    const sel = bpSel[p.id] || p.nodes[0].id;
    const i = p.nodes.findIndex((n) => n.id === sel);
    const done = checks("bp_" + p.id);
    const n = p.nodes.filter((_, k) => done[k]).length;
    const head = h("h3", "", `${esc(t(p.title))} <span class="pill">${n}/${p.nodes.length}</span>`) +
      h("p", "", t(p.desc)) +
      h("div", "bpmeta", (p.sop ? `<a class="tag" href="#${p.sop}">${esc(ui().protocolLbl)} ${esc(p.sop.toUpperCase().replace("SOP", "SOP-"))}</a> ` : "") +
        (p.kpi ? `<span class="tag">KPI: ${esc(t(p.kpi))}</span> ` : "") + (p.mods || []).map((m) => `<span class="tag">${esc(m)}</span>`).join(" "));
    const beSum = beOn() && p.be && p.be.sum ? h("div", "callout be", h("b", "", "🇧🇪 " + esc(ui().beSum)) + h("ul", "", p.be.sum.map((x) => h("li", "", t(x))).join(""))) : "";
    const beBtn = PRINT || !p.be ? "" : `<button type="button" class="bebtn${beOn() ? " on" : ""}" data-bpbe="1" aria-pressed="${beOn()}">🇧🇪 ${esc(beOn() ? ui().beOff : ui().beOnLbl)}</button>`;
    const svg = beBtn + beSum + `<div class="bpwrap">${bpmnSvg(b, p, PRINT ? null : sel)}</div>` +
      `<p class="note">${esc(ui().bpHint)}</p>`;
    if (PRINT) return head + svg + p.nodes.map((x, k) => bpmnStep(b, p, x, k)).join("");
    const nav = h("div", "tools",
      `<button type="button" data-bpnav="${p.id}" data-d="-1"${i <= 0 ? " disabled" : ""}>◀ ${esc(ui().prev)}</button> ` +
      `<button type="button" data-bpnav="${p.id}" data-d="1"${i >= p.nodes.length - 1 ? " disabled" : ""}>${esc(ui().next)} ▶</button>`);
    return head + svg + nav + bpmnStep(b, p, p.nodes[i], i);
  }
  function bpmnSelect(pid, nid) {
    const b = findBlock("bpmn", (x) => x.items.some((p) => p.id === pid));
    const p = b && b.items.find((x) => x.id === pid);
    if (!p) return;
    bpSel[pid] = nid;
    const el = document.getElementById("bp-" + pid);
    if (el) keepFocus(() => { el.innerHTML = bpmnInner(b, p); });
  }
  document.addEventListener("keydown", (e) => {
    const g = e.target.closest && e.target.closest("[data-bnode]");
    if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); bpmnSelect(g.dataset.bp, g.dataset.bnode); }
  });
  /* Keep keyboard focus on the same control after part of the page is re-rendered. */
  const focusKey = (el) => {
    if (!el || el === document.body || !el.attributes) return null;
    const attrs = [...el.attributes].filter((a) => a.name.startsWith("data-") || a.name === "id");
    return attrs.length ? el.tagName.toLowerCase() + attrs.map((a) => `[${a.name}="${CSS.escape(a.value)}"]`).join("") : null;
  };
  const keepFocus = (fn) => {
    const key = focusKey(document.activeElement);
    fn();
    const el = key && document.querySelector(key);
    if (el) el.focus({ preventScroll: true });
  };
  const rerender = () => keepFocus(() => {
    const y = scrollY;
    const open = [...document.querySelectorAll("details")].map((d) => d.open);
    render();
    document.querySelectorAll("details").forEach((d, i) => { if (open[i]) d.open = true; });
    scrollTo(0, y);
  });

  /* ---------- page ---------- */
  function render() {
    const u = ui();
    document.documentElement.lang = lang;
    document.title = `${u.title} — ${lang === "fr" ? "projet" : "project"}`;

    document.getElementById("app").innerHTML =
      `<header class="hero"><div class="wrap">` +
        `<div class="bar"><span class="brand">TE × INTEC</span><span class="actions">` +
          `<button type="button" id="print">${esc(u.print)}</button>` +
          `<button type="button" id="lang" aria-label="${esc(u.langLabel)}">${esc(u.lang)}</button></span></div>` +
        h("h1", "", esc(u.title)) + h("p", "lead", esc(u.subtitle)) +
        h("p", "disclaimer", esc(u.disclaimer)) +
      `</div></header>` +
      `<div class="wrap layout"><nav class="toc" aria-label="${esc(u.menu)}"><b>${esc(u.menu)}</b><ol>` +
        C.sections.map((s) => `<li><a href="#${s.id}"><span aria-hidden="true">${s.icon}</span> ${esc(t(s.title))}</a></li>`).join("") +
      `</ol></nav><main>` +
        C.sections.map((s, i) =>
          `<section id="${s.id}"><h2><span class="num">${String(i + 1).padStart(2, "0")}</span> ${esc(t(s.title))}</h2>` +
          s.blocks.map((b) => (R[b.type] ? R[b.type](b) : "")).join("") + `</section>`).join("") +
      `</main></div>` +
      `<footer><div class="wrap">${esc(C.meta.author)} · ${esc(u.updated)}: ${esc(C.meta.updated)} · ` +
        `<a href="${esc(C.meta.repo)}" target="_blank" rel="noopener noreferrer">GitHub</a> · <a href="#top">${esc(u.top)} ↑</a>` +
        h("p", "disclaimer", esc(u.disclaimer)) + `</div></footer>`;

    filterProblems();
    if (PRINT) {
      const keep = PRINT.split(",");
      document.querySelectorAll("main section").forEach((x) => { if (!keep.includes(x.id)) x.remove(); });
      document.querySelectorAll(".toc, .tools, .bar .actions").forEach((x) => x.remove());
      document.querySelectorAll("details").forEach((d) => (d.open = true));
      document.body.classList.add("printmode");
      return;
    }
    openHash();
    spy();
  }

  /* highlight current section in the menu */
  let observer;
  function spy() {
    if (!("IntersectionObserver" in window)) return;
    if (observer) observer.disconnect();
    const links = document.querySelectorAll(".toc a");
    observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main section").forEach((s) => observer.observe(s));
  }

  /* ---------- events (delegated, survive re-render) ---------- */
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-bnode]");
    if (g) { bpmnSelect(g.dataset.bp, g.dataset.bnode); return; }
    const el = e.target.closest("button");
    if (!el) return;
    if (el.id === "lang") {
      lang = lang === "nl" ? "fr" : "nl";
      state.lang = lang; save();
      const url = new URL(location.href); url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
      const y = scrollY; render(); scrollTo(0, y);
    } else if (el.id === "print") {
      document.querySelectorAll("details").forEach((d) => (d.open = true));
      print();
    } else if (el.dataset.skill) {
      state.skills = state.skills || {};
      const grp = (state.skills[el.dataset.skill] = state.skills[el.dataset.skill] || {});
      grp[el.dataset.id] = Number(el.dataset.lvl);
      save(); const y = scrollY; render(); scrollTo(0, y);
    } else if (el.dataset.reset) {
      if (state.skills) delete state.skills[el.dataset.reset];
      save(); const y = scrollY; render(); scrollTo(0, y);
    } else if (el.hasAttribute("data-export")) {
      const blob = new Blob([JSON.stringify({ exported: new Date().toISOString(), ...state }, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `te-intec-voortgang-${new Date().toISOString().slice(0, 10)}.json`;
      a.click(); URL.revokeObjectURL(a.href);
    } else if (el.dataset.sim) {
      const sc = findBlock("sim", () => true).items.find((x) => x.id === el.dataset.sim);
      const st = simState(sc.id);
      const node = sc.nodes[st.node];
      const o = node && node.options && node.options[Number(el.dataset.opt)];
      if (!o) return;
      state.sim[sc.id] = { node: o.next, score: st.score + o.pts, log: st.log.concat([{ fb: o.fb, pts: o.pts }]) };
      save(); rerender();
    } else if (el.dataset.simreset) {
      if (state.sim) delete state.sim[el.dataset.simreset];
      save(); rerender();
    } else if (el.dataset.quiz) {
      state.quiz = state.quiz || {};
      const grp = (state.quiz[el.dataset.quiz] = state.quiz[el.dataset.quiz] || {});
      grp[el.dataset.q] = Number(el.dataset.a);
      save(); rerender();
    } else if (el.dataset.pq) {
      state.quiz = state.quiz || {};
      (state.quiz[el.dataset.pq] = state.quiz[el.dataset.pq] || {})[el.dataset.pid] = Number(el.dataset.a);
      save(); rerender();
    } else if (el.dataset.bpbe) {
      state.bpBE = !state.bpBE; save();
      const card = el.closest(".bp"), top = card ? card.getBoundingClientRect().top : 0;
      document.querySelectorAll(".bp").forEach((c) => { const b = findBlock("bpmn", (x) => x.items.some((q) => "bp-" + q.id === c.id)); const p = b && b.items.find((q) => "bp-" + q.id === c.id); if (p) c.innerHTML = bpmnInner(b, p); });
      if (card) scrollBy(0, card.getBoundingClientRect().top - top);
      const nb = card && card.querySelector("[data-bpbe]"); if (nb) nb.focus();
    } else if (el.dataset.bpnav) {
      const b = findBlock("bpmn", (x) => x.items.some((p) => p.id === el.dataset.bpnav));
      const p = b.items.find((x) => x.id === el.dataset.bpnav);
      const i = p.nodes.findIndex((n) => n.id === (bpSel[p.id] || p.nodes[0].id)) + Number(el.dataset.d);
      if (p.nodes[i]) bpmnSelect(p.id, p.nodes[i].id);
    } else if (el.dataset.pmod) {
      probMod = el.dataset.pmod;
      document.querySelectorAll("[data-pmod]").forEach((x) => x.classList.toggle("right", x.dataset.pmod === probMod));
      filterProblems();
    } else if (el.dataset.quizreset) {
      if (state.quiz) delete state.quiz[el.dataset.quizreset];
      save(); rerender();
    } else if (el.dataset.copy != null) {
      navigator.clipboard && navigator.clipboard.writeText(el.dataset.copy).then(() => {
        const old = el.textContent; el.textContent = "✓"; setTimeout(() => (el.textContent = old), 1200);
      });
    }
  });

  document.addEventListener("change", (e) => {
    const cb = e.target;
    if (cb.dataset && cb.dataset.plan) {
      state.plan = state.plan || {};
      const grp = (state.plan[cb.dataset.plan] = state.plan[cb.dataset.plan] || {});
      if (cb.checked) grp[cb.dataset.week] = true; else delete grp[cb.dataset.week];
      save(); const y = scrollY; render(); scrollTo(0, y);
    } else if (cb.dataset && cb.dataset.check) {
      state.check = state.check || {};
      const grp = (state.check[cb.dataset.check] = state.check[cb.dataset.check] || {});
      if (cb.checked) grp[cb.dataset.i] = true; else delete grp[cb.dataset.i];
      save(); rerender();
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.dataset && e.target.dataset.calc) {
      const key = e.target.dataset.calc;
      state.calc = state.calc || {};
      (state.calc[key] = state.calc[key] || {})[e.target.dataset.id] = e.target.value;
      save();
      const b = findBlock("calc", (x) => x.key === key);
      const out = document.querySelector(`[data-calcout="${key}"]`);
      if (b && out) out.innerHTML = calcOut(b);
      const tb = findBlock("tracker", (x) => x.key === key);
      const tout = document.querySelector(`[data-trackout="${key}"]`);
      if (tb && tout) tout.innerHTML = trackOut(tb);
      return;
    }
    if (e.target.classList.contains("psearch")) { probQ = e.target.value; filterProblems(); return; }
    if (!e.target.classList.contains("gsearch")) return;
    const q = e.target.value.trim().toLowerCase();
    const rows = document.querySelectorAll(".gloss tbody tr");
    let shown = 0;
    rows.forEach((r) => { const ok = !q || r.dataset.q.includes(q); r.hidden = !ok; if (ok) shown++; });
    const nr = document.querySelector(".noresults"); if (nr) nr.hidden = shown > 0;
  });

  render();
})();

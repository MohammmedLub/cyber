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

    glossary: (b) =>
      `<input type="search" class="gsearch" placeholder="${esc(ui().search)}" aria-label="${esc(ui().search)}">` +
      `<div class="table-wrap"><table class="gloss"><thead><tr><th>NL</th><th>FR</th><th>EN</th><th>${lang === "fr" ? "Définition" : "Uitleg"}</th></tr></thead><tbody>` +
      b.items.map((g) => `<tr data-q="${esc((g.nl + " " + g.fr + " " + g.en + " " + g.def.nl + " " + g.def.fr).toLowerCase())}"><th>${esc(g.nl)}</th><td>${esc(g.fr)}</td><td><i>${esc(g.en)}</i></td><td>${esc(t(g.def))}</td></tr>`).join("") +
      `</tbody></table><p class="noresults" hidden>${esc(ui().noResults)}</p></div>`,
  };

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

    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) el.scrollIntoView();
    }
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
    }
  });

  document.addEventListener("input", (e) => {
    if (!e.target.classList.contains("gsearch")) return;
    const q = e.target.value.trim().toLowerCase();
    const rows = document.querySelectorAll(".gloss tbody tr");
    let shown = 0;
    rows.forEach((r) => { const ok = !q || r.dataset.q.includes(q); r.hidden = !ok; if (ok) shown++; });
    const nr = document.querySelector(".noresults"); if (nr) nr.hidden = shown > 0;
  });

  render();
})();

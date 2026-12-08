// Neuralworks – App-Logik
(function () {
  "use strict";
  const KEY = "neuralworks-v1";
  const BOX_DAYS = [1, 3, 7, 21, 60];
  const app = document.getElementById("app");
  const tabbar = document.getElementById("tabbar");

  // ---------- Speicher ----------
  const fresh = () => ({ v: 1, done: {}, pos: {}, solved: {}, code: {}, cards: {}, mins: {}, goal: 90, play: "", playIn: "" });
  let S = fresh();
  try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(fresh(), JSON.parse(raw)); } catch (e) { /* privater Modus o. ä. */ }
  // Neue Schritte in bestehenden Lektionen verschieben die Nummern der folgenden Schritte.
  // Damit Fortschritt, gelöste Übungen und Wiederholungskarten passen, werden die Nummern einmalig angepasst.
  // Format: Migrationsname -> { Lektions-ID: [Nummern der neuen Schritte, in der neuen Zählung] }
  const MIGRATIONS = {
    find1: { "s0-l2": [6], "s0-l3": [5], "s0-l4": [7], "s0-l5": [7], "s0-l6": [7], "s0-l7": [7], "s0-l8": [7] }
  };
  (function migrate() {
    S.mig = S.mig || [];
    Object.entries(MIGRATIONS).forEach(([name, ins]) => {
      if (S.mig.includes(name)) return;
      const shift = (lid, i) => { let n = i; (ins[lid] || []).slice().sort((a, b) => a - b).forEach((k) => { if (n >= k) n++; }); return n; };
      ["solved", "code", "cards"].forEach((f) => {
        const out = {};
        Object.entries(S[f] || {}).forEach(([k, v]) => { const [lid, i] = k.split(":"); out[ins[lid] && i != null ? `${lid}:${shift(lid, Number(i))}` : k] = v; });
        S[f] = out;
      });
      Object.keys(S.pos || {}).forEach((lid) => { if (ins[lid]) S.pos[lid] = shift(lid, S.pos[lid]); });
      S.mig.push(name);
    });
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Speichern nicht möglich (Speicher voll oder privater Modus)."); } }

  // ---------- Hilfen ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, "0");
  const dkey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => dkey(new Date());
  const addDays = (k, n) => { const [y, m, d] = k.split("-").map(Number); return dkey(new Date(y, m - 1, d + n)); };
  function weekKeys() {
    const d = new Date(); const wd = (d.getDay() + 6) % 7; // Montag = 0
    const mon = new Date(d.getFullYear(), d.getMonth(), d.getDate() - wd);
    return Array.from({ length: 7 }, (_, i) => dkey(new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i)));
  }
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let toastT = 0;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 3200); }

  const IC = {
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    check: '<path d="M5 12.5 10 17.5 19 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    back: '<path d="M14.5 5 7.5 12l7 7"/>',
    chev: '<path d="M9.5 5l7 7-7 7"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="2"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    down: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
    up: '<path d="M12 16V5M7 9.5l5-5 5 5M5 20h14"/>',
    trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
    up2: '<path d="M6 14.5 12 8.5l6 6"/>',
    down2: '<path d="M6 9.5l6 6 6-6"/>',
    book: '<path d="M4.5 5.5A2 2 0 0 1 6.5 3.5H19v15H6.5a2 2 0 0 0-2 2z"/><path d="M4.5 20.5V5.5M8.5 7.5h6"/>',
    cards: '<rect x="3.5" y="6.5" width="13" height="13" rx="2"/><path d="M8 3.5h10.5a2 2 0 0 1 2 2V16"/>'
  };
  const icon = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

  // ---------- Inhalte ----------
  const stufen = NW.STUFEN;
  const lessonsOf = (sid) => NW.LEKTIONEN[sid] || [];
  const allLessons = () => stufen.flatMap((s) => lessonsOf(s.id).map((l, i) => ({ s, l, i })));
  const findLesson = (lid) => allLessons().find((x) => x.l.id === lid);
  // Wiederholungs-Lektionen (wdh: true) bekommen keine eigene Nummer, damit Lektion 6 auch Lektion 6 bleibt
  const lessonNo = (sid, lid) => lessonsOf(sid).filter((l) => !l.wdh).findIndex((l) => l.id === lid) + 1;
  const lessonCount = (sid) => lessonsOf(sid).filter((l) => !l.wdh).length;
  // Nächste Lektion: in der ersten Stufe, die noch offene Lektionen hat.
  // Dort zuerst eine begonnene Lektion, sonst die erste offene.
  // Mit "after" (Lektions-ID): die nächste offene Lektion nach dieser, in Reihenfolge.
  function nextLesson(after) {
    const list = allLessons();
    if (after) {
      const i = list.findIndex((x) => x.l.id === after);
      const nx = list.slice(i + 1).find((x) => !S.done[x.l.id]);
      if (nx) return nx;
    }
    const first = list.find((x) => !S.done[x.l.id]);
    if (!first) return null;
    return list.find((x) => x.s.id === first.s.id && S.pos[x.l.id] != null && !S.done[x.l.id]) || first;
  }
  // Übungen = alles, was man selbst lösen kann (nicht Text und nicht Quiz)
  const EX_TYPES = ["code", "pick", "gap", "order", "find"];
  const exKey = (lid, i) => `${lid}:${i}`;
  // Was in die Wiederholung kommt: Quizfragen und die leichten Übungen (Code-Übungen nicht)
  const CARD_TYPES = ["quiz", "pick", "gap", "order"];
  function addCards(L, t) {
    L.schritte.forEach((st, i) => { if (CARD_TYPES.includes(st.t)) { const id = exKey(L.id, i); if (!S.cards[id]) S.cards[id] = { box: 0, due: addDays(t, BOX_DAYS[0]) }; } });
  }
  const countEx = () => allLessons().reduce((n, x) => n + x.l.schritte.filter((st) => EX_TYPES.includes(st.t)).length, 0);

  // ---------- Lernzeit messen ----------
  let lastAct = Date.now();
  ["pointerdown", "keydown", "input", "scroll"].forEach((ev) => document.addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true }));
  setInterval(() => {
    if (document.visibilityState !== "visible") return;
    if (!(view.name === "lesson" || view.name === "play" || view.name === "review")) return;
    if (Date.now() - lastAct > 120000) return;
    const k = today(); S.mins[k] = Math.round(((S.mins[k] || 0) + 0.5) * 10) / 10; save();
  }, 30000);

  // ---------- Navigation ----------
  let view = { name: "home" };
  function go(name, extra) {
    view = Object.assign({ name }, extra || {});
    const inner = name === "lesson" || name === "reviewRun";
    document.body.classList.toggle("in-lesson", inner);
    tabbar.hidden = inner;
    $$("button", tabbar).forEach((b) => { const on = b.dataset.tab === name; b.classList.toggle("active", on); if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
    render();
    window.scrollTo(0, 0);
    const h = $("h1, h2", app); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }
  tabbar.addEventListener("click", (e) => { const b = e.target.closest("button[data-tab]"); if (b) go(b.dataset.tab); });

  function render() {
    const r = { home: rHome, path: rPath, play: rPlay, review: rReview, reviewRun: rReviewRun, more: rMore, lesson: rLesson }[view.name];
    r();
  }

  // ---------- Start ----------
  function dueCards() { const t = today(); return Object.entries(S.cards).filter(([, c]) => c.due <= t).map(([id]) => id); }
  function weekMins() { return weekKeys().reduce((n, k) => n + (S.mins[k] || 0), 0); }

  function rHome() {
    const nx = nextLesson();
    const wk = weekKeys(); const tk = today();
    const mins = Math.round(weekMins());
    const pct = Math.min(100, Math.round((mins / S.goal) * 100));
    const maxDay = Math.max(30, ...wk.map((k) => S.mins[k] || 0));
    const due = dueCards().length;
    const doneN = Object.keys(S.done).length;
    const solvedN = Object.keys(S.solved).length;
    const started = nx && S.pos[nx.l.id] != null;
    app.innerHTML = `
      <header class="top"><div class="brand"><span class="mark" aria-hidden="true">nw</span><h1>Neuralworks</h1></div><span class="chip lvl">Stufe ${nx ? nx.s.nr : 8}</span></header>
      ${nx ? `<section class="hero">
        <p class="eyebrow">${started ? "Weitermachen" : "Nächste Lektion"} · Stufe ${nx.s.nr}</p>
        <h2>${esc(nx.l.titel)}</h2>
        <p>${icon("clock", "inl")} ca. ${nx.l.min} Minuten · ${nx.l.wdh ? "Wiederholung, ohne neuen Stoff" : `Lektion ${lessonNo(nx.s.id, nx.l.id)} von ${lessonCount(nx.s.id)}`}</p>
        <button class="btn inv" data-open="${nx.l.id}">${icon("play")} ${started ? "Fortsetzen" : "Starten"}</button>
      </section>` : `<section class="hero"><h2>Alles geschafft</h2><p>Neue Lektionen folgen. Nutze bis dahin die Spielwiese oder wiederhole.</p></section>`}
      ${due ? `<button class="card row" data-go="review">${icon("cards", "tint")}<span class="grow"><b>${due} Karte${due === 1 ? "" : "n"} zum Wiederholen</b><span class="block muted small">Dauert ca. ${Math.max(1, Math.round(due * 0.5))} Minuten</span></span>${icon("chev", "chev")}</button>` : ""}
      <h2 class="sec">Diese Woche</h2>
      <div class="card">
        <div class="wk-head"><span><b class="big">${mins}</b> von ${S.goal} Minuten</span><span class="muted small">${pct} %</span></div>
        <div class="bar" role="progressbar" aria-label="Wochenziel" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
        <div class="days" aria-hidden="true">${wk.map((k, i) => { const m = S.mins[k] || 0; return `<div class="day${k === tk ? " today" : ""}"><span class="col"><i style="height:${Math.round((m / maxDay) * 100)}%"></i></span><small>${"MDMDFSS"[i]}</small></div>`; }).join("")}</div>
        <p class="muted small">Gezählt wird aktive Zeit in Lektionen, Spielwiese und Wiederholung. Ziel änderst du unter Mehr.</p>
      </div>
      <div class="grid2">
        <div class="card stat"><span class="big">${doneN}</span><span class="muted small">Lektionen fertig</span></div>
        <div class="card stat"><span class="big">${solvedN}<small class="muted">/${countEx()}</small></span><span class="muted small">Übungen gelöst</span></div>
      </div>`;
    bindCommon();
  }

  // ---------- Lernpfad ----------
  function rPath() {
    app.innerHTML = `<header class="top"><h1>Lernpfad</h1></header>
      <p class="muted">Neu bei Python? Fang mit Stufe 0 an, dort brauchst du kein Vorwissen. Danach führen 8 Stufen zum KI-Spezialisten.</p>
      ${stufen.map((s) => {
        const ls = lessonsOf(s.id);
        const done = ls.filter((l) => S.done[l.id]).length;
        return `<section class="stufe${ls.length ? "" : " dim"}">
          <div class="stufe-h"><span class="num" aria-hidden="true">${s.nr}</span><div class="grow"><h2>${esc(s.titel)}</h2><p class="muted small">${esc(s.kurz)} · ${esc(s.zeit)}</p></div>
          ${ls.length ? `<span class="chip">${done}/${ls.length}</span>` : `<span class="chip">${icon("lock")} folgt</span>`}</div>
          <p class="small">${esc(s.ziel)} <span class="muted">Projekt: ${esc(s.projekt)}.</span></p>
          ${s.hinweis ? `<p class="note small">${esc(s.hinweis)}</p>` : ""}
          ${ls.length ? `<ul class="lessons">${ls.map((l, i) => {
            const st = S.done[l.id] ? "done" : S.pos[l.id] != null ? "run" : "";
            return `<li><button class="lrow" data-open="${l.id}"><span class="dot ${st}" aria-hidden="true">${st === "done" ? icon("check") : l.wdh ? icon("cards") : lessonNo(s.id, l.id)}</span><span class="grow"><b>${esc(l.titel)}</b><span class="block muted small">${l.wdh ? "Wiederholung · " : ""}${l.schritte.length} Schritte · ca. ${l.min} min${st === "run" ? " · begonnen" : ""}${st === "done" ? " · fertig" : ""}</span></span>${icon("chev", "chev")}</button></li>`;
          }).join("")}</ul>` : ""}
        </section>`;
      }).join("")}`;
    bindCommon();
  }

  function bindCommon() {
    $$("[data-open]", app).forEach((b) => b.addEventListener("click", () => openLesson(b.dataset.open)));
    $$("[data-go]", app).forEach((b) => b.addEventListener("click", () => go(b.dataset.go)));
  }

  // ---------- Lektion ----------
  function openLesson(lid) {
    const x = findLesson(lid); if (!x) return;
    let step = S.pos[lid] != null ? S.pos[lid] : 0;
    if (S.done[lid] && S.pos[lid] == null) step = 0;
    if (step >= x.l.schritte.length) step = 0;
    S.pos[lid] = step; save();
    go("lesson", { lid, step, ui: {} });
  }

  function rLesson() {
    const x = findLesson(view.lid); const L = x.l; const st = L.schritte[view.step];
    const n = L.schritte.length; const pct = Math.round(((view.step + 1) / n) * 100);
    const ui = view.ui[view.step] || (view.ui[view.step] = {});
    app.innerHTML = `
      <header class="lhead">
        <button class="iconbtn" data-act="close" aria-label="Lektion verlassen">${icon("back")}</button>
        <div class="grow"><p class="eyebrow dark">${esc(L.titel)} · Schritt ${view.step + 1} von ${n}</p>
        <div class="bar" role="progressbar" aria-label="Fortschritt in der Lektion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div></div>
      </header>
      <article class="step" id="step"></article>
      <nav class="lnav">
        <button class="btn ghost" data-act="prev" ${view.step === 0 ? "disabled" : ""}>Zurück</button>
        <button class="btn" data-act="next">${view.step === n - 1 ? "Abschließen" : "Weiter"}</button>
      </nav>`;
    const box = $("#step");
    if (st.t === "text") box.innerHTML = `<h2>${esc(st.h)}</h2><div class="prose">${st.html}</div>`;
    if (st.t === "pick") renderPick(box, st, ui);
    if (st.t === "gap") renderGap(box, st, ui);
    if (st.t === "order") renderOrder(box, st, ui);
    if (st.t === "find") renderFind(box, st, ui);
    if (st.t === "code") renderCode(box, st, exKey(L.id, view.step), ui);
    if (st.t === "quiz") renderQuiz(box, st, ui, () => updateNext());
    bindGlossary(box);
    $('[data-act="close"]').addEventListener("click", () => { PY.stop(); go("path"); });
    $('[data-act="prev"]').addEventListener("click", () => moveStep(-1));
    $('[data-act="next"]').addEventListener("click", () => moveStep(1));
    updateNext();
  }

  function stepReady() {
    const L = findLesson(view.lid).l; const st = L.schritte[view.step]; const ui = view.ui[view.step] || {};
    if (st.t === "code") return !!(S.solved[exKey(L.id, view.step)] || ui.solShown);
    if (st.t === "quiz") return !!ui.checked;
    if (st.t === "pick") return ui.correct != null;
    if (st.t === "gap" || st.t === "order" || st.t === "find") return !!(ui.correct || ui.solShown);
    return true;
  }
  function updateNext() {
    if (view.name === "reviewRun") { if (view.onUpdate) view.onUpdate(); return; }
    const b = $('[data-act="next"]'); if (!b) return;
    const ok = stepReady();
    b.disabled = !ok;
    const st = findLesson(view.lid).l.schritte[view.step];
    const hint = $("#nexthint");
    if (hint) hint.remove();
    if (!ok) {
      const p = document.createElement("p"); p.id = "nexthint"; p.className = "muted small center";
      p.textContent = { code: "Weiter geht es, wenn die Prüfung bestanden ist oder du dir die Lösung angesehen hast.",
        quiz: "Wähle deine Antworten und tippe auf Antworten prüfen.",
        pick: "Tippe die richtige Antwort an. Falsch ist nicht schlimm, du darfst nochmal.",
        gap: "Fülle die Lücke und tippe auf Prüfen. Wenn du hängst: Tipp oder Lösung.",
        order: "Bring die Zeilen in die richtige Reihenfolge und tippe auf Prüfen.",
        find: "Tippe die Zeile an, in der der Fehler steckt. Falsch ist nicht schlimm, du darfst nochmal." }[st.t] || "";
      $(".lnav").after(p);
    }
  }
  function moveStep(d) {
    if (d > 0 && !stepReady()) return;
    PY.stop();
    const L = findLesson(view.lid).l; const ns = view.step + d;
    if (ns >= L.schritte.length) { finishLesson(L); return; }
    if (ns < 0) return;
    view.step = ns; S.pos[L.id] = ns; save();
    render(); window.scrollTo(0, 0);
    const h = $("#step h2"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  function finishLesson(L) {
    const t = today();
    S.done[L.id] = { at: t };
    delete S.pos[L.id];
    addCards(L, t);
    save();
    const x = findLesson(L.id); const nx = nextLesson(L.id);
    const ex = L.schritte.map((st, i) => (EX_TYPES.includes(st.t) ? exKey(L.id, i) : null)).filter(Boolean);
    const hasQuiz = L.schritte.some((st) => CARD_TYPES.includes(st.t));
    const solved = ex.filter((k) => S.solved[k]).length;
    view = { name: "lessonDone" };
    document.body.classList.add("in-lesson"); tabbar.hidden = true;
    app.innerHTML = `<section class="done-screen">
      <div class="badge" aria-hidden="true">${icon("check")}</div>
      <h2>Lektion geschafft</h2>
      <p class="muted">${esc(L.titel)} · Stufe ${x.s.nr}</p>
      ${ex.length || hasQuiz ? `<div class="card stack">
      ${ex.length ? `<p><b>${solved} von ${ex.length}</b> Übungen selbst gelöst.</p><p class="small muted">Selbst gelöst heißt: ohne die Lösung anzusehen. Beim Antippen zählt der erste Versuch.</p>` : ""}
      ${hasQuiz ? `<p class="small muted">Die Fragen und kleinen Übungen dieser Lektion kommen ab morgen in die Wiederholung, damit du sie dir dauerhaft merkst.</p>` : ""}</div>` : ""}
      ${NW.SPICK && NW.SPICK[L.id] ? `<section class="card spick" aria-labelledby="spickh"><h3 id="spickh">${icon("book", "inl tint")} Dein Spickzettel</h3>${spickHtml(L.id, false)}<p class="small muted">Findest du jederzeit wieder unter Mehr → Spickzettel.</p></section>` : ""}
      ${nx ? `<button class="btn" data-open="${nx.l.id}">Nächste Lektion: ${esc(nx.l.titel)}</button>` : ""}
      <button class="btn ghost" data-go="home">Zur Startseite</button></section>`;
    $$("[data-open]", app).forEach((b) => b.addEventListener("click", () => openLesson(b.dataset.open)));
    $$("[data-go]", app).forEach((b) => b.addEventListener("click", () => go(b.dataset.go)));
    $("h2", app).setAttribute("tabindex", "-1"); $("h2", app).focus();
  }

  // ---------- Quiz ----------
  function renderQuiz(box, st, ui, onChecked) {
    if (!ui.order) ui.order = shuffle(st.opts.map((_, i) => i));
    if (!ui.sel) ui.sel = [];
    box.innerHTML = `<h2>Prüfe dein Wissen</h2><p class="q">${esc(st.q)}</p>
      <p class="muted small">Eine oder mehrere Antworten können richtig sein.</p>
      <div class="opts" role="group" aria-label="Antworten">${ui.order.map((oi) => {
        const o = st.opts[oi]; const on = ui.sel.includes(oi);
        let cls = "", mark = "";
        if (ui.checked) {
          const right = o[1] === on;
          cls = right ? " ok" : " bad";
          mark = `<span class="verdict">${right ? icon("check", "inl") : icon("x", "inl")} Aussage ist ${o[1] ? "richtig" : "falsch"}${right ? ", gut erkannt" : on ? ", du hast sie aber gewählt" : ", du hast sie nicht gewählt"}</span><span class="why">${esc(o[2])}</span>`;
        }
        return `<label class="opt${cls}"><input type="checkbox" value="${oi}" ${on ? "checked" : ""} ${ui.checked ? "disabled" : ""}><span class="grow"><span class="otext">${esc(o[0])}</span>${mark}</span></label>`;
      }).join("")}</div>
      ${ui.checked ? `<div class="fb ${ui.allRight ? "good" : "bad"}" role="status">${ui.allRight ? icon("check") + " Alles richtig." : icon("x") + ` ${ui.wrong} von 5 Aussagen falsch eingeschätzt. Lies die Erklärungen.`}</div>` : `<button class="btn" data-act="qcheck" ${ui.sel.length ? "" : "disabled"}>Antworten prüfen</button>`}`;
    $$(".opt input", box).forEach((inp) => inp.addEventListener("change", () => {
      const v = Number(inp.value);
      ui.sel = inp.checked ? ui.sel.concat(v) : ui.sel.filter((x) => x !== v);
      const b = $('[data-act="qcheck"]', box); if (b) b.disabled = !ui.sel.length;
    }));
    const cb = $('[data-act="qcheck"]', box);
    if (cb) cb.addEventListener("click", () => {
      ui.checked = true;
      ui.wrong = st.opts.filter((o, i) => o[1] !== ui.sel.includes(i)).length;
      ui.allRight = ui.wrong === 0;
      renderQuiz(box, st, ui, onChecked);
      onChecked(ui.allRight);
      const fb = $(".fb", box); if (fb) fb.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  }

  // ---------- Leichte Übungsarten (Stufe 0): antippen, Lücke füllen, Reihenfolge ----------
  // Gemeinsame Hilfe: Tipps in Stufen und Lösung zum Aufklappen
  function helpBlock(box, st, ui, solHtml, onSol) {
    const hints = st.hints || [];
    const wrap = $(".help", box); if (!wrap) return;
    bindGlossary(box);
    const draw = () => {
      wrap.innerHTML = `<div class="helprow">
          ${hints.length ? `<button class="link" data-act="hint" ${(ui.hints || 0) >= hints.length ? "disabled" : ""}>${icon("bulb", "inl")} Tipp ${Math.min((ui.hints || 0) + 1, hints.length)}/${hints.length}</button>` : ""}
          ${solHtml && !ui.correct ? `<button class="link" data-act="sol">${icon("eye", "inl")} Lösung zeigen</button>` : ""}
        </div>
        <div>${hints.slice(0, ui.hints || 0).map((h, i) => `<p class="hint"><b>Tipp ${i + 1}:</b> ${esc(h)}</p>`).join("")}</div>
        ${ui.solShown && solHtml ? `<div class="solution"><h3>Lösung</h3>${solHtml}</div>` : ""}`;
      const hb = $('[data-act="hint"]', wrap);
      if (hb) hb.addEventListener("click", () => { ui.hints = Math.min((ui.hints || 0) + 1, hints.length); draw(); });
      const sb = $('[data-act="sol"]', wrap);
      if (sb) sb.addEventListener("click", () => { ui.solShown = true; draw(); onSol && onSol(); updateNext(); });
    };
    draw();
  }
  const normQ = (s) => String(s).replace(/[„“”″]/g, '"').replace(/[‚‘’′]/g, "'").replace(/\s+/g, " ").trim();
  const reduce = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

  // Leichte Übung als "selbst gelöst" merken (zählt auf der Abschlussseite und der Startseite)
  function markSolved() { if (view.name !== "lesson") return; const k = exKey(view.lid, view.step); if (!S.solved[k]) { S.solved[k] = today(); save(); } }

  // "Was kommt raus?" – eine Antwort antippen. Falsche Antwort: Erklärung, nochmal versuchen.
  function renderPick(box, st, ui) {
    if (!ui.order) ui.order = st.fix ? st.opts.map((_, i) => i) : shuffle(st.opts.map((_, i) => i));
    if (!ui.tried) ui.tried = [];
    box.innerHTML = `<h2>${esc(st.h)}</h2><div class="prose">${st.html}</div>
      <div class="opts" role="group" aria-label="Antworten">${ui.order.map((oi) => {
        const o = st.opts[oi]; const tried = ui.tried.includes(oi); const right = ui.correct === oi;
        return `<button class="opt pick${tried ? " bad" : ""}${right ? " ok" : ""}" data-oi="${oi}" ${tried || ui.correct != null ? "disabled" : ""}>
          <span class="grow"><span class="otext${st.mono ? " mono" : ""}">${esc(o[0])}</span>
          ${tried ? `<span class="verdict">${icon("x", "inl")} Nicht ganz</span><span class="why">${esc(o[2] || "")}</span>` : ""}
          ${right ? `<span class="verdict">${icon("check", "inl")} Richtig</span><span class="why">${esc(o[2] || "")}</span>` : ""}</span></button>`;
      }).join("")}</div>
      <div class="pfb" aria-live="polite">${ui.correct != null ? `<div class="fb good">${icon("check")} ${ui.tried.length ? "Geschafft." : "Richtig, gleich beim ersten Mal!"}</div>` : ui.tried.length ? `<p class="muted small">Lies die Erklärung und tippe eine andere Antwort an.</p>` : ""}</div>
      <div class="help"></div>`;
    $$(".opt.pick", box).forEach((b) => b.addEventListener("click", () => {
      const oi = Number(b.dataset.oi);
      if (st.opts[oi][1]) { ui.correct = oi; if (!ui.tried.length) markSolved(); } else ui.tried.push(oi);
      renderPick(box, st, ui); updateNext();
      const t = $(`[data-oi="${oi}"]`, box); if (t) { t.scrollIntoView({ block: "nearest", behavior: reduce() }); }
      const fb = $(".pfb", box); if (fb) fb.setAttribute("tabindex", "-1");
    }));
    helpBlock(box, st, ui, null);
  }

  // Lücke füllen: Code mit ___-Feldern, jedes Feld ein Wort oder Zeichen
  function renderGap(box, st, ui) {
    if (!ui.vals) ui.vals = st.answers.map(() => "");
    const parts = st.code.split("___");
    let html = esc(parts[0]);
    for (let i = 1; i < parts.length; i++) {
      const a = st.answers[i - 1]; const w = Math.max(2, ...a.map((x) => x.length)) + 1;
      const state = ui.checked ? (ui.ok && ui.ok[i - 1] ? " ok" : " bad") : "";
      html += `<input class="gapin${state}" data-gi="${i - 1}" value="${esc(ui.vals[i - 1])}" style="width:${w + 1}ch" aria-label="Lücke ${i} von ${parts.length - 1}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" ${ui.correct ? "readonly" : ""}>` + esc(parts[i]);
    }
    const solHtml = `<pre><code>${esc(st.code.split("___").reduce((s, p, i) => s + (i ? st.answers[i - 1][0] : "") + p, ""))}</code></pre>${st.explain ? `<p>${esc(st.explain)}</p>` : ""}`;
    box.innerHTML = `<h2>${esc(st.h)}</h2><div class="prose task">${st.task}</div>
      <pre class="gapcode"><code>${html}</code></pre>
      ${ui.correct ? "" : `<button class="btn" data-act="gcheck">${icon("check")} Prüfen</button>`}
      <div class="gfb" aria-live="polite">${ui.correct ? `<div class="fb ${ui.solShown ? "neutral" : "good"}">${icon("check")} ${ui.solShown ? "Lösung eingesetzt. Schau sie dir in Ruhe an." : "Richtig!"}</div>${st.out != null ? `<p class="outlabel">Das zeigt der Computer an</p><pre class="outbox">${esc(st.out)}</pre>` : ""}${st.explain ? `<p class="small">${esc(st.explain)}</p>` : ""}` : ui.checked ? `<div class="fb bad">${icon("x")} Noch nicht ganz. Die rot markierte Lücke stimmt noch nicht.</div>${ui.tries >= 2 && !(ui.hints) ? `<p class="muted small">Tipp: Unten gibt es Hilfe.</p>` : ""}` : ""}</div>
      <div class="help"></div>`;
    $$(".gapin", box).forEach((inp) => {
      inp.addEventListener("input", () => { ui.vals[Number(inp.dataset.gi)] = inp.value; if (ui.checked) { ui.checked = false; inp.classList.remove("bad", "ok"); } });
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); const b = $('[data-act="gcheck"]', box); if (b) b.click(); } });
    });
    const gb = $('[data-act="gcheck"]', box);
    if (gb) gb.addEventListener("click", () => {
      ui.tries = (ui.tries || 0) + 1;
      ui.ok = st.answers.map((a, i) => a.some((x) => normQ(x) === normQ(ui.vals[i])));
      ui.checked = true; ui.correct = ui.ok.every(Boolean);
      if (ui.correct && !ui.solShown) markSolved();
      renderGap(box, st, ui); updateNext();
      if (!ui.correct) { const bad = $(".gapin.bad", box); if (bad) bad.focus(); }
      else { const fb = $(".gfb", box); fb.scrollIntoView({ block: "nearest", behavior: reduce() }); }
    });
    helpBlock(box, st, ui, solHtml, () => { ui.vals = st.answers.map((a) => a[0]); ui.correct = true; ui.checked = true; ui.ok = st.answers.map(() => true); renderGap(box, st, ui); });
  }

  // Reihenfolge: Zeilen mit Pfeil-Knöpfen sortieren (kein Ziehen nötig, klappt mit Daumen und Tastatur)
  function renderOrder(box, st, ui) {
    if (!ui.cur) {
      let o; do { o = shuffle(st.lines.map((_, i) => i)); } while (st.lines.length > 1 && o.every((v, i) => v === i));
      ui.cur = o;
    }
    const n = ui.cur.length;
    const solHtml = `<ol class="ordsol">${st.lines.map((l) => `<li><span class="${st.mono ? "mono" : ""}">${esc(l)}</span></li>`).join("")}</ol>${st.explain ? `<p>${esc(st.explain)}</p>` : ""}`;
    box.innerHTML = `<h2>${esc(st.h)}</h2><div class="prose task">${st.task}</div>
      <ol class="ordlist" aria-label="Zeilen in Reihenfolge">${ui.cur.map((li, pos) => {
        const state = ui.checked ? (li === pos ? " ok" : " bad") : "";
        return `<li class="orow${state}"><span class="onum" aria-hidden="true">${pos + 1}</span><span class="grow otext${st.mono ? " mono" : ""}">${esc(st.lines[li])}</span>
          ${ui.correct ? "" : `<span class="omove"><button class="iconbtn sm" data-mv="${pos}" data-d="-1" aria-label="${esc(st.lines[li])} nach oben" ${pos === 0 ? "disabled" : ""}>${icon("up2")}</button><button class="iconbtn sm" data-mv="${pos}" data-d="1" aria-label="${esc(st.lines[li])} nach unten" ${pos === n - 1 ? "disabled" : ""}>${icon("down2")}</button></span>`}</li>`;
      }).join("")}</ol>
      ${ui.correct ? "" : `<button class="btn" data-act="ocheck">${icon("check")} Prüfen</button>`}
      <div class="ofb" aria-live="polite">${ui.correct ? `<div class="fb ${ui.solShown ? "neutral" : "good"}">${icon("check")} ${ui.solShown ? "Lösung eingesetzt. Schau sie dir in Ruhe an." : "Richtige Reihenfolge!"}</div>${st.out != null ? `<p class="outlabel">Das zeigt der Computer an</p><pre class="outbox">${esc(st.out)}</pre>` : ""}${st.explain ? `<p class="small">${esc(st.explain)}</p>` : ""}` : ui.checked ? `<div class="fb bad">${icon("x")} ${ui.cur.filter((v, i) => v === i).length} von ${n} Zeilen stehen schon richtig (grün). Verschiebe die roten.</div>` : ""}</div>
      <div class="help"></div>`;
    $$("[data-mv]", box).forEach((b) => b.addEventListener("click", () => {
      const p = Number(b.dataset.mv), d = Number(b.dataset.d), q = p + d;
      [ui.cur[p], ui.cur[q]] = [ui.cur[q], ui.cur[p]]; ui.checked = false;
      renderOrder(box, st, ui);
      const again = $(`[data-mv="${q}"][data-d="${d}"]`, box) || $(`[data-mv="${q}"]`, box); if (again) again.focus();
    }));
    const ob = $('[data-act="ocheck"]', box);
    if (ob) ob.addEventListener("click", () => {
      ui.tries = (ui.tries || 0) + 1;
      ui.checked = true; ui.correct = ui.cur.every((v, i) => v === i);
      if (ui.correct && !ui.solShown) markSolved();
      renderOrder(box, st, ui); updateNext();
      const fb = $(".ofb", box); fb.scrollIntoView({ block: "nearest", behavior: reduce() });
    });
    helpBlock(box, st, ui, solHtml, () => { ui.cur = st.lines.map((_, i) => i); ui.correct = true; ui.checked = true; renderOrder(box, st, ui); });
  }

  // "Fehler finden": Code wird gezeigt, man tippt die falsche Zeile an und bekommt erklärt, warum.
  // Felder: lines (Code-Zeilen), bad (Nummer der falschen Zeile, ab 0), why (Erklärung), fix (richtige Zeile),
  //         ok (optional: { Zeilennummer: Erklärung, warum diese Zeile stimmt }), hints
  function renderFind(box, st, ui) {
    if (!ui.tried) ui.tried = [];
    const found = !!ui.correct;
    const fixHtml = `<p class="small"><b>Die falsche Zeile:</b></p><pre class="findfix bad"><code>${esc(st.lines[st.bad])}</code></pre>
      <p class="small"><b>So ist sie richtig:</b></p><pre class="findfix good"><code>${esc(st.fix)}</code></pre><p>${esc(st.why)}</p>`;
    box.innerHTML = `<h2>${esc(st.h)}</h2><div class="prose task">${st.task}</div>
      <ol class="findlist" aria-label="Programm, tippe die falsche Zeile an">${st.lines.map((l, i) => {
        const tried = ui.tried.includes(i); const hit = found && i === st.bad;
        const note = hit ? `<span class="verdict">${icon("check", "inl")} ${ui.solShown ? "Hier steckt der Fehler" : "Gefunden! Hier steckt der Fehler"}</span>`
          : tried ? `<span class="verdict">${icon("x", "inl")} Nicht hier, diese Zeile stimmt</span>${st.ok && st.ok[i] ? `<span class="why">${esc(st.ok[i])}</span>` : ""}` : "";
        return `<li><button class="frow${hit ? " hit" : ""}${tried ? " miss" : ""}" data-li="${i}" ${tried || found ? "disabled" : ""}>
          <span class="onum" aria-hidden="true">${i + 1}</span><span class="sr-only">Zeile ${i + 1}: </span>
          <span class="grow"><span class="fcode">${esc(l)}</span>${note}</span></button></li>`;
      }).join("")}</ol>
      <div class="ffb" aria-live="polite">${found ? `<div class="fb ${ui.solShown ? "neutral" : "good"}">${icon("check")} ${ui.solShown ? "Lösung angezeigt. Schau sie dir in Ruhe an." : ui.tried.length ? "Geschafft." : "Richtig, gleich beim ersten Mal!"}</div>${fixHtml}` : ui.tried.length ? `<p class="muted small">Tippe eine andere Zeile an.</p>` : ""}</div>
      <div class="help"></div>`;
    $$(".frow", box).forEach((b) => b.addEventListener("click", () => {
      const i = Number(b.dataset.li);
      if (i === st.bad) { ui.correct = true; if (!ui.tried.length) markSolved(); } else ui.tried.push(i);
      renderFind(box, st, ui); updateNext();
      // Fokus nicht verlieren (Tastatur, Bildschirmleser): bei Treffer zur Rückmeldung, sonst zur nächsten offenen Zeile
      const t = i === st.bad ? $(".ffb", box) : $(`[data-li="${i}"]`, box);
      if (t) t.scrollIntoView({ block: "nearest", behavior: reduce() });
      if (i === st.bad) { const fb = $(".ffb", box); fb.setAttribute("tabindex", "-1"); fb.focus({ preventScroll: true }); }
      else { const nx = $$(".frow:not(:disabled)", box).find((x) => Number(x.dataset.li) > i) || $(".frow:not(:disabled)", box); if (nx) nx.focus({ preventScroll: true }); }
    }));
    helpBlock(box, st, ui, found ? null : fixHtml, () => { ui.correct = true; renderFind(box, st, ui); });
  }

  // ---------- Wörterbuch ----------
  // In Texten: <button class="gl" data-g="schluessel">Wort</button>
  function bindGlossary(root) {
    $$(".gl[data-g]", root).forEach((b) => {
      if (b.dataset.bound) return; b.dataset.bound = "1";
      b.type = "button";
      b.setAttribute("aria-haspopup", "dialog");
      b.addEventListener("click", () => openGlossary(b.dataset.g, b));
    });
  }
  function openGlossary(key, from) {
    const g = (NW.GLOSSAR || {})[key]; if (!g) return;
    const old = $("#glsheet"); if (old) old.remove();
    const el = document.createElement("div");
    el.id = "glsheet"; el.className = "sheet-wrap";
    el.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="glh"><h3 id="glh">${esc(g.wort)}</h3><p>${esc(g.text)}</p>${g.bsp ? `<p class="small muted">Beispiel: <code>${esc(g.bsp)}</code></p>` : ""}<button class="btn" data-act="glclose">Verstanden</button></div>`;
    document.body.appendChild(el);
    const close = () => { el.remove(); document.removeEventListener("keydown", onKey); if (from) from.focus(); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    el.addEventListener("click", (e) => { if (e.target === el) close(); });
    $('[data-act="glclose"]', el).addEventListener("click", close);
    $('[data-act="glclose"]', el).focus();
  }
  function rGlossary() {
    const G = NW.GLOSSAR || {};
    const keys = Object.keys(G).sort((a, b) => G[a].wort.localeCompare(G[b].wort, "de"));
    return keys.map((k) => `<div class="glrow"><b>${esc(G[k].wort)}</b><p class="small">${esc(G[k].text)}</p></div>`).join("");
  }

  // ---------- Spickzettel ----------
  // Eine Karte je Lektion mit dem Wichtigsten (Inhalte in data/spick.js)
  const spickTxt = (t) => esc(t).replace(/`([^`]+)`/g, "<code>$1</code>");
  function spickHtml(lid, withTitle) {
    const sp = (NW.SPICK || {})[lid]; if (!sp) return "";
    const x = findLesson(lid);
    return `${withTitle && x ? `<h3>${esc(x.l.titel)}</h3>` : ""}
      <ul class="spick-list">${(sp.merke || []).map((m) => `<li>${spickTxt(m)}</li>`).join("")}</ul>
      ${sp.code ? `<p class="outlabel">Beispiel</p><pre class="spick-code"><code>${esc(sp.code)}</code></pre>` : ""}
      ${sp.out != null ? `<p class="outlabel">Das zeigt der Computer an</p><pre class="outbox">${esc(sp.out)}</pre>` : ""}
      ${sp.fehler ? `<p class="note small">${icon("bulb", "inl")} <b>Achtung:</b> ${spickTxt(sp.fehler)}</p>` : ""}`;
  }
  function rSpickAll() {
    return stufen.map((s) => {
      const ls = lessonsOf(s.id).filter((l) => (NW.SPICK || {})[l.id]);
      if (!ls.length) return "";
      return `<p class="spick-stufe muted small">Stufe ${s.nr}: ${esc(s.titel)}</p>${ls.map((l) => {
        const i = lessonsOf(s.id).indexOf(l);
        return `<details class="card spick-item"><summary><span class="grow"><b>${i + 1}. ${esc(l.titel)}</b>${S.done[l.id] ? `<span class="block muted small">fertig</span>` : `<span class="block muted small">noch nicht gelernt</span>`}</span></summary>${spickHtml(l.id, false)}</details>`;
      }).join("")}`;
    }).join("");
  }

  // ---------- Editor ----------
  const KEYS = ["Tab", ":", "(", ")", '"', "=", "[", "]", "{", "}", "#", "_", "+", "*", "<", ">"];
  function makeEditor(host, opts) {
    host.innerHTML = `<div class="ed"><div class="gutter" aria-hidden="true"></div>
      <textarea class="code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="${esc(opts.label || "Python-Code")}"></textarea></div>
      <div class="keybar" role="toolbar" aria-label="Sonderzeichen einfügen">${KEYS.map((k) => `<button type="button" data-k="${esc(k)}" aria-label="${k === "Tab" ? "Einrücken" : "Zeichen " + esc(k)}">${k === "Tab" ? "⇥" : esc(k)}</button>`).join("")}</div>`;
    const ta = $("textarea", host), gut = $(".gutter", host);
    ta.value = opts.value || "";
    let errLine = 0;
    function lines() {
      const n = ta.value.split("\n").length;
      gut.innerHTML = Array.from({ length: n }, (_, i) => `<span${i + 1 === errLine ? ' class="err"' : ""}>${i + 1}</span>`).join("");
      gut.scrollTop = ta.scrollTop;
    }
    function fit() { ta.style.height = "auto"; ta.style.height = Math.max(ta.scrollHeight + 2, 150) + "px"; }
    function insert(txt, sel0, sel1) {
      const s = ta.selectionStart, e = ta.selectionEnd;
      ta.setRangeText(txt, sel0 != null ? sel0 : s, sel1 != null ? sel1 : e, "end");
      changed();
    }
    function changed() { errLine = 0; lines(); fit(); opts.onChange && opts.onChange(ta.value); }
    ta.addEventListener("input", changed);
    ta.addEventListener("scroll", () => { gut.scrollTop = ta.scrollTop; });
    ta.addEventListener("keydown", (e) => {
      const s = ta.selectionStart, v = ta.value;
      const ls = v.lastIndexOf("\n", s - 1) + 1;
      const before = v.slice(ls, s);
      if (e.key === "Tab") {
        e.preventDefault();
        if (e.shiftKey) { const m = v.slice(ls).match(/^ {1,4}/); if (m) { ta.setRangeText("", ls, ls + m[0].length, "end"); changed(); } }
        else insert("    ");
      } else if (e.key === "Enter" && !e.isComposing) {
        e.preventDefault();
        let ind = (before.match(/^ */) || [""])[0];
        if (/:\s*$/.test(before)) ind += "    ";
        insert("\n" + ind);
      } else if (e.key === "Backspace" && s === ta.selectionEnd && before.length && /^ +$/.test(before) && before.length % 4 === 0) {
        e.preventDefault(); ta.setRangeText("", s - 4, s, "end"); changed();
      }
    });
    $$(".keybar button", host).forEach((b) => {
      b.addEventListener("pointerdown", (e) => e.preventDefault());
      b.addEventListener("click", () => { const k = b.dataset.k; ta.focus(); insert(k === "Tab" ? "    " : k); });
    });
    lines(); requestAnimationFrame(fit);
    return {
      get: () => ta.value,
      set: (v) => { ta.value = v; changed(); },
      mark: (n) => { errLine = n || 0; lines(); },
      ta
    };
  }

  function outHtml(r) {
    let h = "";
    const imgs = (r.res && r.res.imgs) || [];
    if (r.out) h += `<pre class="outbox">${esc(r.out)}</pre>`;
    else if (r.res.ok && !imgs.length) h += `<pre class="outbox muted">(keine Ausgabe)</pre>`;
    imgs.forEach((im, i) => { h += `<figure class="plot"><img src="data:image/png;base64,${im.png}" alt="${esc(im.titel ? "Diagramm: " + im.titel : `Diagramm ${i + 1} aus deinem Programm`)}"></figure>`; });
    if (!r.res.ok && r.res.type !== "Abgebrochen") h += errHtml(r.res);
    if (r.fixedQuotes) h += quoteTip();
    return h;
  }
  const quoteTip = () => `<p class="note small">${icon("bulb", "inl")} Ich habe typografische Anführungszeichen („ “) durch normale ersetzt. Am iPhone kannst du das unter Einstellungen → Allgemein → Tastatur → „Intelligente Interpunktion“ ausschalten.</p>`;
  function errHtml(res) {
    const ex = PY.explain(res.type);
    return `<div class="errbox" role="alert"><b>${esc(res.type)}${res.line ? ` in Zeile ${res.line}` : ""}</b>${res.msg ? `<code class="block">${esc(res.msg)}</code>` : ""}${ex ? `<p>${esc(ex)}</p>` : ""}</div>`;
  }

  const PKG_INFO = { pandas: "pandas (ca. 9 MB)", numpy: "numpy (ca. 3 MB)", matplotlib: "matplotlib für Diagramme (ca. 8 MB)" };
  PY.onLoading = (pkgs) => {
    const el = $(".loading");
    if (el) el.innerHTML = `<span class="spin" aria-hidden="true"></span> Lade ${pkgs.map((p) => PKG_INFO[p] || p).join(" und ")} … nur beim ersten Mal, danach offline.`;
  };
  async function withPython(statusEl, fn) {
    if (!PY.loaded) statusEl.innerHTML = `<p class="loading" role="status"><span class="spin" aria-hidden="true"></span> Python wird geladen … beim ersten Mal ca. 14 MB, danach offline.</p>`;
    try { await PY.ensure(); } catch (e) {
      statusEl.innerHTML = `<div class="errbox" role="alert"><b>Python konnte nicht geladen werden.</b><p>Prüfe die Internetverbindung und versuch es noch einmal. (${esc(e.message || e)})</p></div>`;
      return;
    }
    await fn();
  }

  // Code-Übung
  function renderCode(box, ex, key, ui) {
    const solved = !!S.solved[key];
    const usesInput = /input\s*\(/.test(ex.starter + ex.solution);
    box.innerHTML = `<h2>${esc(ex.h)}</h2><div class="prose task">${ex.task}</div>
      ${solved ? `<p class="pill good">${icon("check")} Schon gelöst</p>` : ""}
      <div id="edhost"></div>
      ${usesInput ? `<label class="inlabel" for="ins">Eingaben für Ausführen <span class="muted">(eine pro Zeile)</span></label><textarea id="ins" class="ins" rows="2" spellcheck="false" autocapitalize="off" autocorrect="off">${esc(ui.ins != null ? ui.ins : ex.inputs || "")}</textarea>` : ""}
      <div class="runrow">
        <button class="btn ghost" data-act="run">${icon("play")} Ausführen</button>
        <button class="btn" data-act="check">${icon("check")} Prüfen</button>
      </div>
      <div id="result" aria-live="polite"></div>
      <div class="helprow">
        <button class="link" data-act="hint">${icon("bulb", "inl")} Tipp ${Math.min((ui.hints || 0) + 1, ex.hints.length)}/${ex.hints.length}</button>
        <button class="link" data-act="sol">${icon("eye", "inl")} Lösung zeigen</button>
        <button class="link" data-act="reset">Neu anfangen</button>
      </div>
      <div id="hints">${(ex.hints || []).slice(0, ui.hints || 0).map((h, i) => `<p class="hint"><b>Tipp ${i + 1}:</b> ${esc(h)}</p>`).join("")}</div>
      <div id="sol"></div>`;
    const ed = makeEditor($("#edhost", box), { value: S.code[key] != null ? S.code[key] : ex.starter, onChange: (v) => { S.code[key] = v; save(); } });
    const result = $("#result", box);
    const ins = $("#ins", box);
    if (ins) ins.addEventListener("input", () => { ui.ins = ins.value; });
    const busy = (on) => $$(".runrow .btn", box).forEach((b) => { b.disabled = on; });
    $('[data-act="run"]', box).addEventListener("click", () => withPython(result, async () => {
      busy(true); result.innerHTML = `<p class="loading" role="status"><span class="spin" aria-hidden="true"></span> Läuft …</p>`;
      const inputs = ins ? ins.value.split("\n").filter((l, i, a) => !(i === a.length - 1 && l === "")) : [];
      const r = await PY.run(ed.get(), inputs, true);
      busy(false);
      result.innerHTML = `<p class="outlabel">Ausgabe</p>` + outHtml(r);
      ed.mark(!r.res.ok ? r.res.line : 0);
    }));
    $('[data-act="check"]', box).addEventListener("click", () => withPython(result, async () => {
      busy(true); result.innerHTML = `<p class="loading" role="status"><span class="spin" aria-hidden="true"></span> Wird geprüft …</p>`;
      const c = await PY.check(ed.get(), ex);
      busy(false); ui.tries = (ui.tries || 0) + 1;
      if (c.pass) {
        if (!S.solved[key]) { S.solved[key] = today(); save(); }
        result.innerHTML = `<div class="fb good" role="status">${icon("check")} ${c.count === 1 ? "Test bestanden" : `Alle ${c.count} Tests bestanden`}. Stark!</div>${c.fixed ? quoteTip() : ""}`;
        ed.mark(0);
      } else {
        result.innerHTML = failHtml(c);
        ed.mark(c.kind === "error" ? c.res.line : 0);
      }
      updateNext();
    }));
    $('[data-act="hint"]', box).addEventListener("click", () => {
      ui.hints = Math.min((ui.hints || 0) + 1, ex.hints.length);
      $("#hints", box).innerHTML = ex.hints.slice(0, ui.hints).map((h, i) => `<p class="hint"><b>Tipp ${i + 1}:</b> ${esc(h)}</p>`).join("");
      $('[data-act="hint"]', box).innerHTML = `${icon("bulb", "inl")} Tipp ${Math.min(ui.hints + 1, ex.hints.length)}/${ex.hints.length}`;
    });
    const showSol = () => {
      ui.solShown = true;
      const lines = ex.solution.split("\n");
      $("#sol", box).innerHTML = `<div class="solution"><h3>Lösung, Zeile für Zeile</h3><ol class="sollines">${lines.map((l, i) => `<li><code>${esc(l) || "&nbsp;"}</code>${ex.explain && ex.explain[i] ? `<p>${esc(ex.explain[i])}</p>` : ""}</li>`).join("")}</ol>
        <button class="btn ghost" data-act="take">Lösung in den Editor übernehmen</button></div>`;
      $('[data-act="take"]', box).addEventListener("click", () => { ed.set(ex.solution); toast("Lösung übernommen. Tipp auf Prüfen."); });
      updateNext();
    };
    $('[data-act="sol"]', box).addEventListener("click", () => {
      if (ui.solShown) return;
      if (!ui.tries && !ui.solAsk) {
        ui.solAsk = true;
        $("#sol", box).innerHTML = `<div class="note">Versuch es zuerst selbst, mit einem Tipp oder einmal Prüfen. Du lernst mehr dabei. <button class="link" data-act="solnow">Trotzdem zeigen</button></div>`;
        $('[data-act="solnow"]', box).addEventListener("click", showSol);
        return;
      }
      showSol();
    });
    $('[data-act="reset"]', box).addEventListener("click", () => { ed.set(ex.starter); result.innerHTML = ""; toast("Startcode wiederhergestellt."); });
    if (ui.solShown) showSol();
  }

  function failHtml(c) {
    const inp = c.test && c.test.in && c.test.in.length ? `<p class="small">Testeingaben: ${c.test.in.map((v) => `<code>${esc(v)}</code>`).join(", ")}</p>` : "";
    if (c.kind === "need") return `<div class="fb bad" role="status">${icon("x")} ${esc(c.msg)}</div>`;
    if (c.kind === "error") return `<div class="fb bad" role="status">${icon("x")} Test ${c.nr} bricht mit einem Fehler ab.</div>${inp}${errHtml(c.res)}${c.fixed ? quoteTip() : ""}`;
    if (c.kind === "check") return `<div class="fb bad" role="status">${icon("x")} Test ${c.nr}: ${esc(c.msg)}</div>${inp}`;
    const gl = c.got.split("\n"), wl = c.want.split("\n");
    let li = 0; while (li < Math.max(gl.length, wl.length) && gl[li] === wl[li]) li++;
    const d = lineDiff(wl[li], gl[li], li + 1);
    const box = (lines, mine) => {
      const rows = lines.map((l, i) => (i === li ? markLine(l, d, mine) : esc(l)));
      if (lines[li] == null) rows.push(`<mark class="${mine ? "dg" : "dw"} gap">‸</mark><span class="sr-only">Zeile ${li + 1} fehlt</span>`);
      return rows.join("\n");
    };
    const w = c.want ? box(wl, false) : "(leer)", g = c.got ? box(gl, true) : "(keine Ausgabe)";
    return `<div class="fb bad" role="status">${icon("x")} Test ${c.nr}: Die Ausgabe weicht in Zeile ${li + 1} ab.</div>${inp}
      <p class="diffhint">${d.text}</p>
      <div class="cmpout"><div><p class="outlabel">Erwartet</p><pre class="outbox">${w}</pre></div><div><p class="outlabel">Dein Programm</p><pre class="outbox">${g}</pre></div></div>
      ${wl[li] != null && gl[li] != null && wl[li] !== gl[li] && wl[li].toLowerCase() === gl[li].toLowerCase() ? `<p class="note small">Achte auf Groß- und Kleinschreibung.</p>` : ""}
      ${wl[li] != null && gl[li] != null && wl[li] !== gl[li] && wl[li].replace(/\s/g, "") === gl[li].replace(/\s/g, "") ? `<p class="note small">Achte auf Leerzeichen.</p>` : ""}${c.fixed ? quoteTip() : ""}`;
  }

  // Unterschied in einer Zeile finden: gleicher Anfang (p), gleiches Ende (s), dazwischen die Abweichung
  const showTxt = (t) => {
    if (t === " ") return "ein Leerzeichen";
    if (/^ +$/.test(t)) return `${t.length} Leerzeichen`;
    const cut = t.length > 30 ? t.slice(0, 30) + "…" : t;
    return `<b class="q">„${esc(cut)}“</b>`;
  };
  function lineDiff(w, g, nr) {
    if (g == null) return { text: `Zeile ${nr} fehlt bei dir. Erwartet wird: ${showTxt(w || " ")}` };
    if (w == null) return { text: `Dein Programm gibt eine Zeile zu viel aus: ${showTxt(g || " ")}` };
    let p = 0; while (p < w.length && p < g.length && w[p] === g[p]) p++;
    let s = 0; while (s < w.length - p && s < g.length - p && w[w.length - 1 - s] === g[g.length - 1 - s]) s++;
    const wm = w.slice(p, w.length - s), gm = g.slice(p, g.length - s);
    let text;
    if (wm && gm) text = wm.length === 1 && gm.length === 1
      ? `Zeichen ${p + 1}: Erwartet ist ${showTxt(wm)}, bei dir steht ${showTxt(gm)}.`
      : `Ab Zeichen ${p + 1}: Erwartet ist ${showTxt(wm)}, bei dir steht ${showTxt(gm)}.`;
    else if (wm) text = `${wm.length === 1 ? "Zeichen" : "Ab Zeichen"} ${p + 1}: Bei dir fehlt ${showTxt(wm)}.`;
    else text = `${gm.length === 1 ? "Zeichen" : "Ab Zeichen"} ${p + 1}: Bei dir steht zusätzlich ${showTxt(gm)}.`;
    return { p, s, wm, gm, text };
  }
  function markLine(l, d, mine) {
    if (d.p == null) return `<mark class="${mine ? "dg" : "dw"} whole">${esc(l) || " "}</mark>`;
    const mid = mine ? d.gm : d.wm;
    const cls = mine ? "dg" : "dw";
    const end = l.length - d.s;
    const midHtml = mid ? `<span class="sr-only">[Abweichung:] </span><mark class="${cls}">${esc(mid).replace(/ /g, "␣")}</mark>` : `<mark class="${cls} gap" aria-label="Stelle der Abweichung">‸</mark>`;
    return esc(l.slice(0, d.p)) + midHtml + esc(l.slice(end));
  }

  // ---------- Spielwiese ----------
  function rPlay() {
    app.innerHTML = `<header class="top"><h1>Spielwiese</h1></header>
      <p class="muted">Probier hier frei Python aus. Dein Code bleibt gespeichert.</p>
      <div id="edhost"></div>
      <label class="inlabel" for="ins">Eingaben für input() <span class="muted">(eine pro Zeile)</span></label>
      <textarea id="ins" class="ins" rows="2" spellcheck="false" autocapitalize="off" autocorrect="off">${esc(S.playIn || "")}</textarea>
      <div class="runrow"><button class="btn" data-act="run">${icon("play")} Ausführen</button><button class="btn ghost" data-act="stop">${icon("stop")} Stopp</button></div>
      <div id="result" aria-live="polite"></div>`;
    const ed = makeEditor($("#edhost"), { value: S.play || '# Probier etwas aus, z. B.:\nfor i in range(1, 4):\n    print(f"Schicht {i}")\n', onChange: (v) => { S.play = v; save(); }, label: "Python-Code der Spielwiese" });
    const ins = $("#ins"), result = $("#result");
    ins.addEventListener("input", () => { S.playIn = ins.value; save(); });
    $('[data-act="run"]').addEventListener("click", () => withPython(result, async () => {
      $('[data-act="run"]').disabled = true;
      result.innerHTML = `<p class="loading" role="status"><span class="spin" aria-hidden="true"></span> Läuft …</p>`;
      const inputs = ins.value ? ins.value.replace(/\n$/, "").split("\n") : [];
      const r = await PY.run(ed.get(), inputs, true);
      $('[data-act="run"]').disabled = false;
      result.innerHTML = `<p class="outlabel">Ausgabe</p>` + outHtml(r);
      ed.mark(!r.res.ok ? r.res.line : 0);
    }));
    $('[data-act="stop"]').addEventListener("click", () => { PY.stop(); $('[data-act="run"]').disabled = false; result.innerHTML = `<p class="muted">Gestoppt.</p>`; });
  }

  // ---------- Wiederholen ----------
  function cardStep(id) { const [lid, i] = id.split(":"); const x = findLesson(lid); return x ? { x, st: x.l.schritte[Number(i)] } : null; }
  function rReview() {
    const due = dueCards().filter((id) => cardStep(id));
    const total = Object.keys(S.cards).length;
    const t = today();
    const next = Object.values(S.cards).map((c) => c.due).filter((d) => d > t).sort()[0];
    app.innerHTML = `<header class="top"><h1>Wiederholen</h1></header>
      <p class="muted">Quizfragen und kleine Übungen aus fertigen Lektionen kommen nach 1, 3, 7, 21 und 60 Tagen wieder. Klappt es nicht beim ersten Versuch, kommt die Karte schon morgen wieder.</p>
      <div class="card stack">
        <p><b class="big">${due.length}</b> fällig heute · ${total} Karten insgesamt</p>
        ${due.length ? `<button class="btn" data-act="start">${icon("cards")} Wiederholung starten</button>` : `<p class="muted small">${total ? `Nichts fällig. Nächste Karte am ${next ? next.split("-").reverse().join(".") : "–"}.` : "Noch keine Karten. Schließ eine Lektion ab, dann landen ihre Fragen und Übungen hier."}</p>`}
      </div>`;
    const b = $('[data-act="start"]'); if (b) b.addEventListener("click", () => go("reviewRun", { queue: shuffle(due).slice(0, 15), i: 0, right: 0, ui: {} }));
  }
  function rReviewRun() {
    const id = view.queue[view.i];
    if (!id) {
      app.innerHTML = `<section class="done-screen"><div class="badge" aria-hidden="true">${icon("check")}</div><h2>Wiederholung fertig</h2><p class="muted">${view.right} von ${view.queue.length} richtig.</p><button class="btn" data-go="home">Zur Startseite</button></section>`;
      bindCommon(); return;
    }
    const cs = cardStep(id);
    const ui = view.ui[id] || (view.ui[id] = {});
    app.innerHTML = `<header class="lhead"><button class="iconbtn" data-act="close" aria-label="Wiederholung beenden">${icon("back")}</button>
      <div class="grow"><p class="eyebrow dark">Karte ${view.i + 1} von ${view.queue.length} · ${esc(cs.x.l.titel)}</p><div class="bar"><i style="width:${Math.round((view.i / view.queue.length) * 100)}%"></i></div></div></header>
      <article class="step" id="step"></article>
      <nav class="lnav"><button class="btn" data-act="next" disabled>Weiter</button></nav>`;
    // Einmal bewerten: richtig = beim ersten Versuch und ohne Lösung
    const grade = (allRight) => {
      if (ui.graded) return; ui.graded = true;
      const c = S.cards[id];
      if (allRight) { c.box = Math.min(c.box + 1, BOX_DAYS.length - 1); view.right++; } else c.box = 0;
      c.due = addDays(today(), BOX_DAYS[c.box]); save();
      $('[data-act="next"]').disabled = false;
    };
    const box = $("#step"); const st = cs.st;
    view.onUpdate = () => {
      if (st.t === "pick" && ui.correct != null) grade(!ui.tried.length);
      if ((st.t === "gap" || st.t === "order") && ui.correct) grade(!ui.solShown && ui.tries === 1);
    };
    if (st.t === "quiz") renderQuiz(box, st, ui, grade);
    if (st.t === "pick") renderPick(box, st, ui);
    if (st.t === "gap") renderGap(box, st, ui);
    if (st.t === "order") renderOrder(box, st, ui);
    bindGlossary(box);
    if (ui.graded) $('[data-act="next"]').disabled = false;
    $('[data-act="close"]').addEventListener("click", () => go("review"));
    $('[data-act="next"]').addEventListener("click", () => { view.i++; render(); window.scrollTo(0, 0); });
  }

  // ---------- Mehr ----------
  function rMore() {
    app.innerHTML = `<header class="top"><h1>Mehr</h1></header>
      <h2 class="sec">Wochenziel</h2>
      <div class="card"><label for="goal" class="block">Minuten pro Woche</label>
        <select id="goal" class="sel">${[30, 60, 90, 120, 180, 240].map((m) => `<option value="${m}" ${S.goal === m ? "selected" : ""}>${m} Minuten (${(m / 60).toLocaleString("de-DE")} h)</option>`).join("")}</select></div>
      <h2 class="sec">Spickzettel</h2>
      <p class="muted small">Das Wichtigste jeder Lektion auf einer Karte. Tippe eine Lektion an.</p>
      ${rSpickAll()}
      <h2 class="sec">Wörterbuch</h2>
      <details class="card glbox"><summary><b>Fachwörter einfach erklärt</b></summary>${rGlossary()}</details>
      <h2 class="sec">Offline</h2>
      <div class="card stack"><p class="small">Python wird beim ersten Ausführen geladen (ca. 14 MB). Lade es hier im WLAN vor, dann funktioniert alles auch ohne Internet.</p>
        <button class="btn ghost" data-act="preload">${icon("down")} Python jetzt laden</button><div id="pl" aria-live="polite"></div></div>
      <h2 class="sec">Sicherung</h2>
      <div class="card stack"><p class="small">Dein Fortschritt liegt nur auf diesem Gerät. Sichere ihn ab und zu als Datei, z. B. in iCloud Drive.</p>
        <button class="btn ghost" data-act="export">${icon("up")} Sicherung speichern</button>
        <label class="btn ghost" for="imp">${icon("down")} Sicherung laden</label><input id="imp" type="file" accept="application/json,.json" class="sr-only"></div>
      <h2 class="sec">Über Neuralworks</h2>
      <div class="card stack small"><p>Lern-App für den Weg zum KI-Spezialisten. Ohne Konto, ohne Werbung, Daten bleiben auf dem Gerät.</p>
        <p class="muted">Python im Browser: Pyodide 314.0.8 (Mozilla Public License 2.0). Schrift: Bricolage Grotesque (SIL Open Font License). Version 0.4</p></div>
      <h2 class="sec">Zurücksetzen</h2>
      <div class="card"><button class="btn danger" data-act="reset">${icon("trash")} Fortschritt löschen</button></div>`;
    $("#goal").addEventListener("change", (e) => { S.goal = Number(e.target.value); save(); toast("Wochenziel gespeichert."); });
    $('[data-act="preload"]').addEventListener("click", () => withPython($("#pl"), async () => { $("#pl").innerHTML = `<p class="pill good">${icon("check")} Python ist geladen und offline verfügbar.</p>`; }));
    $('[data-act="export"]').addEventListener("click", exportData);
    $("#imp").addEventListener("change", importData);
    const rb = $('[data-act="reset"]');
    rb.addEventListener("click", () => {
      if (rb.dataset.armed) { localStorage.removeItem(KEY); S = fresh(); save(); toast("Fortschritt gelöscht."); go("home"); return; }
      rb.dataset.armed = "1"; rb.innerHTML = `${icon("trash")} Wirklich alles löschen? Nochmal tippen`;
      setTimeout(() => { if (rb.isConnected) { delete rb.dataset.armed; rb.innerHTML = `${icon("trash")} Fortschritt löschen`; } }, 5000);
    });
  }

  async function exportData() {
    const name = `neuralworks-sicherung-${today()}.json`;
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" });
    const file = new File([blob], name, { type: "application/json" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: "Neuralworks-Sicherung" }); return; } catch (e) { if (e.name === "AbortError") return; }
    }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast("Sicherung gespeichert.");
  }
  function importData(e) {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        if (!d || d.v !== 1 || typeof d.done !== "object") throw new Error("Keine Neuralworks-Sicherung");
        S = Object.assign(fresh(), d); save(); toast("Sicherung geladen."); go("home");
      } catch (err) { toast("Diese Datei ist keine gültige Neuralworks-Sicherung."); }
    };
    r.readAsText(f);
    e.target.value = "";
  }

  // ---------- Start ----------
  // Bereits fertige Lektionen: fehlende Karten (z. B. die kleinen Übungen) nachtragen, fällig ab morgen
  { const t = today(); allLessons().forEach((x) => { if (S.done[x.l.id]) addCards(x.l, t); }); save(); }
  window.addEventListener("pagehide", save);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") save(); });
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  window.NWAPP = { go, openLesson, state: () => S };
  go("home");
})();

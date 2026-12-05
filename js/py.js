// Neuralworks – Python ausführen und prüfen (Hauptthread-Seite)
(function () {
  const TIMEOUT = 6000;
  let worker = null, readyP = null, seq = 0;
  const pending = new Map();

  function start() {
    worker = new Worker("js/pyworker.js", { type: "module" });
    readyP = new Promise((resolve, reject) => {
      worker.onmessage = (e) => {
        const d = e.data;
        if (d.type === "ready") { resolve(); return; }
        if (d.type === "fail") { reject(new Error(d.msg)); return; }
        const p = pending.get(d.id);
        if (!p) return;
        // Beim Nachladen von Zusatzpaketen läuft das Zeitlimit nicht
        if (d.phase === "loading") { clearTimeout(p.timer); if (PY.onLoading) PY.onLoading(d.pkgs); return; }
        if (d.phase === "loaded") { p.timer = setTimeout(p.onTimeout, TIMEOUT); return; }
        pending.delete(d.id); clearTimeout(p.timer); p.resolve(d);
      };
      worker.onerror = (e) => { reject(new Error(e.message || "Python konnte nicht geladen werden.")); };
    });
    readyP.catch(() => { if (worker) worker.terminate(); worker = null; });
    return readyP;
  }

  function kill() {
    if (worker) worker.terminate();
    worker = null; readyP = null;
    for (const [, p] of pending) { clearTimeout(p.timer); p.resolve({ res: { ok: false, type: "Abgebrochen", msg: "" }, out: "" }); }
    pending.clear();
  }

  const PY = {};
  PY.loaded = false;
  PY.ensure = function () {
    if (!readyP) start();
    return readyP.then(() => { PY.loaded = true; });
  };

  // Ein Programm ausführen. inputs: Liste von Strings, echo: Eingaben in der Ausgabe zeigen
  PY.exec = async function (code, inputs, echo, check) {
    await PY.ensure();
    const id = ++seq;
    return new Promise((resolve) => {
      const onTimeout = () => {
        pending.delete(id);
        kill();
        resolve({ res: { ok: false, type: "Zeitlimit", msg: `Dein Programm lief länger als ${TIMEOUT / 1000} Sekunden und wurde gestoppt.` }, out: "" });
      };
      pending.set(id, { resolve, onTimeout, timer: setTimeout(onTimeout, TIMEOUT) });
      worker.postMessage({ id, code, inputs: inputs || [], echo: !!echo, check: check || null });
    });
  };
  PY.stop = kill;

  // Typografische Anführungszeichen (iPhone-Tastatur) in normale umwandeln
  const SMART = /[„“”‚‘’]/;
  PY.fixQuotes = (s) => s.replace(/[„“”]/g, '"').replace(/[‚‘’]/g, "'");

  // Ausführen mit automatischer Korrektur der Anführungszeichen
  PY.run = async function (code, inputs, echo, check) {
    let r = await PY.exec(code, inputs, echo, check);
    if (r.res && !r.res.ok && /SyntaxError/.test(r.res.type) && SMART.test(code)) {
      const r2 = await PY.exec(PY.fixQuotes(code), inputs, echo, check);
      r2.fixedQuotes = true;
      return r2;
    }
    return r;
  };

  // Fehlermeldungen auf Deutsch erklären
  const ERR = {
    SyntaxError: "Python versteht die Schreibweise nicht. Prüfe Klammern, Anführungszeichen und Doppelpunkte in dieser Zeile oder der Zeile davor.",
    IndentationError: "Die Einrückung stimmt nicht. Nach einer Zeile mit Doppelpunkt müssen die folgenden Zeilen gleich weit eingerückt sein (4 Leerzeichen).",
    TabError: "Tabs und Leerzeichen sind gemischt. Nutze nur Leerzeichen (die Tab-Taste im Editor setzt 4 Leerzeichen).",
    NameError: "Ein Name ist unbekannt. Tippfehler, falsche Groß-/Kleinschreibung oder die Variable wird benutzt, bevor sie angelegt ist?",
    TypeError: "Die Typen passen nicht zusammen, z. B. Text + Zahl. Wandle mit int(), float() oder str() um.",
    ValueError: "Ein Wert lässt sich nicht umwandeln, z. B. int(\"acht\") oder int(\"7.5\"). Für Kommazahlen nimm float().",
    ZeroDivisionError: "Es wird durch 0 geteilt.",
    EOFError: "input() hat keine Eingabe bekommen. Trage im Feld „Eingaben“ unter dem Editor eine Eingabe pro Zeile ein.",
    IndexError: "Ein Index liegt außerhalb der Liste. Denk daran: Python zählt ab 0.",
    KeyError: "Diesen Schlüssel gibt es im Dictionary nicht.",
    AttributeError: "Diese Methode oder Eigenschaft gibt es für diesen Typ nicht.",
    JSONDecodeError: "Der Text ist kein gültiges JSON. KI-Antworten enthalten oft zusätzlichen Text. Prüfe mit print(), was genau zurückkam, und fang den Fehler mit try/except ab.",
    ResponseError: "Die KI-Schnittstelle hat einen Fehler gemeldet. Status 404: Modell nicht vorhanden (am PC: ollama pull …). Status 503: Server ausgelastet, später noch einmal versuchen.",
    ConnectionError: "Keine Verbindung zur KI. Am PC: Läuft Ollama? (Symbol in der Taskleiste oder im Terminal ollama serve)",
    RequestError: "Die Anfrage ist unvollständig, z. B. fehlt model=\"…\".",
    LadeFehler: "Ein Zusatzpaket ließ sich nicht laden. Prüfe die Internetverbindung und versuch es noch einmal.",
    Zeitlimit: "Vermutlich eine Endlosschleife: Prüfe, ob sich die Bedingung deiner while-Schleife irgendwann ändert."
  };
  PY.explain = (type) => ERR[type] || "";

  // Ausgaben vergleichen: Zeilenende-Leerzeichen und Leerzeilen am Ende ignorieren
  PY.norm = (s) => String(s || "").replace(/\r/g, "").split("\n").map((l) => l.replace(/\s+$/, "")).join("\n").replace(/\n+$/, "");

  // Code gegen die Tests einer Übung prüfen
  PY.check = async function (code, ex) {
    for (const n of ex.need || []) {
      if (!new RegExp(n.re).test(code)) return { pass: false, kind: "need", msg: n.msg };
    }
    let fixed = false;
    for (let i = 0; i < ex.tests.length; i++) {
      const t = ex.tests[i];
      const r = await PY.run(code, t.in || [], false, t.check || null);
      if (r.fixedQuotes) { fixed = true; code = PY.fixQuotes(code); }
      if (!r.res.ok) return { pass: false, kind: "error", test: t, nr: i + 1, res: r.res, out: r.out, fixed };
      if (t.check) {
        if (!r.res.check) return { pass: false, kind: "check", test: t, nr: i + 1, msg: t.msg + (r.res.checkErr ? ` (${r.res.checkErr})` : ""), out: r.out, fixed };
      }
      if (t.out != null && PY.norm(r.out) !== PY.norm(t.out)) {
        return { pass: false, kind: "out", test: t, nr: i + 1, got: PY.norm(r.out), want: PY.norm(t.out), fixed };
      }
    }
    return { pass: true, count: ex.tests.length, fixed };
  };

  window.PY = PY;
})();

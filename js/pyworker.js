// Neuralworks – Python (Pyodide) in einem eigenen Hintergrund-Thread.
// So bleibt die App bedienbar, und Endlosschleifen lassen sich durch Beenden des Workers stoppen.
import { loadPyodide } from "../vendor/pyodide/pyodide.mjs";
import { DATEIEN } from "../data/dateien.mjs";

const SETUP = `
import builtins, traceback, os, shutil, warnings
# plt.show() zeigt in der App nichts an, Diagramme kommen automatisch unter die Ausgabe
warnings.filterwarnings("ignore", message="FigureCanvasAgg is non-interactive")
_nw_inputs = []
_nw_echo = True

def _nw_input(prompt=""):
    if not _nw_inputs:
        raise EOFError("input() wollte eine Eingabe, aber es sind keine (weiteren) Eingaben eingetragen.")
    v = _nw_inputs.pop(0)
    if _nw_echo:
        print(f"{prompt}{v}")
    return v

builtins.input = _nw_input

def _nw_err(e):
    line = None
    if isinstance(e, SyntaxError):
        line = e.lineno
        msg = e.msg
    else:
        for fr in traceback.extract_tb(e.__traceback__):
            if fr.filename == "<code>":
                line = fr.lineno
        msg = str(e)
    return {"ok": False, "type": type(e).__name__, "msg": msg, "line": line}

_nw_env = dict(os.environ)

def _nw_run(code, inputs, echo, check):
    global _nw_inputs, _nw_echo
    import sys
    _nw_inputs = list(inputs)
    _nw_echo = echo
    # Übungs-KI und dotenv bei jedem Lauf frisch laden (Übungs-Schalter zurücksetzen)
    for m in ("ollama", "dotenv"):
        sys.modules.pop(m, None)
    # Umgebungsvariablen aus früheren Läufen entfernen
    os.environ.clear()
    os.environ.update(_nw_env)
    g = {"__name__": "__main__"}
    # Jeder Lauf bekommt einen leeren Ordner, damit Dateien aus früheren Läufen nichts verfälschen
    os.chdir("/")
    shutil.rmtree("/nw", ignore_errors=True)
    os.makedirs("/nw")
    os.chdir("/nw")
    # Übungsdaten (erfundene Produktionsdaten) liegen bei jedem Lauf bereit
    for name, text in _nw_dateien.items():
        with open(name, "w", encoding="utf-8") as f:
            f.write(text)
    try:
        exec(compile(code, "<code>", "exec"), g)
    except SystemExit:
        pass
    except BaseException as e:
        _nw_figs()
        return _nw_err(e)
    if check:
        try:
            res = {"ok": True, "check": bool(eval(check, g))}
        except BaseException as e:
            res = {"ok": True, "check": False, "checkErr": f"{type(e).__name__}: {e}"}
        _nw_figs()
        return res
    return {"ok": True, "imgs": _nw_figs()}

def _nw_figs():
    import sys
    if "matplotlib.pyplot" not in sys.modules:
        return []
    import io, base64
    plt = sys.modules["matplotlib.pyplot"]
    out = []
    for n in plt.get_fignums():
        fig = plt.figure(n)
        titel = fig._suptitle.get_text() if fig._suptitle else ""
        if not titel:
            titel = " / ".join(a.get_title() for a in fig.axes if a.get_title())
        buf = io.BytesIO()
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            fig.savefig(buf, format="png", dpi=110, bbox_inches="tight")
        out.append({"png": base64.b64encode(buf.getvalue()).decode(), "titel": titel})
    plt.close("all")
    return out

def _nw_after_load():
    # Tabellen so ausgeben, dass sie auf ein Handy passen
    import pandas as pd
    pd.set_option("display.width", 72)
    pd.set_option("display.max_columns", 12)
`;

const MAX_OUT = 20000;
let out = "";
let cut = false;
const dec = new TextDecoder();

const ready = (async () => {
  const py = await loadPyodide({ indexURL: new URL("../vendor/pyodide/", import.meta.url).href });
  py.setStdout({ write: (buf) => { if (out.length < MAX_OUT) out += dec.decode(buf); else cut = true; return buf.length; } });
  py.setStderr({ write: (buf) => { if (out.length < MAX_OUT) out += dec.decode(buf); else cut = true; return buf.length; } });
  py.runPython("import os\nos.environ['MPLBACKEND'] = 'Agg'");
  py.globals.set("_nw_dateien", py.toPy(DATEIEN));
  // Übungs-KI (simuliert die Bibliothek ollama) und dotenv als Module bereitstellen
  const [ki, denv] = await Promise.all(["../data/uebungski.py", "../data/uebung_dotenv.py"].map((f) => fetch(new URL(f, import.meta.url)).then((r) => { if (!r.ok) throw new Error(f + " fehlt"); return r.text(); })));
  py.FS.mkdirTree("/nwlib");
  py.FS.writeFile("/nwlib/ollama.py", ki);
  py.FS.writeFile("/nwlib/dotenv.py", denv);
  py.runPython("import sys\nsys.path.insert(0, '/nwlib')");
  py.runPython(SETUP);
  return py;
})();

ready.then(() => postMessage({ type: "ready" }), (e) => postMessage({ type: "fail", msg: String(e && e.message || e) }));

self.onmessage = async (e) => {
  const { id, code, inputs, echo, check } = e.data;
  let py;
  try { py = await ready; } catch (err) { postMessage({ id, res: { ok: false, type: "LadeFehler", msg: String(err) }, out: "" }); return; }
  // Zusatzpakete (pandas, numpy, matplotlib) nur laden, wenn der Code sie importiert
  const want = [...new Set([...String(code).matchAll(/^\s*(?:import|from)\s+(pandas|numpy|matplotlib)\b/gm)].map((m) => m[1]))];
  const missing = want.filter((n) => !py.loadedPackages[n]);
  if (missing.length) {
    postMessage({ id, phase: "loading", pkgs: missing });
    try {
      await py.loadPackagesFromImports(code, { messageCallback: () => {}, errorCallback: () => {} });
      if (missing.includes("pandas")) py.runPython("_nw_after_load()");
    } catch (err) {
      postMessage({ id, res: { ok: false, type: "LadeFehler", msg: "Zusatzpaket konnte nicht geladen werden: " + String(err && err.message || err) }, out: "" });
      return;
    }
    postMessage({ id, phase: "loaded" });
  }
  out = ""; cut = false;
  const run = py.globals.get("_nw_run");
  const resPy = run(code, py.toPy(inputs || []), !!echo, check || null);
  const res = resPy.toJs({ dict_converter: Object.fromEntries });
  resPy.destroy(); run.destroy();
  postMessage({ id, res, out: cut ? out + "\n… (Ausgabe gekürzt)" : out });
};

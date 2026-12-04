// Neuralworks – Python (Pyodide) in einem eigenen Hintergrund-Thread.
// So bleibt die App bedienbar, und Endlosschleifen lassen sich durch Beenden des Workers stoppen.
import { loadPyodide } from "../vendor/pyodide/pyodide.mjs";

const SETUP = `
import builtins, traceback, os, shutil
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

def _nw_run(code, inputs, echo, check):
    global _nw_inputs, _nw_echo
    _nw_inputs = list(inputs)
    _nw_echo = echo
    g = {"__name__": "__main__"}
    # Jeder Lauf bekommt einen leeren Ordner, damit Dateien aus früheren Läufen nichts verfälschen
    os.chdir("/")
    shutil.rmtree("/nw", ignore_errors=True)
    os.makedirs("/nw")
    os.chdir("/nw")
    try:
        exec(compile(code, "<code>", "exec"), g)
    except SystemExit:
        pass
    except BaseException as e:
        return _nw_err(e)
    if check:
        try:
            return {"ok": True, "check": bool(eval(check, g))}
        except BaseException as e:
            return {"ok": True, "check": False, "checkErr": f"{type(e).__name__}: {e}"}
    return {"ok": True}
`;

const MAX_OUT = 20000;
let out = "";
let cut = false;
const dec = new TextDecoder();

const ready = (async () => {
  const py = await loadPyodide({ indexURL: new URL("../vendor/pyodide/", import.meta.url).href });
  py.setStdout({ write: (buf) => { if (out.length < MAX_OUT) out += dec.decode(buf); else cut = true; return buf.length; } });
  py.setStderr({ write: (buf) => { if (out.length < MAX_OUT) out += dec.decode(buf); else cut = true; return buf.length; } });
  py.runPython(SETUP);
  return py;
})();

ready.then(() => postMessage({ type: "ready" }), (e) => postMessage({ type: "fail", msg: String(e && e.message || e) }));

self.onmessage = async (e) => {
  const { id, code, inputs, echo, check } = e.data;
  let py;
  try { py = await ready; } catch (err) { postMessage({ id, res: { ok: false, type: "LadeFehler", msg: String(err) }, out: "" }); return; }
  out = ""; cut = false;
  const run = py.globals.get("_nw_run");
  const resPy = run(code, py.toPy(inputs || []), !!echo, check || null);
  const res = resPy.toJs({ dict_converter: Object.fromEntries });
  resPy.destroy(); run.destroy();
  postMessage({ id, res, out: cut ? out + "\n… (Ausgabe gekürzt)" : out });
};

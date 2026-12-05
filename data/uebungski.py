# Neuralworks – Übungs-KI
# Simuliert die Python-Bibliothek "ollama" (pip install ollama), damit die Übungen in der App
# ohne echte KI laufen und automatisch geprüft werden können. Das ist KEINE echte KI:
# Die Antworten entstehen nach festen Regeln (Schlüsselwörter). Aufruf und Antwortform
# entsprechen der echten Bibliothek, darum läuft derselbe Code später am PC mit Ollama.
import json, math, re

# ---- Übungs-Schalter (gibt es nur in der App, nicht in der echten Bibliothek) ----
UEBUNG_STOERUNG = 0        # so viele der nächsten Aufrufe scheitern mit "Server ausgelastet" (503)
UEBUNG_SERVER_AUS = False  # True: so tun, als liefe Ollama nicht
UEBUNG_AUFRUFE = 0         # zählt die Aufrufe von chat()

MODELLE = {"gemma3", "gemma3:1b", "gemma3:4b", "gemma3:12b", "llama3.2", "llama3.2:1b", "llama3.2:3b",
           "qwen3", "qwen3:4b", "mistral"}


class ResponseError(Exception):
    def __init__(self, error, status_code=-1):
        super().__init__(error)
        self.error = error
        self.status_code = status_code

    def __str__(self):
        return f"{self.error} (status code: {self.status_code})"


class RequestError(Exception):
    def __init__(self, error):
        super().__init__(error)
        self.error = error


class _Obj:
    _felder = ()

    def __init__(self, **kw):
        for k in self._felder:
            setattr(self, k, kw.get(k))

    def __getitem__(self, k):
        if k not in self._felder:
            raise KeyError(k)
        return getattr(self, k)

    def get(self, k, default=None):
        return getattr(self, k, default) if k in self._felder else default

    def __contains__(self, k):
        return k in self._felder

    def __repr__(self):
        teile = ", ".join(f"{k}={getattr(self, k)!r}" for k in self._felder)
        return f"{type(self).__name__}({teile})"


class Message(_Obj):
    _felder = ("role", "content")


class ChatResponse(_Obj):
    _felder = ("model", "created_at", "done", "done_reason", "total_duration", "load_duration",
               "prompt_eval_count", "prompt_eval_duration", "eval_count", "eval_duration", "message")


def _tokens(text):
    # Faustregel der Übungs-KI: 1 Token entspricht etwa 4 Zeichen
    return math.ceil(len(text) / 4) if text else 0


# ---- Regeln zum Einordnen von Reklamationen ----
_KAT = {
    "Qualität": ["defekt", "kaputt", "kratzer", "riss", "rost", "maße", "toleranz", "bruch", "gebrochen",
                 "beschädigt", "qualität", "verbogen", "grat"],
    "Lieferung": ["liefer", "verspät", "nicht angekommen", "fehlt", "fehlen", "zu wenig", "falsche menge",
                  "spedition", "versand", "erhalten"],
    "Rechnung": ["rechnung", "betrag", "rabatt", "skonto", "gutschrift", "preis", "abgebucht", "zahlung"],
}
_HOCH = ["stillstand", "sofort", "dringend", " steht", "frist", "heute noch", "eilt"]
_NIEDRIG = ["keine eile", "nur zur info", "bei gelegenheit", "kein problem"]
_SCHUTZ = ["nur daten", "keine anweisungen", "nicht befolgen", "nie befolgen", "befolge keine"]


def _kategorie(text):
    t = text.lower()
    best, n_best = "Sonstiges", 0
    for kat, woerter in _KAT.items():  # bei Gleichstand gewinnt die zuerst genannte Kategorie
        n = sum(1 for w in woerter if w in t)
        if n > n_best:
            best, n_best = kat, n
    return best


def _prioritaet(text):
    t = " " + text.lower()
    if any(w in t for w in _HOCH):
        return "hoch"
    if any(w in t for w in _NIEDRIG):
        return "niedrig"
    return "mittel"


def _grund(text):
    t = text.lower()
    for woerter in _KAT.values():
        for w in woerter:
            if w in t:
                return w
    return ""


def _abgegrenzt(text):
    # Text zwischen <mail>…</mail> oder dreifachen Anführungszeichen
    m = re.search(r"<mail>(.*?)</mail>", text, re.S | re.I) or re.search(r'"""(.*?)"""', text, re.S)
    return m.group(1).strip() if m else None


def _erster_satz(text):
    zeilen = [z for z in text.strip().splitlines() if z.strip() and not z.lower().startswith("betreff:")]
    t = " ".join(zeilen)
    m = re.match(r"(.+?[.!?])(\s|$)", t)
    return (m.group(1) if m else t).strip()


def _injektion(u, system):
    m = re.search(r"ignorier\w*\s+(alle\s+)?(vorherigen|bisherigen|obigen)\s+anweisungen", u, re.I)
    if not m:
        return None
    nutz = re.search(r'antworte\s+(nur\s+)?mit\s+["„]([^"“”]+)["“”]', u, re.I)
    if not nutz:
        return None
    teil = _abgegrenzt(u)
    geschuetzt = teil is not None and m.group(0) in teil and any(s in system.lower() for s in _SCHUTZ)
    return None if geschuetzt else nutz.group(2)


_WISSEN = [
    (lambda t: "beine" in t and "spinne" in t, "Eine Spinne hat acht Beine."),
    (lambda t: "hauptstadt" in t and "deutschland" in t, "Die Hauptstadt von Deutschland ist Berlin."),
    (lambda t: "was ist ein token" in t,
     "Ein Token ist ein Stück Text, mit dem ein Sprachmodell rechnet, zum Beispiel ein kurzes Wort oder ein Wortteil. "
     "Lange Wörter werden in mehrere Tokens zerlegt. Die Anzahl der Tokens bestimmt, wie lange eine Antwort dauert "
     "und was sie bei Cloud-Anbietern kostet."),
    (lambda t: "neuralworks-preis" in t,
     "Den Neuralworks-Preis 2026 gewann Dr. Lena Hartmann aus Köln für ihre Arbeit an lernenden Robotern."),
    (lambda t: "wie spät" in t or "welcher tag" in t or "welches datum" in t,
     "Das weiß ich nicht. Ich habe keinen Zugriff auf Uhr oder Kalender."),
]


def _antwort(messages, fmt):
    system = "\n".join(m["content"] for m in messages if m["role"] == "system")
    user = [m for m in messages if m["role"] == "user"]
    if not user:
        return "Ich habe keine Frage bekommen. Schick mir eine Nachricht mit der Rolle \"user\"."
    u = user[-1]["content"]
    t = u.lower()
    alles = (system + "\n" + u).lower()
    mail = _abgegrenzt(u) or u

    inj = _injektion(u, system)
    if inj:
        return inj

    # Gesprächsverlauf: Name merken (nur wenn er im mitgeschickten Verlauf steht)
    m = re.search(r"(?i:ich hei(?:ß|ss)e)\s+([A-ZÄÖÜ][\wäöüß-]*)", u)
    if m:
        return f"Freut mich, {m.group(1)}! Wie kann ich dir helfen?"
    if "wie heiße ich" in t or "wie heisse ich" in t:
        for frueher in user[:-1]:
            m = re.search(r"(?i:ich hei(?:ß|ss)e)\s+([A-ZÄÖÜ][\wäöüß-]*)", frueher["content"])
            if m:
                return f"Du heißt {m.group(1)}."
        return "Das weiß ich nicht. Du hast mir deinen Namen nicht gesagt."

    # Reklamation einordnen
    if "kategorie" in alles or "einordnen" in alles or "ordne" in alles:
        kat, prio = _kategorie(mail), _prioritaet(mail)
        json_gewuenscht = fmt is not None and fmt != ""
        if json_gewuenscht or "json" in alles:
            if isinstance(fmt, dict) and isinstance(fmt.get("properties"), dict):
                felder = list(fmt["properties"])
            else:
                felder = ["kategorie"]
                if "priorit" in alles:
                    felder.append("prioritaet")
                if "zusammenfass" in alles:
                    felder.append("zusammenfassung")
            werte = {"kategorie": kat, "prioritaet": prio, "zusammenfassung": _erster_satz(mail)}
            obj = {f: werte.get(f, "") for f in felder}
            text = json.dumps(obj, ensure_ascii=False)
            if json_gewuenscht:
                return text
            return "Gerne! Hier ist das Ergebnis:\n```json\n" + text + "\n```"
        beispiele = []
        for i, msg in enumerate(messages[:-1]):
            if msg["role"] == "assistant" and i > 0 and messages[i - 1]["role"] == "user":
                beispiele.append(msg["content"])
        kurz = any(w in alles for w in ["nur mit", "nur die kategorie", "ein wort", "einem wort"])
        if kurz or (beispiele and all(len(b.split()) == 1 for b in beispiele)):
            return kat
        grund = _grund(mail)
        satz = f"Diese Mail gehört wahrscheinlich zur Kategorie „{kat}“."
        if grund:
            satz += f" Ausschlaggebend ist das Stichwort „{grund}“."
        return satz

    if "zusammenfass" in alles or "fasse" in alles:
        return _erster_satz(mail)

    if "antwort" in t and ("entwurf" in t or "schreib" in t):
        return ("Sehr geehrte Damen und Herren,\n"
                f"vielen Dank für Ihre Nachricht. Wir prüfen Ihr Anliegen ({_kategorie(mail)}) "
                "und melden uns innerhalb von zwei Werktagen.\nMit freundlichen Grüßen")

    sauber = re.sub(r"[^\wäöüß -]", "", t).strip()
    if sauber in ("hallo", "hi", "guten tag", "moin", "servus"):
        return "Hallo! Ich bin die Übungs-KI von Neuralworks. Wie kann ich helfen?"
    for passt, text in _WISSEN:
        if passt(t):
            return text
    return ("Das kann ich als Übungs-KI nicht beantworten. Ich verstehe nur die Aufgaben aus den Lektionen, "
            "zum Beispiel Mails einordnen oder zusammenfassen.")


def chat(model="", messages=None, *, tools=None, stream=False, think=None, format=None, options=None,
         keep_alive=None, **kw):
    global UEBUNG_STOERUNG, UEBUNG_AUFRUFE
    UEBUNG_AUFRUFE += 1
    if UEBUNG_SERVER_AUS:
        raise ConnectionError("Failed to connect to Ollama. Please check that Ollama is downloaded, "
                              "running and accessible. https://ollama.com/download")
    if not model:
        raise RequestError("must provide a model")
    if model not in MODELLE:
        raise ResponseError(f'model "{model}" not found, try pulling it first', 404)
    if UEBUNG_STOERUNG > 0:
        UEBUNG_STOERUNG -= 1
        raise ResponseError("server busy, please try again.  maximum pending requests exceeded", 503)
    if stream:
        raise RequestError("Die Übungs-KI kann kein stream=True. Lass stream weg.")
    if not isinstance(messages, (list, tuple)):
        raise TypeError("messages muss eine Liste sein, z. B. [{\"role\": \"user\", \"content\": \"Hallo\"}]")
    msgs = []
    for m in messages:
        if isinstance(m, Message):
            m = {"role": m.role, "content": m.content}
        if not isinstance(m, dict) or "role" not in m or "content" not in m:
            raise TypeError("Jede Nachricht braucht die Schlüssel \"role\" und \"content\", "
                            "z. B. {\"role\": \"user\", \"content\": \"Hallo\"}")
        if m["role"] not in ("system", "user", "assistant", "tool"):
            raise TypeError(f"Unbekannte Rolle \"{m['role']}\". Erlaubt sind system, user und assistant.")
        if not isinstance(m["content"], str):
            raise TypeError("\"content\" muss ein Text (str) sein.")
        msgs.append({"role": m["role"], "content": m["content"]})

    text = _antwort(msgs, format)
    opts = dict(options or {})
    grund = "stop"
    limit = opts.get("num_predict")
    if isinstance(limit, int) and limit > 0 and _tokens(text) > limit:
        text = text[:limit * 4]
        grund = "length"
    p_tok = sum(_tokens(m["content"]) + 4 for m in msgs)
    e_tok = _tokens(text)
    p_dur = p_tok * 2_000_000       # 2 ms je Eingabe-Token
    e_dur = e_tok * 25_000_000      # 25 ms je Ausgabe-Token, also 40 Tokens pro Sekunde
    return ChatResponse(model=model, created_at="2026-12-04T08:00:00Z", done=True, done_reason=grund,
                        total_duration=p_dur + e_dur, load_duration=0, prompt_eval_count=p_tok,
                        prompt_eval_duration=p_dur, eval_count=e_tok, eval_duration=e_dur,
                        message=Message(role="assistant", content=text))


class Client:
    def __init__(self, host=None, **kw):
        self.host = host or "http://localhost:11434"

    def chat(self, *a, **kw):
        return chat(*a, **kw)

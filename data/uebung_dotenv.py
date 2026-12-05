# Neuralworks – vereinfachte Nachbildung von python-dotenv (pip install python-dotenv)
# Liest Zeilen der Form NAME=WERT aus einer .env-Datei in die Umgebungsvariablen.
import os


def load_dotenv(dotenv_path=".env", override=False, **kw):
    try:
        with open(dotenv_path or ".env", encoding="utf-8") as f:
            zeilen = f.read().splitlines()
    except FileNotFoundError:
        return False
    for z in zeilen:
        z = z.strip()
        if not z or z.startswith("#") or "=" not in z:
            continue
        name, wert = z.split("=", 1)
        name, wert = name.strip(), wert.strip().strip('"').strip("'")
        if override or name not in os.environ:
            os.environ[name] = wert
    return True

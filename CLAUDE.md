# Neuralworks

Lern-App zum KI-Spezialisten: Python ab null, Python läuft im Browser (Pyodide). Live: https://nico9399.github.io/neuralworks/
Allgemeine Regeln stehen in der CLAUDE.md im Ordner darüber (falls vorhanden). Funktionen, Aufbau und offene Punkte: README.md (zuerst dort lesen).

## Wichtig beim Ändern
- Lektionen: `data/s0.js`, `s0b.js`, `s1.js`, `s1b.js`, `s2.js`. `s1b`, `s2`, `s3` werden von `tools/gen_*.py` erzeugt: im Skript ändern und neu erzeugen, nicht die erzeugte Datei.
- Neue Schritte in bestehenden Lektionen verschieben den Fortschritt: Eintrag in `MIGRATIONS` in `js/app.js` nötig.
- `sw.js`: Cache `neuralworks-vNN` bei jeder Änderung hochzählen. Pyodide hat einen eigenen Cache, nicht anfassen.
- Lokal nur über Webserver testen, nicht als Datei (Python läuft in einem Web Worker).

## Inhalte
- Beispiele aus Alltag und Produktion, eine neue Sache pro Lektion.
- Quiz: 5 Aussagen, 1–4 richtig, jede mit Begründung. Falschantworten plausibel.

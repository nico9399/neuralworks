# Neuralworks

Lern-App für den Weg zum **KI-Spezialisten für Unternehmen**: Python ab null, KI-Anwendungen bauen, KI im Betrieb einführen. Jede Stufe endet mit einem Praxisprojekt fürs eigene Portfolio. Python läuft direkt in der App, ohne Installation und nach dem ersten Laden auch offline.

**Live:** https://nico9399.github.io/neuralworks/

## Was die App kann (Version 0.4)

1. **Lernpfad mit 8 Stufen** (Python-Start bis Meisterstück). Stufe 1 ist komplett: 15 Lektionen von print() bis Dateien, mit dem Projekt „Schicht- und Überstunden-Rechner“ (Lektion 14 und 15). Stufe 2 „Daten mit Python“ ist komplett: 12 Lektionen zu pandas, CSV, Bereinigen, SQL mit sqlite3 und Diagrammen mit matplotlib, mit dem Projekt „Produktionsbericht“. Stufe 3 „KI-Modelle per Schnittstelle“ ist komplett: 12 Lektionen zu Tokens, JSON, Anfragen mit der Bibliothek ollama, Prompts, strukturierten Antworten, Fehlern, Kosten, Massenverarbeitung und Datenschutz, mit dem Projekt „Reklamationen einordnen“ (am PC kostenlos mit Ollama).
2. **Übungs-KI**: simuliert die Python-Bibliothek `ollama` (gleicher Aufruf, gleiche Antwortform, feste Regeln statt echter KI). So sind KI-Übungen automatisch prüfbar, kostenlos und ohne API-Schlüssel. Derselbe Code läuft am PC mit echtem Ollama.
3. **Python im Browser** (Pyodide) mit pandas, numpy und matplotlib (werden erst beim ersten Import nachgeladen, Diagramme erscheinen als Bild) und Editor: Zeilennummern, automatische Einrückung, Tastenleiste für Sonderzeichen am Handy.
4. **Automatische Prüfung** jeder Übung mit Testeingaben. Fehlermeldungen werden auf Deutsch erklärt, die Fehlerzeile wird markiert.
5. **Tipps in 3 Stufen** und eine **Lösung mit Erklärung jeder Zeile**.
6. **Quiz** mit 5 Aussagen, davon 1 bis 4 richtig, jede Aussage mit Begründung.
7. **Wiederholen**: Quizfragen kommen nach 1, 3, 7, 21 und 60 Tagen wieder.
8. **Wochenziel** mit gemessener aktiver Lernzeit.
9. **Spielwiese** zum freien Ausprobieren.
10. **Sicherung** als JSON-Datei (Teilen-Menü am iPhone), Laden einer Sicherung.

Kein Login, keine Datenbank, keine Werbung. Alle Daten liegen im Browser (localStorage, Schlüssel `neuralworks-v1`).

## Starten

- Online: Adresse oben öffnen. Am iPhone in Safari „Teilen → Zum Home-Bildschirm“.
- Lokal: im Ordner `python3 -m http.server 8000` ausführen und `http://localhost:8000` öffnen. Direkt als Datei (`file://`) geht es nicht, weil Python in einem Web Worker läuft.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `index.html`, `styles.css` | Seite und Design (hell/dunkel automatisch) |
| `js/app.js` | App-Logik: Start, Lernpfad, Lektionen, Quiz, Wiederholen, Mehr |
| `js/py.js` | Python starten, ausführen, prüfen, Fehler erklären |
| `js/pyworker.js` | Pyodide im Hintergrund-Thread (Endlosschleifen werden nach 6 s gestoppt) |
| `data/stufen.js` | Die 8 Stufen |
| `data/s1.js` | Stufe 1, Lektionen 1 bis 3 |
| `data/s2.js` | Stufe 2, Lektionen 1 bis 12 (pandas, SQL, Diagramme, Projekt) |
| `data/dateien.mjs` | Erfundene Übungsdaten (produktion.csv, maschinen.csv, rohdaten.csv), liegen bei jedem Lauf im Übungsordner |
| `data/produktion.csv` | Dieselben Produktionsdaten zum Herunterladen fürs PC-Projekt |
| `data/s3.js` | Stufe 3, Lektionen 1 bis 12 (KI per Schnittstelle, Projekt Reklamationen) |
| `data/uebungski.py`, `data/uebung_dotenv.py` | Übungs-KI (Ersatz für `ollama`) und vereinfachtes `dotenv`, werden im Worker als Module bereitgestellt |
| `data/reklamationen.csv` | Erfundene Reklamations-Mails zum Herunterladen fürs PC-Projekt |
| `data/s1b.js` | Stufe 1, Lektionen 4 bis 15 (Schleifen, Listen, Funktionen, Texte, Dictionaries, try, Module, Dateien, Projekt) |
| `sw.js` | Offline-Cache. **Bei jeder Änderung `CACHE` hochzählen.** |
| `vendor/pyodide/` | Pyodide 314.0.8, ca. 13,5 MB, wird erst beim ersten Ausführen geladen. Dazu die Pakete pandas, numpy, matplotlib und ihre Abhängigkeiten (ca. 16,6 MB), geladen nur bei `import` |

### Übungen schreiben

Eine Übung (`t: "code"`) hat Aufgabe, Startcode, Tests (`in` = Eingaben, `out` = erwartete Ausgabe oder `check` = Python-Ausdruck), optional `need` (Pflicht-Schreibweise), 3 Tipps, Lösung und für **jede Lösungszeile** eine Erklärung. Quizfragen haben immer 5 Aussagen mit 1 bis 4 richtigen, alle ähnlich lang, ohne Signalwörter nur bei falschen Aussagen.

## Offen

1. Logo und App-Symbol über Canva (das jetzige Symbol ist ein Platzhalter)
2. Portfolio-Export (Projekt als Datei mit README für GitHub)
3. Fallstudien „KI im Betrieb“, Zertifikats-Training, Stand-Datum je Lektion
4. Stufen 4 bis 8

## Lizenzen

- Pyodide 314.0.8: Mozilla Public License 2.0, siehe `vendor/pyodide/LICENSE-HINWEIS.txt`
- Schrift Bricolage Grotesque: SIL Open Font License 1.1

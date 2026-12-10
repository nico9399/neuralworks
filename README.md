# Neuralworks

Lern-App für den Weg zum **KI-Spezialisten für Unternehmen**: Python ab null, KI-Anwendungen bauen, KI im Betrieb einführen. Jede Stufe endet mit einem Praxisprojekt fürs eigene Portfolio. Python läuft direkt in der App, ohne Installation und nach dem ersten Laden auch offline.

**Live:** https://nico9399.github.io/neuralworks/

## Was die App kann (Version 0.5)

1. **Stufe 0 „Erste Schritte“** für echte Anfänger ohne Vorwissen: eine neue Sache pro Lektion, Beispiele aus Alltag und Produktion, viele Mini-Übungen. Lektion 1 bis 9: Programm als Arbeitsanweisung, print, Fehler lesen, Rechnen, Variablen, Text oder Zahl, input, if/else und das Mini-Projekt „Soll/Ist-Rechner“. Danach 5 Brücken-Lektionen zu Stufe 1 (Datei `data/s0b.js`): Vergleichen (True/False, ==, !=), mehrere Fälle mit elif, Schleife mit for/range, Listen mit len/sum und das Mini-Projekt „Schichtzettel“. Dazu zwei Wiederholungen ohne neuen Stoff mit gemischten Übungen: eine nach Lektion 5 und eine Abschlussprüfung ganz am Ende.
2. **Leichte Übungsarten**: „Was kommt raus?“ antippen, Lücke füllen, Zeilen in die richtige Reihenfolge bringen, Fehler finden (falsche Zeile antippen, mit Erklärung). Jeweils mit Tipps und Lösung zum Aufklappen.
3. **Wörterbuch**: unterstrichene Fachwörter antippen, Erklärung erscheint. Alle Wörter unter Mehr → Wörterbuch.
   **Spickzettel**: Am Ende jeder Lektion aus Stufe 0 eine Karte mit dem Wichtigsten (Merksätze, Beispiel, häufigster Fehler). Alle Spickzettel gesammelt unter Mehr → Spickzettel.
4. **Lernpfad mit 8 Stufen** (Python-Start bis Meisterstück). Stufe 1 ist komplett: 15 Lektionen von print() bis Dateien, mit dem Projekt „Schicht- und Überstunden-Rechner“ (Lektion 14 und 15). Stufe 2 „Daten mit Python“ ist komplett: 12 Lektionen zu pandas, CSV, Bereinigen, SQL mit sqlite3 und Diagrammen mit matplotlib, mit dem Projekt „Produktionsbericht“.
5. **Python im Browser** (Pyodide) mit pandas, numpy und matplotlib (werden erst beim ersten Import nachgeladen, Diagramme erscheinen als Bild) und Editor: Zeilennummern, automatische Einrückung, Tastenleiste für Sonderzeichen am Handy.
6. **Automatische Prüfung** jeder Übung mit Testeingaben. Fehlermeldungen werden auf Deutsch erklärt, die Fehlerzeile wird markiert.
7. **Tipps in 3 Stufen** und eine **Lösung mit Erklärung jeder Zeile**.
8. **Quiz** mit 5 Aussagen, davon 1 bis 4 richtig, jede Aussage mit Begründung.
9. **Wiederholen**: Quizfragen und die leichten Übungen (antippen, Lücke, Reihenfolge) kommen nach 1, 3, 7, 21 und 60 Tagen wieder. Richtig zählt nur der erste Versuch ohne Lösung, sonst kommt die Karte am nächsten Tag wieder.
10. **Wochenziel** mit gemessener aktiver Lernzeit.
11. **Spielwiese** zum freien Ausprobieren.
12. **Sicherung** als JSON-Datei (Teilen-Menü am iPhone), Laden einer Sicherung.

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
| `data/stufen.js` | Stufe 0 und die 8 Stufen |
| `data/s0.js` | Stufe 0, Lektionen 1 bis 9 plus Wiederholung und Abschlussprüfung |
| `data/s0b.js` | Stufe 0, Brücken-Lektionen zu Stufe 1 (Vergleichen, elif, Schleife, Listen, Mini-Projekt Schichtzettel), werden vor der Abschlussprüfung eingefügt |
| `data/glossar.js` | Wörterbuch (Fachwörter einfach erklärt) |
| `data/spick.js` | Spickzettel je Lektion (`merke`, `code`, `out`, `fehler`; Text in Backticks wird als Code angezeigt) |
| `data/s1.js` | Stufe 1, Lektionen 1 bis 3 |
| `data/s2.js` | Stufe 2, Lektionen 1 bis 12 (pandas, SQL, Diagramme, Projekt) |
| `data/dateien.mjs` | Erfundene Übungsdaten (produktion.csv, maschinen.csv, rohdaten.csv), liegen bei jedem Lauf im Übungsordner |
| `data/produktion.csv` | Dieselben Produktionsdaten zum Herunterladen fürs PC-Projekt |
| `data/s1b.js` | Stufe 1, Lektionen 4 bis 15 (Schleifen, Listen, Funktionen, Texte, Dictionaries, try, Module, Dateien, Projekt) |
| `tools/gen_*.py` | Hilfsskripte, die `data/s1b.js`, `data/s2.js`, `data/s3.js` und die Übungsdaten erzeugen (nur am PC, nicht Teil der App). Aufruf im Repo-Ordner, z. B. `python3 tools/gen_s3.py` |
| `sw.js` | Offline-Cache. **Bei jeder Änderung `CACHE` hochzählen.** |
| `vendor/pyodide/` | Pyodide 314.0.8, ca. 13,5 MB, wird erst beim ersten Ausführen geladen. Dazu die Pakete pandas, numpy, matplotlib und ihre Abhängigkeiten (ca. 16,6 MB), geladen nur bei `import` |

### Übungen schreiben

Eine Übung (`t: "code"`) hat Aufgabe, Startcode, Tests (`in` = Eingaben, `out` = erwartete Ausgabe oder `check` = Python-Ausdruck), optional `need` (Pflicht-Schreibweise), 3 Tipps, Lösung und für **jede Lösungszeile** eine Erklärung. Quizfragen haben immer 5 Aussagen mit 1 bis 4 richtigen, alle ähnlich lang, ohne Signalwörter nur bei falschen Aussagen.

Leichte Übungsarten (Stufe 0): `pick` (eine richtige Antwort antippen, `opts` = [Text, richtig?, Erklärung]), `gap` (Code mit `___`, `answers` = erlaubte Antworten je Lücke, typografische Anführungszeichen zählen mit), `order` (`lines` in richtiger Reihenfolge, die App mischt sie), `find` (Fehler finden: `lines`, `bad` = Nummer der falschen Zeile ab 0, `fix` = richtige Zeile, `why` = Erklärung, optional `ok` = Erklärungen für richtige Zeilen). Neue Schritte in bestehenden Lektionen verschieben die Schrittnummern: dafür in `js/app.js` einen Eintrag in `MIGRATIONS` anlegen. Eine Lektion mit `wdh: true` ist eine Wiederholung: Sie bekommt im Lernpfad keine eigene Nummer, sondern ein Karten-Symbol. Fachwörter im Text: `<button class="gl" data-g="schluessel">Wort</button>` mit Eintrag in `data/glossar.js`.

## Offen

1. Stufe 1 vereinfachen: VBA-, C#- und Excel-Vergleiche raus, Lektionen 1 bis 3 als Wiederholung, mehr Mini-Übungen
2. Logo und App-Symbol über Canva (das jetzige Symbol ist ein Platzhalter)
3. Portfolio-Export (Projekt als Datei mit README für GitHub)
4. Fallstudien „KI im Betrieb“, Zertifikats-Training, Stand-Datum je Lektion
5. Stufen 3 bis 8 (Stufe 3 liegt als Pull Request bereit, pausiert)
6. Spickzettel für Stufe 1 und 2 (bisher nur Stufe 0)

## Lizenzen

- Pyodide 314.0.8: Mozilla Public License 2.0, siehe `vendor/pyodide/LICENSE-HINWEIS.txt`
- Schrift Bricolage Grotesque: SIL Open Font License 1.1

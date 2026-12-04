// Neuralworks – Stufe 1: Python-Start (erste Lektionen)
// Schritt-Typen: text, code (Übung mit automatischer Prüfung), quiz (5 Aussagen, 1–4 richtig)
window.NW = window.NW || {};
NW.LEKTIONEN = NW.LEKTIONEN || {};
NW.LEKTIONEN.s1 = [
  {
    id: "s1-l1", titel: "Hallo Python", min: 20,
    schritte: [
      { t: "text", h: "Warum Python?",
        html: `<p>Fast alle KI-Werkzeuge werden mit Python gesteuert: Datenauswertung, Machine Learning und der Zugriff auf Sprachmodelle wie Claude oder ChatGPT. Wer Firmen auf KI umstellen will, muss Python nicht perfekt können, aber lesen und anpassen können.</p>
<p>Du kennst schon VBA und lernst im Studium C#. Python ist kürzer: keine Semikolons, kein <code>Dim</code>, keine geschweiften Klammern.</p>
<table class="cmp"><tr><th>Sprache</th><th>Text ausgeben</th></tr>
<tr><td>VBA</td><td><code>Debug.Print "Hallo"</code></td></tr>
<tr><td>C#</td><td><code>Console.WriteLine("Hallo");</code></td></tr>
<tr><td>Python</td><td><code>print("Hallo")</code></td></tr></table>` },
      { t: "text", h: "So funktioniert der Editor",
        html: `<p>In jeder Übung steht oben die Aufgabe, darunter der Editor. Mit <b>Ausführen</b> startet dein Code, mit <b>Prüfen</b> testet die App, ob er die Aufgabe löst.</p>
<p>Am Handy hilft dir die Tastenleiste über der Tastatur mit Zeichen wie <code>:</code>, <code>(</code> und <code>"</code>. Python läuft direkt in der App, beim ersten Mal wird es einmalig geladen (ca. 14 MB, am besten im WLAN).</p>` },
      { t: "code", h: "Deine erste Ausgabe",
        task: `<p>Gib genau diese zwei Zeilen aus:</p><pre class="out">Hallo Neuralworks!
Ich lerne Python.</pre>`,
        starter: `# Zeilen mit # sind Kommentare, Python ignoriert sie.\nprint("Hallo Neuralworks!")\n`,
        tests: [{ in: [], out: "Hallo Neuralworks!\nIch lerne Python." }],
        hints: [
          "Jede Zeile der Ausgabe braucht ein eigenes print().",
          "Der Text steht in Anführungszeichen innerhalb der Klammern.",
          "Ergänze unter der vorhandenen Zeile: print(\"Ich lerne Python.\")"
        ],
        solution: `print("Hallo Neuralworks!")\nprint("Ich lerne Python.")`,
        explain: [
          "print(...) gibt den Inhalt der Klammern aus. Der Text in Anführungszeichen heißt String. Ausgegeben wird er ohne die Anführungszeichen.",
          "Ein zweites print() beginnt automatisch in einer neuen Zeile."
        ] },
      { t: "text", h: "Mehrere Werte und Kommentare",
        html: `<p><code>print</code> kann mehrere Werte ausgeben. Ein Komma trennt sie, und in der Ausgabe steht dann ein Leerzeichen dazwischen:</p>
<pre><code>print("Schicht", 2, "beginnt")</code></pre><pre class="out">Schicht 2 beginnt</pre>
<p>Strings dürfen in <code>"doppelten"</code> oder <code>'einfachen'</code> Anführungszeichen stehen, Anfang und Ende müssen aber gleich sein. Alles hinter <code>#</code> ist bis zum Zeilenende ein Kommentar.</p>` },
      { t: "code", h: "Fehler finden",
        task: `<p>Dieses Programm hat einen Fehler. Klick zuerst auf <b>Ausführen</b> und lies die Fehlermeldung. Repariere es dann, sodass es ausgibt:</p><pre class="out">Schichtbeginn: 6 Uhr
Pause: 9 Uhr</pre>`,
        starter: `print("Schichtbeginn: 6 Uhr)\nprint("Pause: 9 Uhr")\n`,
        tests: [{ in: [], out: "Schichtbeginn: 6 Uhr\nPause: 9 Uhr" }],
        hints: [
          "Die Fehlermeldung nennt Zeile 1. Schau dir die Anführungszeichen an.",
          "Ein String braucht ein Anführungszeichen am Anfang und eines am Ende.",
          "Hinter 6 Uhr fehlt das schließende \" vor der Klammer."
        ],
        solution: `print("Schichtbeginn: 6 Uhr")\nprint("Pause: 9 Uhr")`,
        explain: [
          "Das schließende Anführungszeichen vor ) beendet den String. Ohne es liest Python bis zum Zeilenende weiter und meldet einen SyntaxError.",
          "Diese Zeile war schon richtig."
        ] },
      { t: "quiz", q: "Welche Aussagen zu print() und Strings stimmen?",
        opts: [
          ["print(\"Hallo\") gibt Hallo ohne Anführungszeichen aus.", true, "Die Anführungszeichen markieren nur, wo der String beginnt und endet."],
          ["Eine Zeile mit print braucht am Ende ein Semikolon wie in C#.", false, "Python beendet eine Anweisung mit dem Zeilenende. Ein Semikolon ist erlaubt, aber nicht nötig und unüblich."],
          ["print(\"A\", \"B\") gibt A und B mit einem Leerzeichen dazwischen aus.", true, "Werte, die durch Komma getrennt sind, werden mit einem Leerzeichen ausgegeben."],
          ["Strings dürfen in einfachen oder doppelten Anführungszeichen stehen.", true, "'Text' und \"Text\" sind gleichwertig, solange Anfang und Ende zusammenpassen."],
          ["Ein # beginnt einen Kommentar, der bis zum nächsten # reicht.", false, "Ein Kommentar reicht immer bis zum Ende der Zeile, ein zweites # beendet ihn nicht."]
        ] }
    ]
  },
  {
    id: "s1-l2", titel: "Variablen, Rechnen, Eingaben", min: 30,
    schritte: [
      { t: "text", h: "Variablen ohne Dim",
        html: `<p>Eine Variable entsteht in Python, sobald du ihr einen Wert gibst. Den Typ erkennt Python selbst:</p>
<pre><code>stunden = 8        # int: ganze Zahl
lohn = 17.5        # float: Kommazahl, mit Punkt!
name = "Frühschicht"  # str: Text</code></pre>
<table class="cmp"><tr><th>VBA</th><th>Python</th></tr>
<tr><td><code>Dim stunden As Integer<br>stunden = 8</code></td><td><code>stunden = 8</code></td></tr></table>
<p>Groß- und Kleinschreibung zählt: <code>Lohn</code> und <code>lohn</code> sind zwei verschiedene Variablen.</p>` },
      { t: "text", h: "Rechnen und f-Strings",
        html: `<table class="cmp"><tr><th>Zeichen</th><th>Bedeutung</th><th>Beispiel</th></tr>
<tr><td><code>+ - *</code></td><td>Plus, Minus, Mal</td><td><code>3 * 4</code> → 12</td></tr>
<tr><td><code>/</code></td><td>Teilen, Ergebnis immer float</td><td><code>6 / 2</code> → 3.0</td></tr>
<tr><td><code>//</code></td><td>ganzzahlig teilen</td><td><code>7 // 2</code> → 3</td></tr>
<tr><td><code>%</code></td><td>Rest beim Teilen</td><td><code>7 % 2</code> → 1</td></tr>
<tr><td><code>**</code></td><td>Hoch</td><td><code>2 ** 3</code> → 8</td></tr></table>
<p>Ein <b>f-String</b> setzt Werte in Text ein. Vor das Anführungszeichen kommt ein <code>f</code>, die Variable steht in geschweiften Klammern:</p>
<pre><code>stunden = 8
print(f"Heute: {stunden} Stunden")</code></pre><pre class="out">Heute: 8 Stunden</pre>
<p>In VBA hättest du dafür <code>"Heute: " &amp; stunden &amp; " Stunden"</code> geschrieben.</p>` },
      { t: "code", h: "Verdienst einer Schicht",
        task: `<p>Berechne den Verdienst aus <code>stunden</code> und <code>lohn</code>, speichere ihn in der Variable <code>verdienst</code> und gib aus:</p><pre class="out">Verdienst: 126.0 €</pre>`,
        starter: `stunden = 7.5\nlohn = 16.8\n# Berechne hier verdienst\n\n# Gib den Verdienst mit einem f-String aus\n`,
        tests: [
          { in: [], check: "abs(verdienst - 126) < 0.001", msg: "Die Variable verdienst sollte 7.5 × 16.8 = 126 enthalten." },
          { in: [], out: "Verdienst: 126.0 €" }
        ],
        need: [{ re: "f[\"']", msg: "Nutze für die Ausgabe einen f-String, also f\"...\"." }],
        hints: [
          "Verdienst ist Stunden mal Lohn. Das Malzeichen ist *.",
          "Schreib: verdienst = stunden * lohn",
          "Für die Ausgabe: print(f\"Verdienst: {verdienst} €\")"
        ],
        solution: `stunden = 7.5\nlohn = 16.8\nverdienst = stunden * lohn\nprint(f"Verdienst: {verdienst} €")`,
        explain: [
          "stunden bekommt den Wert 7.5. Weil ein Punkt drin ist, ist es ein float.",
          "lohn bekommt 16.8, ebenfalls ein float.",
          "Python rechnet 7.5 * 16.8 und speichert das Ergebnis 126.0 in verdienst.",
          "Das f vor dem String sorgt dafür, dass {verdienst} durch den Wert ersetzt wird."
        ] },
      { t: "text", h: "Eingaben mit input()",
        html: `<p><code>input()</code> liest eine Eingabe. Das Ergebnis ist <b>immer ein String</b>, auch wenn du eine Zahl eintippst. Zum Rechnen wandelst du es um:</p>
<pre><code>teile = int(input("Teile: "))      # ganze Zahl
gewicht = float(input("Gewicht: ")) # Kommazahl</code></pre>
<p>In dieser App trägst du Eingaben im Feld <b>Eingaben</b> unter dem Editor ein, eine pro Zeile. Beim Prüfen setzt die App eigene Testwerte ein.</p>
<p>Vorsicht: <code>"5" + 1</code> ergibt einen <code>TypeError</code>, weil Text und Zahl nicht addiert werden können. <code>round(3.14159, 2)</code> rundet auf 3.14.</p>` },
      { t: "code", h: "Ausschussquote",
        task: `<p>Lies zwei ganze Zahlen ein: zuerst die guten Teile, dann den Ausschuss. Berechne den Anteil des Ausschusses an allen Teilen in Prozent, gerundet auf 1 Nachkommastelle.</p><p>Bei 190 guten Teilen und 10 Ausschuss:</p><pre class="out">Ausschussquote: 5.0 %</pre>`,
        starter: `gut = int(input("Gute Teile: "))\n# Lies den Ausschuss ein\n\n# Berechne die Quote und gib sie aus\n`,
        inputs: "190\n10",
        tests: [
          { in: ["190", "10"], out: "Ausschussquote: 5.0 %" },
          { in: ["347", "13"], out: "Ausschussquote: 3.6 %" },
          { in: ["50", "0"], out: "Ausschussquote: 0.0 %" }
        ],
        hints: [
          "Die Quote ist Ausschuss geteilt durch alle Teile, mal 100. Alle Teile sind gut + ausschuss.",
          "Achte auf Klammern: ausschuss / (gut + ausschuss) * 100",
          "Runden: quote = round(ausschuss / (gut + ausschuss) * 100, 1)"
        ],
        solution: `gut = int(input("Gute Teile: "))\nausschuss = int(input("Ausschuss: "))\ngesamt = gut + ausschuss\nquote = round(ausschuss / gesamt * 100, 1)\nprint(f"Ausschussquote: {quote} %")`,
        explain: [
          "input() liest die erste Eingabe als String, int() macht daraus eine ganze Zahl.",
          "Genauso für den Ausschuss.",
          "gesamt ist die Summe aller Teile. Eine eigene Variable macht die nächste Zeile lesbarer.",
          "Erst teilen, dann mal 100. round(..., 1) rundet auf eine Nachkommastelle.",
          "Der f-String setzt die Quote in den Text ein."
        ] },
      { t: "quiz", q: "Jemand tippt bei x = input() die Zahl 5 ein. Welche Aussagen stimmen?",
        opts: [
          ["x hat den Typ str und nicht int.", true, "input() liefert immer einen String, egal was eingetippt wird."],
          ["x + 1 ergibt 6.", false, "\"5\" + 1 verbindet Text und Zahl und führt zu einem TypeError."],
          ["int(x) * 2 ergibt 10.", true, "int(\"5\") ist die Zahl 5, mal 2 ergibt 10."],
          ["x * 2 ergibt den Text \"55\".", true, "Ein String mal eine Zahl wiederholt den Text, hier zweimal."],
          ["float(x) / 2 ergibt die ganze Zahl 2.", false, "float(\"5\") / 2 ergibt 2.5. Das Teilen mit / liefert immer einen float."]
        ] },
      { t: "quiz", q: "Welche Ergebnisse sind richtig?",
        opts: [
          ["7 / 2 ergibt 3.5", true, "Normales Teilen liefert einen float."],
          ["7 // 2 ergibt 3", true, "// teilt ganzzahlig und schneidet den Rest ab."],
          ["7 % 2 ergibt 1", true, "% liefert den Rest: 7 = 3 × 2 + 1."],
          ["2 ** 3 ergibt 8", true, "** ist die Potenz: 2 × 2 × 2."],
          ["10 // 4 ergibt 2.5", false, "// teilt ganzzahlig und schneidet den Rest ab: 10 // 4 ergibt 2. Die 2.5 liefert nur 10 / 4."]
        ] }
    ]
  },
  {
    id: "s1-l3", titel: "Entscheidungen mit if", min: 30,
    schritte: [
      { t: "text", h: "if, elif, else",
        html: `<p>Mit <code>if</code> trifft ein Programm Entscheidungen. Statt <code>End If</code> zeigt in Python die <b>Einrückung</b> (4 Leerzeichen), was zum Block gehört. Hinter jeder Bedingung steht ein Doppelpunkt.</p>
<pre><code>if stunden > 8:
    print("Überstunden")
elif stunden == 8:
    print("Genau 8 Stunden")
else:
    print("Kürzer gearbeitet")</code></pre>
<table class="cmp"><tr><th>VBA</th><th>Python</th></tr>
<tr><td><code>If x > 8 Then</code></td><td><code>if x > 8:</code></td></tr>
<tr><td><code>ElseIf</code></td><td><code>elif</code></td></tr>
<tr><td><code>x = 8</code> (Vergleich)</td><td><code>x == 8</code></td></tr>
<tr><td><code>x &lt;&gt; 8</code></td><td><code>x != 8</code></td></tr></table>
<p>Python prüft von oben nach unten und führt nur den <b>ersten</b> passenden Block aus.</p>` },
      { t: "code", h: "Überstunden",
        task: `<p>Lies die gearbeiteten Stunden als Kommazahl ein. Bei mehr als 8 Stunden gib die Überstunden aus, sonst „Keine Überstunden“.</p><p>Bei 9.5 Stunden:</p><pre class="out">Überstunden: 1.5</pre><p>Bei 8 oder weniger:</p><pre class="out">Keine Überstunden</pre>`,
        starter: `stunden = float(input("Stunden: "))\n`,
        inputs: "9.5",
        tests: [
          { in: ["9.5"], out: "Überstunden: 1.5" },
          { in: ["8"], out: "Keine Überstunden" },
          { in: ["6"], out: "Keine Überstunden" },
          { in: ["10.25"], out: "Überstunden: 2.25" }
        ],
        need: [{ re: "\\bif\\b", msg: "Löse die Aufgabe mit if und else." }],
        hints: [
          "Die Bedingung lautet: stunden > 8",
          "Unter if und else muss die Zeile mit print eingerückt sein (4 Leerzeichen oder Tab-Taste).",
          "Im if-Zweig: print(f\"Überstunden: {stunden - 8}\")"
        ],
        solution: `stunden = float(input("Stunden: "))\nif stunden > 8:\n    print(f"Überstunden: {stunden - 8}")\nelse:\n    print("Keine Überstunden")`,
        explain: [
          "float() wandelt die Eingabe in eine Kommazahl um, damit auch 9.5 funktioniert.",
          "Ist stunden größer als 8? Der Doppelpunkt leitet den Block ein.",
          "Eingerückt, gehört also zum if. Die Rechnung stunden - 8 steht direkt im f-String.",
          "else greift in allen anderen Fällen, also auch bei genau 8.",
          "Eingerückt, gehört zum else."
        ] },
      { t: "text", h: "Bedingungen verknüpfen",
        html: `<p><code>and</code>: beide Bedingungen müssen stimmen. <code>or</code>: eine reicht. <code>not</code> dreht eine Bedingung um.</p>
<pre><code>if stunde >= 22 or stunde <= 5:
    print("Nacht")</code></pre>
<p>Python erlaubt auch Ketten wie in der Mathematik: <code>6 &lt;= stunde &lt;= 13</code> heißt „zwischen 6 und 13“.</p>` },
      { t: "code", h: "Welche Schicht?",
        task: `<p>Lies eine Uhrzeit als ganze Zahl von 0 bis 23 ein und gib die Schicht aus:</p>
<table class="cmp"><tr><th>Stunde</th><th>Ausgabe</th></tr>
<tr><td>6 bis 13</td><td>Frühschicht</td></tr>
<tr><td>14 bis 21</td><td>Spätschicht</td></tr>
<tr><td>22 bis 5</td><td>Nachtschicht (25 % Zuschlag)</td></tr></table>`,
        starter: `stunde = int(input("Uhrzeit (0-23): "))\n`,
        inputs: "23",
        tests: [
          { in: ["6"], out: "Frühschicht" },
          { in: ["13"], out: "Frühschicht" },
          { in: ["14"], out: "Spätschicht" },
          { in: ["21"], out: "Spätschicht" },
          { in: ["22"], out: "Nachtschicht (25 % Zuschlag)" },
          { in: ["23"], out: "Nachtschicht (25 % Zuschlag)" },
          { in: ["0"], out: "Nachtschicht (25 % Zuschlag)" },
          { in: ["5"], out: "Nachtschicht (25 % Zuschlag)" }
        ],
        need: [{ re: "\\belif\\b", msg: "Nutze if, elif und else." }],
        hints: [
          "Prüfe zuerst die Frühschicht: if 6 <= stunde <= 13:",
          "Dann mit elif die Spätschicht. Alles andere ist Nacht, das erledigt else.",
          "Die Nacht geht über Mitternacht. Mit else musst du sie gar nicht selbst prüfen."
        ],
        solution: `stunde = int(input("Uhrzeit (0-23): "))\nif 6 <= stunde <= 13:\n    print("Frühschicht")\nelif 14 <= stunde <= 21:\n    print("Spätschicht")\nelse:\n    print("Nachtschicht (25 % Zuschlag)")`,
        explain: [
          "int() macht aus der Eingabe eine ganze Zahl.",
          "Die Kette 6 <= stunde <= 13 ist wahr, wenn stunde zwischen 6 und 13 liegt, beide eingeschlossen.",
          "Gehört zum if-Block.",
          "elif wird nur geprüft, wenn die Frühschicht nicht zutraf.",
          "Gehört zum elif-Block.",
          "Übrig bleiben 22, 23 und 0 bis 5. Das ist die Nacht, daher reicht else.",
          "Gehört zum else-Block."
        ] },
      { t: "quiz", q: "Welche Aussagen zu if in Python stimmen?",
        opts: [
          ["Der Block unter if wird durch Einrückung festgelegt, nicht durch End If.", true, "Alle Zeilen mit gleicher Einrückung gehören zum Block."],
          ["Hinter der Bedingung von if und elif steht jeweils ein Doppelpunkt.", true, "if, elif und else enden mit einem Doppelpunkt, danach folgt der eingerückte Block."],
          ["Ein Vergleich auf Gleichheit wird mit einem einzelnen = geschrieben.", false, "Ein = ist eine Zuweisung. Der Vergleich braucht ==."],
          ["elif wird nur geprüft, wenn alle Bedingungen davor falsch waren.", true, "Python nimmt den ersten passenden Zweig und überspringt den Rest."],
          ["Bei stunde >= 22 or stunde <= 5 müssen beide Teile wahr sein.", false, "Bei or reicht ein wahrer Teil. Beide Teile müssen nur bei and stimmen."]
        ] },
      { t: "quiz", q: "stunde hat den Wert 5. Welche Bedingungen sind wahr?",
        opts: [
          ["stunde >= 22 or stunde <= 5", true, "Der zweite Teil stimmt, und bei or reicht das."],
          ["6 <= stunde <= 13", false, "5 ist kleiner als 6, die Kette ist falsch."],
          ["stunde != 5", false, "!= heißt ungleich. stunde ist aber genau 5."],
          ["not stunde > 5", true, "stunde > 5 ist falsch, not macht daraus wahr."],
          ["stunde > 5 and stunde < 22", false, "Der erste Teil ist falsch, bei and ist dann alles falsch."]
        ] }
    ]
  }
];

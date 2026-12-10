// Neuralworks – Stufe 0: Brücke zu Stufe 1 (Vergleichen, elif, Schleife, Listen, Mini-Projekt Schichtzettel)
// Wird nach Lektion 9 eingefügt, vor der Abschlussprüfung (s0-w2), falls es sie gibt. Gleiche Schritt-Typen wie dort (text, pick, gap, order, code, quiz).
window.NW = window.NW || {};
NW.LEKTIONEN = NW.LEKTIONEN || {};
NW.LEKTIONEN.s0 = NW.LEKTIONEN.s0 || [];
(function (neu) {
  const L = NW.LEKTIONEN.s0;
  const i = L.findIndex((l) => l.id === "s0-w2");
  if (i >= 0) L.splice(i, 0, ...neu); else L.push(...neu);
})([
  {
    id: "s0-b1", titel: "Vergleichen: Ja oder Nein", min: 12,
    schritte: [
      { t: "text", h: "Jeder Vergleich ist eine Ja/Nein-Frage",
        html: `<p>In Lektion 8 hast du <code>if teile &gt;= 450:</code> geschrieben. Schauen wir uns den Teil hinter if genauer an: den <button class="gl" data-g="vergleich">Vergleich</button>.</p>
<p>Ein Vergleich ist wie eine Frage an der Prüfstation: <b>Ist das Teil länger als 100 mm?</b> Die Antwort ist immer Ja oder Nein.</p>
<p>Python sagt dazu <button class="gl" data-g="truefalse">True</button> (englisch „wahr“, also Ja) und <b>False</b> (englisch „falsch“, also Nein). Du kannst dir die Antwort sogar anzeigen lassen:</p>
<pre><code>laenge = 102
print(laenge &gt; 100)</code></pre>
<pre class="out">True</pre>
<p class="note small">True und False schreibt man immer mit großem Anfangsbuchstaben und ohne Anführungszeichen.</p>` },
      { t: "pick", h: "Was zeigt der Computer an?",
        html: `<pre><code>teile = 430
print(teile &gt;= 450)</code></pre>`,
        mono: true, fix: true,
        opts: [
          ["True", false, "430 ist kleiner als 450. Die Antwort auf „430 größer oder gleich 450?“ ist also Nein."],
          ["False", true, "Richtig. 430 ist nicht größer oder gleich 450, also Nein: False."],
          ["430", false, "In den Klammern steht ein Vergleich. print zeigt die Antwort darauf an, nicht die Zahl."]
        ] },
      { t: "pick", h: "Genau auf der Grenze",
        html: `<pre><code>teile = 450
print(teile &gt;= 450)</code></pre><p>Achtung, genau hinschauen.</p>`,
        mono: true, fix: true,
        opts: [
          ["True", true, "Richtig. >= heißt „größer oder gleich“. 450 ist gleich 450, also Ja."],
          ["False", false, ">= heißt „größer oder gleich“. Bei Gleichstand ist die Antwort also Ja."]
        ] },
      { t: "text", h: "Gleich und ungleich",
        html: `<p>Zwei Vergleiche kennst du noch nicht so gut:</p>
<ul><li><code>==</code> heißt „ist gleich“ (zwei Gleichheitszeichen)</li>
<li><code>!=</code> heißt „ist <button class="gl" data-g="ungleich">ungleich</button>“. Das Ausrufezeichen bedeutet hier „nicht“.</li></ul>
<p>Beide funktionieren auch mit Text, zum Beispiel mit einem Prüfergebnis:</p>
<pre><code>ergebnis = "OK"
print(ergebnis == "OK")
print(ergebnis != "OK")</code></pre>
<pre class="out">True
False</pre>
<p>Bei Text ist der Computer streng: <code>"OK"</code> und <code>"ok"</code> sind für ihn verschieden. Groß und klein zählt.</p>` },
      { t: "pick", h: "Groß oder klein?",
        html: `<pre><code>print("Schicht A" == "schicht A")</code></pre>`,
        mono: true, fix: true,
        opts: [
          ["True", false, "Für dich sieht das gleich aus. Für den Computer nicht: Ein großes S ist ein anderes Zeichen als ein kleines s."],
          ["False", true, "Richtig. Großes S und kleines s sind verschiedene Zeichen. Also sind die Texte nicht gleich."]
        ] },
      { t: "pick", h: "Welcher Vergleich passt?",
        html: `<p>Die Regel lautet: <b>Höchstens 5 Teile Ausschuss sind erlaubt.</b> Welche Bedingung prüft, ob der Ausschuss in Ordnung ist?</p>`,
        mono: true,
        opts: [
          ["ausschuss <= 5", true, "Richtig. „Höchstens 5“ heißt: 5 ist noch erlaubt, 6 nicht mehr. Also kleiner oder gleich 5."],
          ["ausschuss < 5", false, "Dann wären genau 5 Teile schon zu viel. „Höchstens 5“ erlaubt aber noch 5."],
          ["ausschuss >= 5", false, "Das wäre „mindestens 5“. Gesucht ist das Gegenteil."],
          ["ausschuss = 5", false, "Ein einzelnes = legt nur einen Wert in die Kiste. Vergleichen geht nicht damit."]
        ] },
      { t: "gap", h: "Nicht in Ordnung?",
        task: `<p>Wenn das Prüfergebnis <b>nicht</b> „OK“ ist, soll <i>Teil sperren</i> erscheinen. Welches Zeichen fehlt?</p>`,
        code: `ergebnis = "NIO"\nif ergebnis ___ "OK":\n    print("Teil sperren")`,
        answers: [["!="]],
        out: "Teil sperren",
        hints: [
          "Gesucht ist das Zeichen für „ist ungleich“.",
          "Es besteht aus zwei Zeichen: einem Ausrufezeichen und einem Gleichheitszeichen.",
          "Tippe: !="
        ],
        explain: "NIO ist nicht gleich OK. Die Bedingung stimmt also, und das Teil wird gesperrt." },
      { t: "code", h: "Prüfstation mit Text",
        task: `<p>Der Computer fragt nach dem Prüfergebnis. Ergänze die if-Zeile: Ist die Eingabe <b>gleich "OK"</b>, soll <b>Freigabe</b> erscheinen, sonst <b>Teil sperren</b>.</p><p class="small muted">Die Zeile mit if ist schon angefangen. Ersetze die drei Fragezeichen durch den passenden Vergleich.</p>`,
        starter: `ergebnis = input("Prüfergebnis? ")\nif ???:\n    print("Freigabe")\nelse:\n    print("Teil sperren")`,
        inputs: "OK",
        need: [{ re: "if\\s+ergebnis\\s*==\\s*[\"']OK[\"']\\s*:", msg: "Vergleiche die Eingabe mit dem Text \"OK\": if ergebnis == \"OK\":" }],
        tests: [{ in: ["OK"], out: "Freigabe" }, { in: ["NIO"], out: "Teil sperren" }, { in: ["ok"], out: "Teil sperren" }],
        hints: [
          "Links vom Vergleich steht die Kiste mit der Eingabe, rechts der Text, mit dem verglichen wird.",
          "Für „ist gleich“ brauchst du zwei Gleichheitszeichen. OK ist Text, also in Anführungszeichen.",
          "Zeile 2: if ergebnis == \"OK\":"
        ],
        solution: `ergebnis = input("Prüfergebnis? ")\nif ergebnis == "OK":\n    print("Freigabe")\nelse:\n    print("Teil sperren")`,
        explain: [
          "Nach dem Prüfergebnis fragen. Hier ist kein int nötig, es bleibt Text.",
          "Ist die Eingabe genau gleich dem Text OK?",
          "Dann: Freigabe.",
          "Sonst, auch bei ok in kleinen Buchstaben:",
          "Teil sperren."
        ] },
      { t: "text", h: "Das hast du gelernt",
        html: `<ul><li>Ein Vergleich beantwortet eine Ja/Nein-Frage: <b>True</b> (Ja) oder <b>False</b> (Nein).</li>
<li><code>&gt;=</code> und <code>&lt;=</code> schließen die Grenze mit ein, <code>&gt;</code> und <code>&lt;</code> nicht.</li>
<li><code>==</code> heißt gleich, <code>!=</code> heißt ungleich.</li>
<li>Bei Text zählen Groß- und Kleinbuchstaben.</li></ul>` },
      { t: "quiz", q: "Welche Sätze zu Vergleichen stimmen?",
        opts: [
          ["print(5 > 3) zeigt True an.", true, "5 ist größer als 3, also Ja: True."],
          ["!= bedeutet „ist ungleich“.", true, "Das Ausrufezeichen steht für „nicht“."],
          ["\"OK\" == \"ok\" ergibt True.", false, "Groß und klein zählt. Die Texte sind verschieden, also False."],
          ["„Höchstens 10“ schreibt man als < 10.", false, "Höchstens 10 schließt die 10 mit ein. Richtig ist <= 10."],
          ["True und False schreibt man mit großem Anfangsbuchstaben.", true, "true in kleinen Buchstaben kennt Python nicht."]
        ] }
    ]
  },
  {
    id: "s0-b2", titel: "Mehrere Fälle: elif", min: 15,
    schritte: [
      { t: "text", h: "Mehr als zwei Wege",
        html: `<p>Mit if und else hat dein Programm genau zwei Wege. Oft gibt es aber mehr. Denk an eine Ampel für den Ausschuss:</p>
<ul><li>0 Teile Ausschuss: <b>Grün</b></li><li>1 bis 5 Teile: <b>Gelb</b></li><li>mehr als 5 Teile: <b>Rot</b></li></ul>
<p>Für den Weg in der Mitte gibt es <button class="gl" data-g="elif">elif</button>. Das ist kurz für „else if“, also „sonst, wenn“:</p>
<pre><code>ausschuss = 3
if ausschuss == 0:
    print("Grün")
elif ausschuss &lt;= 5:
    print("Gelb")
else:
    print("Rot")</code></pre>
<pre class="out">Gelb</pre>` },
      { t: "text", h: "So liest der Computer das",
        html: `<p>Der Computer geht die Fragen <b>von oben nach unten</b> durch, wie eine Prüfliste:</p>
<ol><li>Ist der Ausschuss 0? Bei 3: Nein, weiter.</li>
<li>Ist er höchstens 5? Bei 3: Ja! Also <i>Gelb</i> anzeigen.</li>
<li>Fertig. Der Rest wird übersprungen.</li></ol>
<p>Wichtig: Sobald eine Antwort Ja ist, nimmt er diesen Weg und hört auf zu fragen. Es läuft also immer nur <b>genau ein</b> Weg.</p>
<p class="note small">elif steht wie else genau unter if, nicht eingerückt, und endet mit einem Doppelpunkt. Du kannst so viele elif untereinander schreiben, wie du brauchst.</p>` },
      { t: "pick", h: "Was kommt raus?",
        html: `<pre><code>ausschuss = 0
if ausschuss == 0:
    print("Grün")
elif ausschuss &lt;= 5:
    print("Gelb")
else:
    print("Rot")</code></pre>`,
        mono: true, fix: true,
        opts: [
          ["Grün", true, "Richtig. Die erste Frage wird schon mit Ja beantwortet. Der Rest wird übersprungen."],
          ["Grün\nGelb", false, "0 ist zwar auch höchstens 5. Aber nach dem ersten Ja hört der Computer auf zu fragen."],
          ["Gelb", false, "Der Computer fragt von oben. Schon die erste Frage, ausschuss == 0, stimmt."]
        ] },
      { t: "pick", h: "Und bei 8?",
        html: `<p>Gleiches Programm, aber <code>ausschuss = 8</code>. Was erscheint?</p>`,
        mono: true, fix: true,
        opts: [
          ["Grün", false, "8 ist nicht 0. Die erste Frage ist Nein."],
          ["Gelb", false, "8 ist nicht höchstens 5. Auch die zweite Frage ist Nein."],
          ["Rot", true, "Richtig. Beide Fragen sind Nein, also nimmt der Computer den else-Weg."]
        ] },
      { t: "gap", h: "Das fehlende Wort",
        task: `<p>Welches Wort fehlt für den mittleren Weg?</p>`,
        code: `temperatur = 75\nif temperatur > 80:\n    print("Zu heiß")\n___ temperatur > 60:\n    print("Warm")\nelse:\n    print("Kalt")`,
        answers: [["elif"]],
        out: "Warm",
        hints: [
          "Gesucht ist das Wort für „sonst, wenn“.",
          "Es ist eine Abkürzung aus else und if.",
          "Tippe: elif"
        ],
        explain: "75 ist nicht größer als 80, aber größer als 60. Also nimmt der Computer den elif-Weg: Warm." },
      { t: "order", h: "Bau die Ampel zusammen",
        task: `<p>Bring die Zeilen in die richtige Reihenfolge. Bei 2 Teilen Ausschuss soll <i>Gelb</i> erscheinen.</p>`,
        mono: true,
        lines: ["ausschuss = 2", "if ausschuss == 0:", "    print(\"Grün\")", "elif ausschuss <= 5:", "    print(\"Gelb\")", "else:", "    print(\"Rot\")"],
        hints: [
          "Ganz oben muss die Kiste ausschuss gefüllt werden, sonst kann der Computer nichts prüfen.",
          "Die Reihenfolge der Wege ist: if, dann elif, dann else. Unter jedem steht sein eingerücktes print.",
          "Reihenfolge: ausschuss = 2, if, Grün, elif, Gelb, else, Rot."
        ],
        out: "Gelb",
        explain: "if kommt immer zuerst, else immer zuletzt. Dazwischen stehen die elif-Wege." },
      { t: "pick", h: "Reihenfolge der Fragen",
        html: `<p>Hier hat jemand die Fragen vertauscht:</p><pre><code>ausschuss = 0
if ausschuss &lt;= 5:
    print("Gelb")
elif ausschuss == 0:
    print("Grün")</code></pre><p>Was erscheint bei 0 Teilen Ausschuss?</p>`,
        mono: true, fix: true,
        opts: [
          ["Grün", false, "Der Computer fragt von oben. 0 ist höchstens 5, also stimmt schon die erste Frage."],
          ["Gelb", true, "Richtig, und das ist ein Fehler im Programm. Die erste passende Frage gewinnt. Deshalb muss die strengere Frage (== 0) nach oben."]
        ] },
      { t: "code", h: "Die Ampel selbst ergänzen",
        task: `<p>Grün und Rot sind schon da. Ergänze in der Mitte den elif-Weg: Bei <b>höchstens 5</b> Teilen Ausschuss soll <b>Gelb</b> erscheinen.</p><p class="small muted">Schreib in die leere Zeile 4 die elif-Zeile und in Zeile 5 das eingerückte print.</p>`,
        starter: `ausschuss = int(input("Ausschuss? "))\nif ausschuss == 0:\n    print("Grün")\n\n\nelse:\n    print("Rot")`,
        inputs: "3",
        need: [{ re: "\\n\\s*elif\\s+.*:", msg: "Benutze elif mit einer Bedingung und einem Doppelpunkt am Ende." }],
        tests: [{ in: ["0"], out: "Grün" }, { in: ["3"], out: "Gelb" }, { in: ["5"], out: "Gelb" }, { in: ["6"], out: "Rot" }],
        hints: [
          "elif steht genau unter if, also ganz links. Dahinter kommt die Bedingung und ein Doppelpunkt.",
          "„Höchstens 5“ heißt ausschuss <= 5. Darunter kommt eingerückt print(\"Gelb\").",
          "Zeile 4: elif ausschuss <= 5: und Zeile 5: vier Leerzeichen und print(\"Gelb\")"
        ],
        solution: `ausschuss = int(input("Ausschuss? "))\nif ausschuss == 0:\n    print("Grün")\nelif ausschuss <= 5:\n    print("Gelb")\nelse:\n    print("Rot")`,
        explain: [
          "Nach dem Ausschuss fragen und eine Zahl daraus machen.",
          "Erste Frage: Ist der Ausschuss genau 0?",
          "Dann: Grün.",
          "Sonst, wenn er höchstens 5 ist:",
          "Gelb.",
          "Sonst, also bei mehr als 5:",
          "Rot."
        ] },
      { t: "code", h: "Temperatur mit drei Stufen",
        task: `<p>Schreib eine Temperatur-Prüfung mit drei Wegen:</p><ul><li>über 80 Grad: <b>Zu heiß</b></li><li>über 60 Grad: <b>Warm</b></li><li>sonst: <b>Kalt</b></li></ul><p>Die erste Zeile ist schon da.</p>`,
        starter: `temperatur = int(input("Temperatur? "))\n`,
        inputs: "75",
        need: [{ re: "\\bif\\b", msg: "Fang mit if an." }, { re: "\\n\\s*elif\\b", msg: "Benutze elif für den mittleren Weg." }, { re: "\\n\\s*else\\s*:", msg: "Benutze else: für den letzten Weg." }],
        tests: [{ in: ["95"], out: "Zu heiß" }, { in: ["75"], out: "Warm" }, { in: ["50"], out: "Kalt" }, { in: ["80"], out: "Warm" }, { in: ["60"], out: "Kalt" }],
        hints: [
          "Fang mit der höchsten Grenze an: if temperatur > 80: und darunter eingerückt print(\"Zu heiß\").",
          "Dann elif temperatur > 60: mit print(\"Warm\"). Zum Schluss else: mit print(\"Kalt\").",
          "Schau dir die Lösung an und tippe sie Zeile für Zeile ab. Auch das übt."
        ],
        solution: `temperatur = int(input("Temperatur? "))\nif temperatur > 80:\n    print("Zu heiß")\nelif temperatur > 60:\n    print("Warm")\nelse:\n    print("Kalt")`,
        explain: [
          "Nach der Temperatur fragen und eine Zahl daraus machen.",
          "Erste Frage: über 80?",
          "Dann: Zu heiß.",
          "Sonst, wenn über 60:",
          "Warm.",
          "Sonst, also 60 oder weniger:",
          "Kalt."
        ] },
      { t: "text", h: "Das hast du gelernt",
        html: `<ul><li><code>elif</code> heißt „sonst, wenn“ und steht zwischen if und else.</li>
<li>Der Computer fragt von oben nach unten und nimmt den <b>ersten</b> Weg mit Ja.</li>
<li>Es läuft immer genau ein Weg.</li>
<li>Die strengste Frage gehört nach oben.</li></ul>` },
      { t: "quiz", q: "Welche Sätze zu elif stimmen?",
        opts: [
          ["elif ist kurz für „else if“, also „sonst, wenn“.", true, "Es prüft eine weitere Bedingung, wenn die vorherigen Nein waren."],
          ["Wenn mehrere Bedingungen stimmen, laufen alle passenden Wege.", false, "Nur der erste Weg mit Ja läuft. Danach hört der Computer auf zu fragen."],
          ["Man kann mehrere elif untereinander schreiben.", true, "So viele, wie man Fälle braucht."],
          ["elif wird eingerückt wie die print-Zeilen.", false, "elif steht genau unter if, ganz links."],
          ["else kommt immer ganz am Ende.", true, "else fängt alles auf, was vorher nicht gepasst hat."]
        ] }
    ]
  },
  {
    id: "s0-b3", titel: "Wiederholen: die Schleife", min: 15,
    schritte: [
      { t: "text", h: "10 Teile prüfen",
        html: `<p>Stell dir vor, du sollst 10 Teile prüfen und nach jedem Teil <i>Teil geprüft</i> melden. Mit dem, was du kannst, bräuchtest du 10 gleiche Zeilen:</p>
<pre><code>print("Teil geprüft")
print("Teil geprüft")
print("Teil geprüft")
…</code></pre>
<p>Das ist mühsam. Bei 1000 Teilen erst recht. Eine <button class="gl" data-g="schleife">Schleife</button> wiederholt Schritte für dich, so oft du willst:</p>
<pre><code>for nummer in range(3):
    print("Teil geprüft")</code></pre>
<pre class="out">Teil geprüft
Teil geprüft
Teil geprüft</pre>` },
      { t: "text", h: "Die Schleife Stück für Stück",
        html: `<ul><li><button class="gl" data-g="for">for</button> heißt hier „für jede“. Also: Für jede Nummer …</li>
<li><code>range(3)</code> heißt: Zähle 3 Mal. <button class="gl" data-g="range">range</button> ist englisch für „Bereich“.</li>
<li><code>nummer</code> ist eine Kiste, in der bei jeder Runde die aktuelle Zahl liegt. Den Namen darfst du frei wählen.</li>
<li>Am Ende der Zeile steht wieder ein <b>Doppelpunkt</b>.</li>
<li>Alles, was darunter <b>eingerückt</b> ist, wird in jeder Runde wiederholt.</li></ul>
<p class="note small">Doppelpunkt und Einrückung kennst du schon von if. Bei der Schleife funktioniert das genauso.</p>` },
      { t: "pick", h: "Wie oft?",
        html: `<pre><code>for nummer in range(4):
    print("Stanzen")</code></pre><p>Wie viele Zeilen zeigt der Computer an?</p>`,
        mono: true,
        opts: [
          ["4 Zeilen „Stanzen“", true, "Richtig. range(4) heißt: 4 Runden. In jeder Runde läuft das eingerückte print."],
          ["1 Zeile „Stanzen“", false, "Die eingerückte Zeile läuft in jeder Runde. range(4) macht 4 Runden."],
          ["Die Zahl 4", false, "Die 4 steht nur in range. Angezeigt wird, was im print steht."]
        ] },
      { t: "text", h: "Was liegt in der Kiste?",
        html: `<p>Du kannst die Zahl in der Kiste auch anzeigen. Aber Achtung, Computer fangen beim Zählen mit <b>0</b> an:</p>
<pre><code>for nummer in range(3):
    print(nummer)</code></pre>
<pre class="out">0
1
2</pre>
<p>Willst du wie ein Mensch ab 1 zählen, gibst du range zwei Zahlen: wo es anfängt und wo es <b>aufhört, bevor</b> es diese Zahl erreicht:</p>
<pre><code>for nummer in range(1, 4):
    print("Teil", nummer)</code></pre>
<pre class="out">Teil 1
Teil 2
Teil 3</pre>
<p class="note small">Merksatz: Die zweite Zahl ist die Ziellinie. Sie selbst wird nicht mehr gezählt. Für 1 bis 10 schreibst du also <code>range(1, 11)</code>.</p>` },
      { t: "pick", h: "Was kommt raus?",
        html: `<pre><code>for nummer in range(1, 3):
    print("Kiste", nummer)</code></pre>`,
        mono: true, fix: true,
        opts: [
          ["Kiste 1\nKiste 2", true, "Richtig. Es geht bei 1 los und hört vor der 3 auf."],
          ["Kiste 1\nKiste 2\nKiste 3", false, "Fast. Die zweite Zahl ist die Ziellinie und wird selbst nicht mehr gezählt."],
          ["Kiste 0\nKiste 1\nKiste 2", false, "Mit zwei Zahlen gibt die erste den Start an. Hier also 1."]
        ] },
      { t: "gap", h: "Von 1 bis 10",
        task: `<p>Das Programm soll <i>Teil 1</i> bis <i>Teil 10</i> anzeigen. Welche Zahl fehlt?</p>`,
        code: `for nummer in range(1, ___):\n    print("Teil", nummer)`,
        answers: [["11"]],
        out: "Teil 1\nTeil 2\nTeil 3\nTeil 4\nTeil 5\nTeil 6\nTeil 7\nTeil 8\nTeil 9\nTeil 10",
        hints: [
          "Die zweite Zahl ist die Ziellinie. Sie selbst wird nicht mehr gezählt.",
          "Die 10 soll noch dabei sein. Die Ziellinie muss also eins weiter liegen.",
          "Tippe: 11"
        ],
        explain: "range(1, 11) zählt 1, 2, 3 bis 10. Bei der 11 ist Schluss." },
      { t: "pick", h: "Was wird wiederholt?",
        html: `<pre><code>for nummer in range(2):
    print("Teil prüfen")
print("Fertig")</code></pre><p>Achte auf die Einrückung.</p>`,
        mono: true, fix: true,
        opts: [
          ["Teil prüfen\nTeil prüfen\nFertig", true, "Richtig. Nur die eingerückte Zeile wird wiederholt. Fertig kommt einmal, nach der Schleife."],
          ["Teil prüfen\nFertig\nTeil prüfen\nFertig", false, "Fertig ist nicht eingerückt. Es gehört nicht zur Schleife und kommt nur einmal, ganz am Ende."],
          ["Teil prüfen\nFertig", false, "range(2) macht 2 Runden. Die eingerückte Zeile kommt also zweimal."]
        ] },
      { t: "code", h: "Deine erste Schleife",
        task: `<p>Die Schleife ist schon da. Schreib in Zeile 2 die eingerückte Zeile, die in jeder Runde <b>Teil geprüft</b> anzeigt.</p><pre class="out">Teil geprüft
Teil geprüft
Teil geprüft
Teil geprüft
Teil geprüft</pre>`,
        starter: `for nummer in range(5):\n    `,
        tests: [{ out: "Teil geprüft\nTeil geprüft\nTeil geprüft\nTeil geprüft\nTeil geprüft" }],
        need: [{ re: "\\bfor\\b", msg: "Lass die for-Zeile stehen. Die Schleife soll das print wiederholen." }],
        hints: [
          "Die neue Zeile muss eingerückt sein, damit sie zur Schleife gehört.",
          "Sie ist ein ganz normales print, nur mit 4 Leerzeichen davor.",
          "Zeile 2: vier Leerzeichen und print(\"Teil geprüft\")"
        ],
        solution: `for nummer in range(5):\n    print("Teil geprüft")`,
        explain: [
          "Für jede Nummer von 0 bis 4, also 5 Runden:",
          "Teil geprüft anzeigen."
        ] },
      { t: "code", h: "Teile durchzählen",
        task: `<p>Jetzt soll der Computer mitzählen. Schreib eine Schleife, die <b>Teil 1</b> bis <b>Teil 10</b> anzeigt.</p><pre class="out">Teil 1
Teil 2
…
Teil 10</pre>`,
        starter: ``,
        tests: [{ out: "Teil 1\nTeil 2\nTeil 3\nTeil 4\nTeil 5\nTeil 6\nTeil 7\nTeil 8\nTeil 9\nTeil 10" }],
        need: [{ re: "\\bfor\\b.*\\brange\\s*\\(", msg: "Benutze eine Schleife mit for und range, statt 10 Zeilen abzutippen." }],
        hints: [
          "Du brauchst range mit zwei Zahlen: Start und Ziellinie.",
          "Zeile 1: for nummer in range(1, 11):",
          "Zeile 2: vier Leerzeichen und print(\"Teil\", nummer)"
        ],
        solution: `for nummer in range(1, 11):\n    print("Teil", nummer)`,
        explain: [
          "Für jede Nummer von 1 bis 10 (die 11 ist die Ziellinie):",
          "Teil und die aktuelle Nummer anzeigen. Das Komma setzt ein Leerzeichen dazwischen."
        ] },
      { t: "text", h: "Das hast du gelernt",
        html: `<ul><li>Eine Schleife wiederholt Schritte: <code>for nummer in range(5):</code></li>
<li>Alles Eingerückte darunter läuft in jeder Runde.</li>
<li><code>range(5)</code> zählt 0, 1, 2, 3, 4. <code>range(1, 6)</code> zählt 1 bis 5.</li>
<li>Die zweite Zahl in range ist die Ziellinie und wird nicht mitgezählt.</li></ul>` },
      { t: "quiz", q: "Welche Sätze zur Schleife stimmen?",
        opts: [
          ["for nummer in range(3): wiederholt die eingerückten Zeilen 3 Mal.", true, "range(3) macht 3 Runden."],
          ["range(1, 5) zählt 1, 2, 3, 4, 5.", false, "Die 5 ist die Ziellinie und wird nicht mitgezählt. Es zählt 1 bis 4."],
          ["Nicht eingerückte Zeilen nach der Schleife laufen nur einmal.", true, "Sie gehören nicht mehr zur Schleife."],
          ["Die for-Zeile braucht am Ende einen Doppelpunkt.", true, "Genau wie bei if."],
          ["range(3) fängt bei 1 an zu zählen.", false, "Mit nur einer Zahl fängt range bei 0 an."]
        ] }
    ]
  },
  {
    id: "s0-b4", titel: "Listen: viele Werte in einer Kiste", min: 15,
    schritte: [
      { t: "text", h: "Eine Teileliste",
        html: `<p>Bisher lag in jeder Kiste genau ein Wert. Aber auf einem Lieferschein stehen viele Teile. Für jedes Teil eine eigene Kiste? Das wird schnell unübersichtlich.</p>
<p>Eine <button class="gl" data-g="liste">Liste</button> ist eine Kiste mit Fächern. Du schreibst die Werte in <b>eckige Klammern</b>, getrennt durch Kommas:</p>
<pre><code>teile = ["Schraube", "Mutter", "Scheibe"]
print(teile)</code></pre>
<pre class="out">['Schraube', 'Mutter', 'Scheibe']</pre>
<p>Eine Liste kann auch Zahlen enthalten, zum Beispiel die gefertigten Teile pro Stunde:</p>
<pre><code>stunden = [52, 48, 55, 40]</code></pre>
<p class="note small">Eckige Klammern [ ] tippst du am PC mit AltGr + 8 und AltGr + 9. Am Handy findest du sie meist bei den Sonderzeichen.</p>` },
      { t: "text", h: "Ein Fach herausholen",
        html: `<p>Jedes Fach hat eine Nummer, den <button class="gl" data-g="index">Index</button>. Wie bei range fängt der Computer bei <b>0</b> an:</p>
<pre><code>teile = ["Schraube", "Mutter", "Scheibe"]
print(teile[0])
print(teile[2])</code></pre>
<pre class="out">Schraube
Scheibe</pre>
<p>Das erste Fach ist also <code>[0]</code>, das zweite <code>[1]</code>, das dritte <code>[2]</code>.</p>` },
      { t: "pick", h: "Welches Teil?",
        html: `<pre><code>teile = ["Schraube", "Mutter", "Scheibe"]
print(teile[1])</code></pre>`,
        mono: true,
        opts: [
          ["Mutter", true, "Richtig. Gezählt wird ab 0: Schraube ist [0], Mutter ist [1]."],
          ["Schraube", false, "Schraube steht in Fach [0]. Der Computer fängt bei 0 an zu zählen."],
          ["Scheibe", false, "Scheibe ist das dritte Teil, also Fach [2]."]
        ] },
      { t: "text", h: "Zwei praktische Helfer",
        html: `<p>Für Listen gibt es zwei Befehle, die dir Arbeit abnehmen:</p>
<ul><li><button class="gl" data-g="len">len</button> (kurz für englisch „length“, Länge) zählt, wie viele Werte in der Liste sind.</li>
<li><button class="gl" data-g="sum">sum</button> (englisch „Summe“) zählt alle Zahlen zusammen.</li></ul>
<pre><code>stunden = [52, 48, 55, 40]
print(len(stunden))
print(sum(stunden))</code></pre>
<pre class="out">4
195</pre>` },
      { t: "pick", h: "Wie viele Teile insgesamt?",
        html: `<pre><code>kisten = [20, 30, 10]
print(sum(kisten))</code></pre>`,
        mono: true,
        opts: [
          ["60", true, "Richtig. 20 + 30 + 10 = 60."],
          ["3", false, "3 wäre die Anzahl der Werte, also len(kisten). sum zählt die Werte zusammen."],
          ["20", false, "20 ist nur das erste Fach. sum zählt alle Werte zusammen."]
        ] },
      { t: "text", h: "Liste und Schleife: ein starkes Team",
        html: `<p>Jetzt kommt das Beste: Eine Schleife kann eine Liste Fach für Fach durchgehen. Statt range schreibst du einfach die Liste hin:</p>
<pre><code>teile = ["Schraube", "Mutter", "Scheibe"]
for teil in teile:
    print("Prüfe", teil)</code></pre>
<pre class="out">Prüfe Schraube
Prüfe Mutter
Prüfe Scheibe</pre>
<p>In jeder Runde liegt das nächste Teil in der Kiste <code>teil</code>. Das ist wie ein Kollege, der den Lieferschein Zeile für Zeile abhakt.</p>` },
      { t: "gap", h: "Wie viele Teile stehen drauf?",
        task: `<p>Das Programm soll anzeigen, <b>wie viele</b> Teile auf der Liste stehen. Welcher Befehl fehlt?</p>`,
        code: `teile = ["Schraube", "Mutter", "Scheibe", "Feder"]\nprint(___(teile))`,
        answers: [["len"]],
        out: "4",
        hints: [
          "Gesucht ist der Befehl, der zählt, wie viele Werte in einer Liste sind.",
          "Er ist kurz für das englische Wort für Länge.",
          "Tippe: len"
        ],
        explain: "len zählt die Werte in der Liste. Hier sind es 4." },
      { t: "order", h: "Lieferschein abhaken",
        task: `<p>Das Programm soll diese Ausgabe erzeugen. Bring die Zeilen in die richtige Reihenfolge.</p><pre class="out">Prüfe Schraube
Prüfe Mutter
Alles geprüft</pre>`,
        mono: true,
        lines: ["teile = [\"Schraube\", \"Mutter\"]", "for teil in teile:", "    print(\"Prüfe\", teil)", "print(\"Alles geprüft\")"],
        hints: [
          "Die Liste muss zuerst gefüllt werden, bevor die Schleife sie durchgehen kann.",
          "Das eingerückte print gehört direkt unter die for-Zeile. Alles geprüft kommt nur einmal, ganz am Ende.",
          "Reihenfolge: Liste, for, eingerücktes print, Alles geprüft."
        ],
        out: "Prüfe Schraube\nPrüfe Mutter\nAlles geprüft",
        explain: "Erst die Liste, dann die Schleife mit ihrer eingerückten Zeile, dann das Schlusswort ohne Einrückung." },
      { t: "code", h: "Die Teileliste durchgehen",
        task: `<p>Die Liste ist schon da. Schreib darunter eine Schleife, die jedes Teil mit <b>Prüfe</b> davor anzeigt:</p><pre class="out">Prüfe Schraube
Prüfe Mutter
Prüfe Scheibe</pre>`,
        starter: `teile = ["Schraube", "Mutter", "Scheibe"]\n`,
        tests: [{ out: "Prüfe Schraube\nPrüfe Mutter\nPrüfe Scheibe" }],
        need: [{ re: "\\bfor\\s+\\w+\\s+in\\s+teile\\s*:", msg: "Geh die Liste mit einer Schleife durch: for teil in teile:" }],
        hints: [
          "Die Schleife beginnt mit for, dann ein Name für die Kiste, dann in und die Liste.",
          "Zeile 2: for teil in teile:",
          "Zeile 3: vier Leerzeichen und print(\"Prüfe\", teil)"
        ],
        solution: `teile = ["Schraube", "Mutter", "Scheibe"]\nfor teil in teile:\n    print("Prüfe", teil)`,
        explain: [
          "Die Liste mit drei Teilen in die Kiste teile legen.",
          "Für jedes Teil in der Liste, eins nach dem anderen:",
          "Prüfe und das aktuelle Teil anzeigen."
        ] },
      { t: "code", h: "Stunden zusammenzählen",
        task: `<p>In der Liste stehen die Teile pro Stunde. Zeig die <b>Summe</b> aller Teile an:</p><pre class="out">Summe: 195</pre>`,
        starter: `stunden = [52, 48, 55, 40]\n`,
        tests: [{ out: "Summe: 195" }],
        need: [{ re: "sum\\s*\\(\\s*stunden\\s*\\)", msg: "Lass den Computer rechnen: sum(stunden)" }],
        hints: [
          "sum zählt alle Zahlen einer Liste zusammen.",
          "Du kannst sum(stunden) direkt in print schreiben, mit Komma hinter dem Text.",
          "Zeile 2: print(\"Summe:\", sum(stunden))"
        ],
        solution: `stunden = [52, 48, 55, 40]\nprint("Summe:", sum(stunden))`,
        explain: [
          "Die Teile pro Stunde als Liste in die Kiste stunden legen.",
          "Alle Zahlen zusammenzählen und mit dem Text Summe: anzeigen."
        ] },
      { t: "text", h: "Das hast du gelernt",
        html: `<ul><li>Eine Liste hat viele Fächer: <code>teile = ["Schraube", "Mutter"]</code></li>
<li>Ein Fach holst du mit seiner Nummer: <code>teile[0]</code> ist das erste.</li>
<li><code>len(liste)</code> zählt die Werte, <code>sum(liste)</code> zählt Zahlen zusammen.</li>
<li><code>for teil in teile:</code> geht die Liste Fach für Fach durch.</li></ul>
<p>Damit hast du alles für dein zweites Mini-Projekt.</p>` },
      { t: "quiz", q: "Welche Sätze zu Listen stimmen?",
        opts: [
          ["Listen schreibt man in eckige Klammern [ ].", true, "Die Werte werden durch Kommas getrennt."],
          ["teile[1] ist das erste Teil der Liste.", false, "Gezählt wird ab 0. Das erste Teil ist teile[0]."],
          ["len([5, 8, 2]) ergibt 3.", true, "Es sind drei Werte in der Liste."],
          ["sum([5, 8, 2]) ergibt 15.", true, "5 + 8 + 2 = 15."],
          ["Eine Schleife kann eine Liste nicht durchgehen, nur range.", false, "for teil in teile: geht jedes Fach der Liste durch."]
        ] }
    ]
  },
  {
    id: "s0-b5", titel: "Mini-Projekt: Schichtzettel", min: 15,
    schritte: [
      { t: "text", h: "Dein zweites eigenes Programm",
        html: `<p>Am Ende einer Schicht wird oft notiert, wie viele Teile pro Stunde gefertigt wurden. Daraus baust du jetzt einen <b>Schichtzettel</b>. Am Ende soll er so aussehen:</p>
<pre class="out">Name? Nico
Schichtzettel für Nico
52 Teile: gut
48 Teile: ok
55 Teile: gut
40 Teile: zu wenig
Summe: 195
Es fehlen 5 Teile</pre>
<p>Die Regeln pro Stunde: ab 50 Teilen <b>gut</b>, ab 45 <b>ok</b>, darunter <b>zu wenig</b>. Das Schichtsoll sind 200 Teile.</p>
<p>Du brauchst dafür: <b>input</b>, eine <b>Liste</b>, eine <b>Schleife</b>, <b>if/elif/else</b> und <b>sum</b>. Wir bauen es in drei Schritten.</p>` },
      { t: "order", h: "Erst der Plan",
        task: `<p>Bring die Schritte in die richtige Reihenfolge.</p>`,
        lines: ["Nach dem Namen fragen", "Kopfzeile mit dem Namen anzeigen", "Jede Stunde durchgehen und bewerten", "Summe aller Stunden ausrechnen", "Prüfen: Schichtsoll erreicht?"],
        hints: [
          "Die Kopfzeile braucht den Namen. Was muss also vorher passieren?",
          "Erst Name und Kopfzeile, dann die Stunden, dann die Summe.",
          "Reihenfolge: Name, Kopfzeile, Stunden bewerten, Summe, Soll prüfen."
        ],
        explain: "So ist auch ein Papier-Schichtzettel aufgebaut: oben der Kopf, in der Mitte die Zeilen, unten die Summe." },
      { t: "code", h: "Schritt 1: Kopf und Stunden",
        task: `<p>Die Teile pro Stunde stehen schon in einer Liste. Ergänze:</p><ol><li>Frag nach dem Namen und zeig <b>Schichtzettel für …</b> an.</li><li>Geh die Liste mit einer Schleife durch und zeig für jede Stunde <b>… Teile</b> an.</li></ol><p>Bei der Eingabe Nico:</p><pre class="out">Schichtzettel für Nico
52 Teile
48 Teile
55 Teile
40 Teile</pre>`,
        starter: `stunden = [52, 48, 55, 40]\n`,
        inputs: "Nico",
        need: [{ re: "=\\s*input\\s*\\(", msg: "Frag mit input nach dem Namen und leg ihn in eine Kiste, zum Beispiel name = input(\"Name? \")" }, { re: "\\bfor\\s+\\w+\\s+in\\s+stunden\\s*:", msg: "Geh die Liste mit einer Schleife durch: for teile in stunden:" }],
        tests: [{ in: ["Nico"], out: "Schichtzettel für Nico\n52 Teile\n48 Teile\n55 Teile\n40 Teile" }, { in: ["Sam"], out: "Schichtzettel für Sam\n52 Teile\n48 Teile\n55 Teile\n40 Teile" }],
        hints: [
          "Zeile 2: name = input(\"Name? \") und Zeile 3: print(\"Schichtzettel für\", name)",
          "Dann die Schleife: for teile in stunden: In jeder Runde liegt eine Stundenzahl in der Kiste teile.",
          "Unter der for-Zeile, eingerückt: print(teile, \"Teile\")"
        ],
        solution: `stunden = [52, 48, 55, 40]\nname = input("Name? ")\nprint("Schichtzettel für", name)\nfor teile in stunden:\n    print(teile, "Teile")`,
        explain: [
          "Die Teile pro Stunde als Liste.",
          "Nach dem Namen fragen. Ein Name bleibt Text, also kein int.",
          "Die Kopfzeile mit dem Namen anzeigen.",
          "Für jede Stundenzahl in der Liste:",
          "Die Zahl mit dem Wort Teile dahinter anzeigen."
        ] },
      { t: "pick", h: "Kurz nachgedacht",
        html: `<p>In der Schleife soll jede Stunde bewertet werden. Wo muss das if stehen?</p>`,
        mono: true, fix: true,
        opts: [
          ["for teile in stunden:\n    if teile >= 50:\n        print(teile, \"Teile: gut\")", true, "Richtig. Das if ist in die Schleife eingerückt, also läuft es in jeder Runde. Was zum if gehört, ist noch weiter eingerückt: 8 Leerzeichen."],
          ["for teile in stunden:\n    print(teile, \"Teile\")\nif teile >= 50:\n    print(teile, \"Teile: gut\")", false, "Hier steht das if nach der Schleife. Es läuft nur einmal, mit der letzten Stunde."]
        ] },
      { t: "code", h: "Schritt 2: Jede Stunde bewerten",
        task: `<p>Jetzt soll statt <i>52 Teile</i> eine Bewertung erscheinen. Ersetze das print in der Schleife durch if, elif und else:</p><ul><li>ab 50: <b>52 Teile: gut</b></li><li>ab 45: <b>48 Teile: ok</b></li><li>sonst: <b>40 Teile: zu wenig</b></li></ul><pre class="out">Schichtzettel für Nico
52 Teile: gut
48 Teile: ok
55 Teile: gut
40 Teile: zu wenig</pre><p class="small muted">Die Zeilen unter if, elif und else bekommen 8 Leerzeichen, weil sie in der Schleife <b>und</b> im if stehen.</p>`,
        starter: `stunden = [52, 48, 55, 40]\nname = input("Name? ")\nprint("Schichtzettel für", name)\nfor teile in stunden:\n    print(teile, "Teile")`,
        inputs: "Nico",
        need: [{ re: "\\n\\s+if\\s+teile", msg: "Das if muss in der Schleife stehen, also eingerückt: if teile >= 50:" }, { re: "\\n\\s+elif\\b", msg: "Benutze elif für den mittleren Fall (ab 45)." }, { re: "\\n\\s+else\\s*:", msg: "Benutze else: für zu wenig." }],
        tests: [{ in: ["Nico"], out: "Schichtzettel für Nico\n52 Teile: gut\n48 Teile: ok\n55 Teile: gut\n40 Teile: zu wenig" }],
        hints: [
          "Zeile 5 wird zu: if teile >= 50: (4 Leerzeichen davor). Darunter mit 8 Leerzeichen: print(teile, \"Teile: gut\")",
          "Dann elif teile >= 45: mit print(teile, \"Teile: ok\") und else: mit print(teile, \"Teile: zu wenig\").",
          "Schau dir die Lösung an und achte besonders auf die Leerzeichen am Zeilenanfang."
        ],
        solution: `stunden = [52, 48, 55, 40]\nname = input("Name? ")\nprint("Schichtzettel für", name)\nfor teile in stunden:\n    if teile >= 50:\n        print(teile, "Teile: gut")\n    elif teile >= 45:\n        print(teile, "Teile: ok")\n    else:\n        print(teile, "Teile: zu wenig")`,
        explain: [
          "Die Teile pro Stunde als Liste.",
          "Nach dem Namen fragen.",
          "Kopfzeile anzeigen.",
          "Für jede Stundenzahl:",
          "Wenn es mindestens 50 Teile sind …",
          "… gut anzeigen.",
          "Sonst, wenn es mindestens 45 sind …",
          "… ok anzeigen.",
          "Sonst …",
          "… zu wenig anzeigen."
        ] },
      { t: "code", h: "Schritt 3: Summe und Schichtsoll",
        task: `<p>Zum Schluss kommt der Fuß des Zettels. Schreib <b>nach</b> der Schleife (also ohne Einrückung):</p><ol><li>Die Summe aller Stunden: <b>Summe: 195</b></li><li>Bei mindestens 200 Teilen <b>Schichtsoll erreicht</b>, sonst <b>Es fehlen 5 Teile</b> (mit der richtigen Zahl).</li></ol><pre class="out">…
40 Teile: zu wenig
Summe: 195
Es fehlen 5 Teile</pre>`,
        starter: `stunden = [52, 48, 55, 40]\nname = input("Name? ")\nprint("Schichtzettel für", name)\nfor teile in stunden:\n    if teile >= 50:\n        print(teile, "Teile: gut")\n    elif teile >= 45:\n        print(teile, "Teile: ok")\n    else:\n        print(teile, "Teile: zu wenig")\n`,
        inputs: "Nico",
        need: [{ re: "\\n(\\w+)\\s*=\\s*sum\\s*\\(\\s*stunden\\s*\\)|\\nprint\\s*\\(.*sum\\s*\\(\\s*stunden", msg: "Rechne die Summe nach der Schleife (ohne Einrückung) aus, zum Beispiel summe = sum(stunden)" }, { re: "\\nif\\b", msg: "Prüfe das Schichtsoll mit einem if ganz links, nach der Schleife." }],
        tests: [{ in: ["Nico"], out: "Schichtzettel für Nico\n52 Teile: gut\n48 Teile: ok\n55 Teile: gut\n40 Teile: zu wenig\nSumme: 195\nEs fehlen 5 Teile" }],
        hints: [
          "Neue Zeile ganz links: summe = sum(stunden) und darunter print(\"Summe:\", summe)",
          "Dann if summe >= 200: mit print(\"Schichtsoll erreicht\") und else: mit print(\"Es fehlen\", 200 - summe, \"Teile\")",
          "Schau dir die Lösung an. Die letzten 5 Zeilen stehen alle ganz links bzw. mit 4 Leerzeichen."
        ],
        solution: `stunden = [52, 48, 55, 40]\nname = input("Name? ")\nprint("Schichtzettel für", name)\nfor teile in stunden:\n    if teile >= 50:\n        print(teile, "Teile: gut")\n    elif teile >= 45:\n        print(teile, "Teile: ok")\n    else:\n        print(teile, "Teile: zu wenig")\nsumme = sum(stunden)\nprint("Summe:", summe)\nif summe >= 200:\n    print("Schichtsoll erreicht")\nelse:\n    print("Es fehlen", 200 - summe, "Teile")`,
        explain: [
          "Die Teile pro Stunde als Liste.",
          "Nach dem Namen fragen.",
          "Kopfzeile anzeigen.",
          "Für jede Stundenzahl:",
          "Mindestens 50?",
          "Dann gut.",
          "Sonst mindestens 45?",
          "Dann ok.",
          "Sonst …",
          "… zu wenig.",
          "Nach der Schleife: alle Stunden zusammenzählen.",
          "Summe anzeigen.",
          "Mindestens 200 Teile in der Schicht?",
          "Dann: Schichtsoll erreicht.",
          "Sonst …",
          "… ausrechnen, wie viele fehlen, und anzeigen."
        ] },
      { t: "text", h: "Geschafft!",
        html: `<p>Dein Schichtzettel geht eine ganze Liste durch, bewertet jede Zeile und rechnet am Ende zusammen. Das ist schon richtige Programmier-Arbeit.</p>
<p><b>Ideen zum Weiterspielen</b> in der Spielwiese (unter Mehr):</p>
<ul><li>Ändere die Zahlen in der Liste oder füg eine fünfte Stunde hinzu. Das Programm passt sich von selbst an.</li>
<li>Zeig mit <code>len(stunden)</code> an, wie viele Stunden gearbeitet wurden.</li></ul>
<p>Jetzt fehlt nur noch die Abschlussprüfung von Stufe 0. Danach geht es mit Stufe 1 weiter.</p>` },
      { t: "quiz", q: "Welche Sätze zu deinem Schichtzettel stimmen?",
        opts: [
          ["Das if in der Schleife läuft einmal pro Stunde.", true, "Es ist eingerückt und gehört damit zur Schleife."],
          ["Die Zeilen unter if in der Schleife haben 8 Leerzeichen.", true, "4 für die Schleife und 4 für das if."],
          ["sum(stunden) muss in der Schleife stehen.", false, "Die Summe braucht man nur einmal, also nach der Schleife."],
          ["Bei 48 Teilen erscheint „ok“, weil 48 nicht ab 50, aber ab 45 ist.", true, "Die erste Frage ist Nein, die zweite Ja."],
          ["Kommt eine fünfte Stunde in die Liste, muss man die Schleife ändern.", false, "Die Schleife geht automatisch alle Fächer durch, egal wie viele."]
        ] }
    ]
  }
]);

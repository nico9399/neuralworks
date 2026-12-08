// Neuralworks – Stufe 0: Erste Schritte (ganz ohne Vorwissen), Lektionen 1 bis 9
// plus zwei Wiederholungen ohne neuen Stoff (wdh: true): nach Lektion 5 und als Abschlussprüfung nach Lektion 9
// Leichte Schritt-Typen zusätzlich zu text, code und quiz:
//   pick  = „Was kommt raus?“ – eine Antwort antippen (opts: [Text, richtig?, Erklärung])
//   gap   = Lücke füllen (code mit ___, answers: erlaubte Antworten je Lücke)
//   order = Zeilen in die richtige Reihenfolge bringen (lines in richtiger Reihenfolge)
//   find  = Fehler finden: falsche Zeile antippen (lines, bad = Nummer ab 0, fix, why, ok = Erklärungen für richtige Zeilen)
window.NW = window.NW || {};
NW.LEKTIONEN = NW.LEKTIONEN || {};
NW.LEKTIONEN.s0 = [
  {
    id: "s0-l1", titel: "Was ist ein Programm?", min: 10,
    schritte: [
      { t: "text", h: "Eine Arbeitsanweisung für den Computer",
        html: `<p>Kennst du Arbeitsanweisungen an einer Maschine? Da steht zum Beispiel:</p>
<ol><li>Teil einlegen</li><li>Startknopf drücken</li><li>Teil entnehmen</li><li>Teil prüfen</li></ol>
<p>Ein <button class="gl" data-g="programm">Programm</button> ist genau das: eine Liste von Schritten, nur für den Computer.</p>
<p>Der Computer ist dabei wie ein sehr fleißiger, aber sturer Kollege: Er macht <b>genau</b> das, was dasteht. Nicht mehr und nicht weniger. Und immer <b>von oben nach unten</b>.</p>
<p class="note small">In dieser Lektion musst du nichts tippen. Du tippst nur Antworten an.</p>` },
      { t: "order", h: "Bring die Schritte in die richtige Reihenfolge",
        task: `<p>Hier ist eine Arbeitsanweisung durcheinandergeraten. Schieb die Schritte mit den Pfeilen an die richtige Stelle. Dann tippe auf <b>Prüfen</b>.</p>`,
        lines: ["Maschine einschalten", "Teil einlegen", "Startknopf drücken", "Teil entnehmen", "Teil prüfen"],
        hints: [
          "Was muss passieren, bevor die Maschine überhaupt etwas tun kann?",
          "Zuerst die Maschine einschalten, ganz am Ende wird geprüft.",
          "Reihenfolge: einschalten, einlegen, Start, entnehmen, prüfen."
        ],
        explain: "Genau so liest der Computer ein Programm: Schritt 1, dann Schritt 2, dann Schritt 3. Vertauschte Schritte führen zu einem falschen Ergebnis, auch beim Computer." },
      { t: "text", h: "So sieht ein Schritt in Python aus",
        html: `<p><button class="gl" data-g="python">Python</button> ist eine Sprache, die du schreibst und der Computer versteht. Ein Schritt heißt dort <button class="gl" data-g="anweisung">Anweisung</button>. Hier ist deine erste:</p>
<pre><code>print("Guten Morgen")</code></pre>
<p>Das Wort <button class="gl" data-g="print">print</button> heißt: <b>Zeig etwas an.</b> Was angezeigt werden soll, steht in den Klammern.</p>
<p>Der Computer zeigt dann das hier an. Das nennt man die <button class="gl" data-g="ausgabe">Ausgabe</button>:</p>
<pre class="out">Guten Morgen</pre>
<p>Die Anführungszeichen <code>"</code> zeigt er nicht an. Sie sagen ihm nur: Hier fängt der Text an, und hier hört er auf.</p>` },
      { t: "pick", h: "Was zeigt der Computer an?",
        html: `<p>Diese Zeile steht im Programm:</p><pre><code>print("Feierabend")</code></pre><p>Was erscheint in der Ausgabe?</p>`,
        mono: true,
        opts: [
          ["Feierabend", true, "Genau. Der Computer zeigt den Text an, ohne die Anführungszeichen."],
          ["\"Feierabend\"", false, "Fast. Die Anführungszeichen markieren nur Anfang und Ende. Angezeigt werden sie nicht."],
          ["print(\"Feierabend\")", false, "Die ganze Zeile ist die Anweisung. Angezeigt wird nur, was zwischen den Anführungszeichen steht."],
          ["Nichts", false, "print heißt „zeig an“. Es erscheint also auf jeden Fall etwas."]
        ] },
      { t: "pick", h: "Zwei Zeilen: Was kommt zuerst?",
        html: `<p>Jetzt hat das Programm zwei Zeilen:</p><pre><code>print("Schicht beginnt")
print("Pause")</code></pre><p>Wie sieht die Ausgabe aus?</p>`,
        mono: true, fix: true,
        opts: [
          ["Schicht beginnt\nPause", true, "Richtig. Der Computer arbeitet von oben nach unten. Jedes print beginnt eine neue Zeile."],
          ["Pause\nSchicht beginnt", false, "Der Computer liest von oben nach unten, wie du. Die obere Zeile kommt also zuerst."],
          ["Schicht beginnt Pause", false, "Jedes print beginnt in einer neuen Zeile. Die beiden Texte stehen also untereinander."]
        ] },
      { t: "order", h: "Jetzt mit echtem Python",
        task: `<p>Das Programm soll genau diese Ausgabe erzeugen:</p><pre class="out">Teil einlegen
Start drücken
Teil prüfen</pre><p>Bring die Zeilen in die richtige Reihenfolge.</p>`,
        mono: true,
        lines: ["print(\"Teil einlegen\")", "print(\"Start drücken\")", "print(\"Teil prüfen\")"],
        hints: [
          "Schau auf die Ausgabe: Welcher Text steht dort ganz oben?",
          "Die Zeile mit „Teil einlegen“ muss nach oben.",
          "Reihenfolge: einlegen, Start drücken, prüfen. Genau wie in der Ausgabe."
        ],
        out: "Teil einlegen\nStart drücken\nTeil prüfen",
        explain: "Die Reihenfolge der Zeilen im Programm ist auch die Reihenfolge in der Ausgabe." },
      { t: "pick", h: "Der Computer denkt nicht mit",
        html: `<p>Hier hat sich jemand vertippt:</p><pre><code>print("Gutn Morgen")</code></pre><p>Was zeigt der Computer an?</p>`,
        mono: true, fix: true,
        opts: [
          ["Guten Morgen", false, "Schön wär's. Der Computer verbessert keine Tippfehler im Text. Er zeigt genau das an, was dasteht."],
          ["Gutn Morgen", true, "Richtig. Der Computer macht genau, was dasteht, auch mit Tippfehler. Er denkt nicht mit."],
          ["Eine Fehlermeldung", false, "Für den Computer ist das ein ganz normaler Text. Ob die Wörter richtig geschrieben sind, prüft er nicht."]
        ] },
      { t: "text", h: "Das hast du gelernt",
        html: `<ul><li>Ein <button class="gl" data-g="programm">Programm</button> ist eine Liste von Schritten, wie eine Arbeitsanweisung.</li>
<li>Der Computer macht genau, was dasteht, immer von oben nach unten.</li>
<li><code>print("…")</code> zeigt den Text zwischen den Anführungszeichen an.</li></ul>
<p>Die unterstrichenen Wörter kannst du antippen. Dann erscheint eine kurze Erklärung. Alle Wörter findest du auch unter <b>Mehr → Wörterbuch</b>.</p>
<p>Zum Schluss kommt ein kleines Quiz. Die Fragen tauchen in ein paar Tagen unter <b>Wiederholen</b> wieder auf, damit du sie dir merkst.</p>` },
      { t: "quiz", q: "Welche Sätze stimmen?",
        opts: [
          ["Ein Programm ist eine Liste von Schritten für den Computer.", true, "Genau, wie eine Arbeitsanweisung."],
          ["Der Computer liest ein Programm von unten nach oben.", false, "Von oben nach unten, so wie du einen Text liest."],
          ["print(\"Hallo\") zeigt Hallo an.", true, "print heißt „zeig an“, angezeigt wird der Text ohne Anführungszeichen."],
          ["Der Computer verbessert Tippfehler im Text automatisch.", false, "Nein, er zeigt genau das an, was dasteht."],
          ["Jedes print beginnt eine neue Zeile in der Ausgabe.", true, "Deshalb stehen zwei print-Texte untereinander."]
        ] }
    ]
  },
  {
    id: "s0-l2", titel: "Der Computer sagt etwas", min: 15,
    schritte: [
      { t: "text", h: "Die drei Teile von print",
        html: `<p>Schau dir die Zeile einmal ganz genau an. Sie hat drei Teile:</p>
<pre><code>print("Pause")</code></pre>
<ol><li><b>print</b> sagt: Zeig etwas an.</li>
<li>Die <button class="gl" data-g="klammern">Klammern</button> <code>( )</code> sagen: Das hier drin.</li>
<li>Die <button class="gl" data-g="anfuehrungszeichen">Anführungszeichen</button> <code>" "</code> sagen: Das ist ein <button class="gl" data-g="text">Text</button>.</li></ol>
<p>Stell dir die Anführungszeichen wie die beiden Enden eines Klebebands um ein Paket vor: Alles dazwischen gehört zusammen.</p>` },
      { t: "gap", h: "Fülle die Lücke",
        task: `<p>Der Computer soll <b>Feierabend!</b> anzeigen. Tippe das fehlende Wort in das Kästchen.</p>`,
        code: `print("___")`,
        answers: [["Feierabend!"]],
        out: "Feierabend!",
        hints: [
          "In die Lücke kommt genau der Text, der angezeigt werden soll.",
          "Achte auf das Ausrufezeichen am Ende.",
          "Tippe: Feierabend!"
        ],
        explain: "Zwischen den Anführungszeichen steht genau der Text, den der Computer anzeigt." },
      { t: "gap", h: "Welches Wort fehlt?",
        task: `<p>Diesmal fehlt das Wort, das „Zeig an“ bedeutet.</p>`,
        code: `___("Pause")`,
        answers: [["print"]],
        out: "Pause",
        hints: [
          "Es ist ein englisches Wort und heißt „drucken“.",
          "Es fängt mit p an und hat 5 Buchstaben.",
          "Tippe: print (klein geschrieben)"
        ],
        explain: "print wird immer klein geschrieben. Print oder PRINT versteht Python nicht." },
      { t: "pick", h: "Welche Zeile ist richtig?",
        html: `<p>Nur eine dieser Zeilen funktioniert. Welche?</p>`,
        mono: true,
        opts: [
          ["print(\"Hallo\")", true, "Richtig: print, Klammern auf, Text in Anführungszeichen, Klammern zu."],
          ["print(Hallo)", false, "Hier fehlen die Anführungszeichen. Ohne sie weiß der Computer nicht, dass Hallo ein Text ist."],
          ["print \"Hallo\"", false, "Hier fehlen die Klammern. Ohne Klammern weiß der Computer nicht, was angezeigt werden soll."],
          ["Print(\"Hallo\")", false, "Fast. Aber Print ist groß geschrieben. Python unterscheidet groß und klein, es muss print heißen."]
        ] },
      { t: "gap", h: "Zwei Lücken",
        task: `<p>Hier fehlen die beiden Anführungszeichen. Tippe in jedes Kästchen ein <code>"</code>.</p><p class="small muted">Am Handy findest du das Zeichen auf der Zahlen-Tastatur (Taste 123).</p>`,
        code: `print(___Teil fertig___)`,
        answers: [["\"", "'"], ["\"", "'"]],
        out: "Teil fertig",
        hints: [
          "Ein Text braucht ein Zeichen am Anfang und eins am Ende.",
          "Das Zeichen sieht aus wie zwei kleine Striche oben: \"",
          "In beide Kästchen kommt: \""
        ],
        explain: "Anfang und Ende eines Textes werden immer mit Anführungszeichen markiert." },
      { t: "pick", h: "Was kommt raus?",
        html: `<pre><code>print("Linie 3")
print("läuft")</code></pre><p>Wie sieht die Ausgabe aus?</p>`,
        mono: true, fix: true,
        opts: [
          ["Linie 3\nläuft", true, "Richtig. Zwei print, also zwei Zeilen, von oben nach unten."],
          ["Linie 3 läuft", false, "Jedes print beginnt eine neue Zeile. Die Texte stehen also untereinander."],
          ["\"Linie 3\"\n\"läuft\"", false, "Die Anführungszeichen werden nicht angezeigt."]
        ] },
      { t: "find", h: "Fehler finden: Wo hakt es?",
        task: `<p>Neue Übung: Eine Zeile in diesem Programm ist falsch. Tippe sie an.</p><p class="small muted">Denk an die drei Teile von print: das Wort print, die Klammern und die Anführungszeichen.</p>`,
        lines: ["print(\"Guten Morgen\")", "print(\"Linie 4 läuft\")", "print(Schicht 2)", "print(\"Feierabend\")"],
        bad: 2,
        fix: "print(\"Schicht 2\")",
        why: "Bei Schicht 2 fehlen die Anführungszeichen. Ohne sie weiß der Computer nicht, dass das ein Text ist, und meldet einen Fehler.",
        ok: { 0: "print, Klammern, Text in Anführungszeichen: alles da.", 1: "Alles da. Zahlen und Umlaute im Text sind kein Problem.", 3: "Auch das Ausrufezeichen darf im Text stehen." },
        hints: [
          "Prüf bei jeder Zeile: Steht der Text zwischen zwei Anführungszeichen?",
          "Schau dir die Zeile mit der Schicht genau an.",
          "Zeile 3: Dort fehlen die Anführungszeichen."
        ] },
      { t: "text", h: "Jetzt tippst du selbst",
        html: `<p>Gleich schreibst du deine erste Zeile selbst. So geht's:</p>
<ol><li>Tippe in das Feld mit dem Code. Das ist der <button class="gl" data-g="editor">Editor</button>.</li>
<li>Über der Tastatur gibt es eine Leiste mit Zeichen wie <code>(</code> <code>)</code> und <code>"</code>. Die helfen dir am Handy.</li>
<li><b>Ausführen</b> zeigt dir, was dein Code anzeigt.</li>
<li><b>Prüfen</b> sagt dir, ob die Aufgabe gelöst ist.</li></ol>
<p>Beim ersten Mal lädt die App Python (ca. 14 MB). Das dauert einen Moment, am besten im WLAN.</p>
<p class="note small">Wenn etwas Rotes erscheint: kein Problem. Das ist eine <button class="gl" data-g="fehlermeldung">Fehlermeldung</button> und hilft dir, den Fehler zu finden.</p>` },
      { t: "code", h: "Eine Zeile dazuschreiben",
        task: `<p>Eine Zeile ist schon da. Schreib darunter eine zweite Zeile, sodass die Ausgabe so aussieht:</p><pre class="out">Guten Morgen
Schicht 1</pre>`,
        starter: `print("Guten Morgen")\n`,
        tests: [{ in: [], out: "Guten Morgen\nSchicht 1" }],
        hints: [
          "Tippe in die zweite Zeile, unter print(\"Guten Morgen\").",
          "Die neue Zeile sieht genauso aus wie die erste, nur mit einem anderen Text.",
          "Tippe in Zeile 2: print(\"Schicht 1\")"
        ],
        solution: `print("Guten Morgen")\nprint("Schicht 1")`,
        explain: [
          "Diese Zeile war schon da. Sie zeigt Guten Morgen an.",
          "Deine neue Zeile. Sie zeigt Schicht 1 an, in einer neuen Zeile darunter."
        ] },
      { t: "code", h: "Ganz allein",
        task: `<p>Jetzt ist das Feld leer. Schreib eine Zeile, die genau das anzeigt:</p><pre class="out">Ich lerne Python</pre>`,
        starter: `# Schreib deine Zeile unter diese Zeile. Zeilen mit # beachtet der Computer nicht.\n`,
        tests: [{ in: [], out: "Ich lerne Python" }],
        hints: [
          "Du brauchst print, Klammern und Anführungszeichen. Wie in der Aufgabe davor.",
          "So ist sie aufgebaut: print(\"…\"). Statt … kommt dein Text.",
          "Tippe: print(\"Ich lerne Python\")"
        ],
        solution: `print("Ich lerne Python")`,
        explain: [
          "print zeigt an, was in den Klammern steht. Der Text steht in Anführungszeichen."
        ] },
      { t: "text", h: "Das hast du gelernt",
        html: `<ul><li><code>print</code> wird immer klein geschrieben.</li>
<li>Dahinter kommen Klammern: <code>( )</code></li>
<li>Der Text steht in Anführungszeichen: <code>"Text"</code></li>
<li>Du hast deine ersten zwei Python-Zeilen selbst geschrieben. Stark!</li></ul>
<p>Fachwort zum Merken: Programmierer nennen einen Text in Anführungszeichen <button class="gl" data-g="text">String</button>. Du kannst aber auch einfach „Text“ sagen.</p>` },
      { t: "quiz", q: "Welche Sätze zu print stimmen?",
        opts: [
          ["print muss klein geschrieben werden.", true, "Print oder PRINT versteht Python nicht."],
          ["Ein Text braucht Anführungszeichen am Anfang und am Ende.", true, "Daran erkennt der Computer, wo der Text anfängt und aufhört."],
          ["Die Klammern hinter print darf man weglassen.", false, "Die Klammern gehören dazu. Ohne sie gibt es eine Fehlermeldung."],
          ["Die Anführungszeichen erscheinen in der Ausgabe.", false, "Sie markieren nur den Text, angezeigt werden sie nicht."],
          ["Eine rote Fehlermeldung ist normal und hilft beim Finden des Fehlers.", true, "Genau. Auch Profis bekommen ständig Fehlermeldungen."]
        ] }
    ]
  },
  {
    id: "s0-l3", titel: "Fehler sind deine Helfer", min: 12,
    schritte: [
      { t: "text", h: "Wie eine Störungsmeldung an der Maschine",
        html: `<p>Wenn eine Maschine stehen bleibt, zeigt sie oft eine Störungsmeldung an. Zum Beispiel: <i>„Störung 12: Tür offen, Station 3“</i>. Da steht <b>was</b> los ist und <b>wo</b>.</p>
<p>Eine <button class="gl" data-g="fehlermeldung">Fehlermeldung</button> in Python funktioniert genauso. Wenn der Computer eine Zeile nicht versteht, hört er auf und meldet sich. In der App sieht das so aus:</p>
<div class="errbox"><b>SyntaxError in Zeile 2</b><p>Python versteht die Schreibweise nicht. Prüfe Klammern, Anführungszeichen und Doppelpunkte in dieser Zeile oder der Zeile davor.</p></div>
<ul><li>Ganz oben steht die <b>Art</b> des Fehlers, hier <button class="gl" data-g="syntaxerror">SyntaxError</button>.</li>
<li>Dahinter steht, <b>in welcher Zeile</b> es hakt.</li>
<li>Darunter steht eine Erklärung auf Deutsch.</li></ul>
<p>Ein Fehler ist also keine Strafe, sondern ein Hinweis. Auch Profis bekommen jeden Tag Fehlermeldungen.</p>
<p class="note small">Auch hier tippst du erst am Ende selbst.</p>` },
      { t: "pick", h: "Wo ist der Fehler?",
        html: `<p>Der Computer meldet:</p><div class="errbox"><b>SyntaxError in Zeile 2</b></div><p>So sieht das Programm aus:</p><pre><code>print("Guten Morgen")
print("Schicht 2)
print("Linie 4")</code></pre><p>Was ist in Zeile 2 falsch?</p>`,
        opts: [
          ["Am Ende des Textes fehlt das Anführungszeichen.", true, "Genau. Der Text fängt mit \" an, hört aber nie auf. Richtig wäre: print(\"Schicht 2\")"],
          ["Das Wort print ist falsch geschrieben.", false, "Schau noch mal genau hin: print ist richtig geschrieben. Es fehlt etwas anderes."],
          ["Schicht 2 darf keine Zahl enthalten.", false, "Zahlen in einem Text sind völlig in Ordnung. Der Fehler liegt bei den Anführungszeichen."]
        ] },
      { t: "pick", h: "Ein großes P",
        html: `<p>Diese Zeile führt zu einem Fehler:</p><pre><code>Print("Pause")</code></pre><div class="errbox"><b>NameError in Zeile 1</b><code class="block">name 'Print' is not defined</code></div><p>Was will der Computer damit sagen?</p>`,
        opts: [
          ["Er kennt das Wort Print nicht, weil es großgeschrieben ist.", true, "Richtig. Für Python sind Print und print zwei verschiedene Wörter. Er kennt nur print."],
          ["Der Text Pause ist falsch geschrieben.", false, "Der Text ist in Ordnung. Die Meldung nennt 'Print', also geht es um dieses Wort."],
          ["Die Klammern fehlen.", false, "Die Klammern sind da. Die Meldung sagt: Das Wort 'Print' kennt er nicht."]
        ] },
      { t: "text", h: "Englisch lesen, ohne Englisch zu können",
        html: `<p>Die Meldung selbst ist auf Englisch. Das ist nicht schlimm. Zwei Arten kommen am Anfang fast immer vor:</p>
<ul><li><button class="gl" data-g="syntaxerror">SyntaxError</button>: „Schreibweise falsch“. Meist fehlt eine Klammer oder ein Anführungszeichen.</li>
<li><button class="gl" data-g="nameerror">NameError</button>: „Name unbekannt“. Meist ein Tippfehler oder Groß- statt Kleinschreibung.</li></ul>
<p>Die App erklärt dir jeden Fehler zusätzlich auf Deutsch und markiert die Zeile im Editor rot.</p>
<p class="note small">Manchmal steckt der Fehler in der Zeile <b>davor</b>. Zum Beispiel, wenn dort eine Klammer nicht zugemacht wurde. Dann schau dir beide Zeilen an.</p>` },
      { t: "pick", h: "Welche Art Fehler?",
        html: `<pre><code>print("Ende der Schicht"</code></pre><p>Welche Fehlermeldung kommt?</p>`,
        opts: [
          ["SyntaxError, weil die Klammer am Ende fehlt", true, "Genau. Die Klammer wird geöffnet, aber nie geschlossen. Die Schreibweise stimmt also nicht."],
          ["NameError, weil print unbekannt ist", false, "print ist richtig geschrieben, das kennt der Computer. Es fehlt ein Zeichen am Ende."],
          ["Gar keine, der Computer ergänzt die Klammer", false, "Der Computer ergänzt nie etwas von selbst. Er macht genau, was dasteht."]
        ] },
      { t: "find", h: "Fehler finden: Name unbekannt",
        task: `<p>Der Computer meldet:</p><div class="errbox"><b>NameError</b><code class="block">name 'prnt' is not defined</code></div><p>Tippe die Zeile an, in der der Fehler steckt.</p>`,
        lines: ["print(\"Auftrag 4711\")", "print(\"Teile: 350\")", "prnt(\"Status: fertig\")"],
        bad: 2,
        fix: "print(\"Status: fertig\")",
        why: "In Zeile 3 fehlt das i in print. Die Meldung verrät es: Sie nennt das Wort prnt, das kennt der Computer nicht.",
        ok: { 0: "print ist richtig geschrieben. Die Zahl im Text ist kein Problem.", 1: "Diese Zeile ist richtig. Schau, welches Wort in der Meldung steht." },
        hints: [
          "Die Meldung nennt ein Wort in Anführungszeichen. Such dieses Wort im Programm.",
          "Gesucht ist das Wort prnt.",
          "Zeile 3: prnt statt print."
        ] },
      { t: "gap", h: "Repariere die Zeile",
        task: `<p>Hier fehlt am Ende ein Zeichen. Tippe es in das Kästchen.</p>`,
        code: `print("Pause"___`,
        answers: [[")"]],
        out: "Pause",
        hints: [
          "Zähl die Klammern: Wie viele werden geöffnet, wie viele geschlossen?",
          "Eine Klammer ist offen, aber keine ist zu.",
          "Tippe: )"
        ],
        explain: "Jede Klammer, die aufgeht, muss auch wieder zugehen. Wie bei einer Tür." },
      { t: "code", h: "Finde und repariere zwei Fehler",
        task: `<p>Dieses Programm hat <b>zwei</b> Fehler. Tippe zuerst auf <b>Ausführen</b> und lies die Fehlermeldung. Repariere dann den Fehler und führe es noch mal aus. So lange, bis diese Ausgabe erscheint:</p><pre class="out">Guten Morgen
Schicht 2
Linie 4</pre>`,
        starter: `print("Guten Morgen")\nprint("Schicht 2)\nPrint("Linie 4")\n`,
        tests: [{ in: [], out: "Guten Morgen\nSchicht 2\nLinie 4" }],
        hints: [
          "Die erste Meldung nennt Zeile 2. Was fehlt dort am Ende des Textes?",
          "In Zeile 2 fehlt ein \" nach Schicht 2. In Zeile 3 stimmt die Groß- und Kleinschreibung nicht.",
          "Zeile 2: print(\"Schicht 2\") und Zeile 3: print(\"Linie 4\") mit kleinem p."
        ],
        solution: `print("Guten Morgen")\nprint("Schicht 2")\nprint("Linie 4")`,
        explain: [
          "Diese Zeile war schon richtig.",
          "Hier fehlte das Anführungszeichen am Ende des Textes.",
          "Hier war Print großgeschrieben. Python kennt nur print mit kleinem p."
        ] },
      { t: "code", h: "Noch ein Fehler",
        task: `<p>Auch hier stimmt etwas nicht. Führe es aus, lies die Meldung und repariere es. Die Ausgabe soll sein:</p><pre class="out">Feierabend</pre>`,
        starter: `print(Feierabend)\n`,
        tests: [{ in: [], out: "Feierabend" }],
        hints: [
          "Die Meldung sagt NameError: Der Computer hält Feierabend für einen Namen, den er nicht kennt.",
          "Woran erkennt der Computer, dass etwas ein Text ist?",
          "Setz den Text in Anführungszeichen: print(\"Feierabend\")"
        ],
        solution: `print("Feierabend")`,
        explain: [
          "Ohne Anführungszeichen sucht der Computer nach etwas, das Feierabend heißt. Mit Anführungszeichen weiß er: Das ist ein Text."
        ] },
      { t: "text", h: "Das hast du gelernt",
        html: `<ul><li>Eine Fehlermeldung sagt dir, <b>was</b> los ist und <b>in welcher Zeile</b>.</li>
<li><b>SyntaxError</b>: Schreibweise falsch, oft fehlt eine Klammer oder ein Anführungszeichen.</li>
<li><b>NameError</b>: Ein Wort ist unbekannt, oft ein Tippfehler oder ein großer Anfangsbuchstabe.</li>
<li>So gehst du vor: Ausführen, Meldung lesen, Zeile anschauen, reparieren, noch mal ausführen.</li></ul>` },
      { t: "quiz", q: "Welche Sätze zu Fehlermeldungen stimmen?",
        opts: [
          ["Eine Fehlermeldung nennt die Zeile, in der es hakt.", true, "Genau. Manchmal liegt der Fehler auch in der Zeile davor."],
          ["Bei einem Fehler ist das ganze Programm kaputt.", false, "Meist ist es nur ein einziges Zeichen. Repariert man es, läuft alles."],
          ["SyntaxError heißt: Die Schreibweise stimmt nicht.", true, "Zum Beispiel eine fehlende Klammer oder ein fehlendes Anführungszeichen."],
          ["NameError kommt oft von Print mit großem P.", true, "Python unterscheidet groß und klein und kennt nur print."],
          ["Der Computer repariert kleine Fehler selbst.", false, "Nein, er macht genau, was dasteht, und meldet sich bei Fehlern."]
        ] }
    ]
  },
  {
    id: "s0-l4", titel: "Der Computer rechnet", min: 12,
    schritte: [
      { t: "text", h: "Ein Taschenrechner, der nie müde wird",
        html: `<p>Python kann rechnen. Du schreibst die Rechnung einfach in die Klammern von print:</p>
<pre><code>print(350 + 410)</code></pre>
<p>Die Ausgabe ist das Ergebnis:</p>
<pre class="out">760</pre>
<p>Wichtig: Eine <button class="gl" data-g="zahl">Zahl</button> steht <b>ohne</b> Anführungszeichen. Nur dann rechnet der Computer.</p>
<p>Die <button class="gl" data-g="rechenzeichen">Rechenzeichen</button>:</p>
<ul><li><code>+</code> plus</li><li><code>-</code> minus</li><li><code>*</code> mal (ein Sternchen, kein x)</li><li><code>/</code> geteilt (ein Schrägstrich)</li></ul>` },
      { t: "pick", h: "Was kommt raus?",
        html: `<pre><code>print(120 + 80)</code></pre>`,
        mono: true,
        opts: [
          ["200", true, "Richtig. Ohne Anführungszeichen rechnet der Computer."],
          ["120 + 80", false, "Das käme nur raus, wenn die Rechnung in Anführungszeichen stünde. Hier rechnet er."],
          ["12080", false, "Hier werden zwei Zahlen addiert, nicht aneinandergehängt."]
        ] },
      { t: "pick", h: "Und jetzt?",
        html: `<pre><code>print("120 + 80")</code></pre><p>Achte auf die Anführungszeichen.</p>`,
        mono: true,
        opts: [
          ["120 + 80", true, "Genau. In Anführungszeichen ist es ein Text. Den zeigt der Computer einfach an, ohne zu rechnen."],
          ["200", false, "Wegen der Anführungszeichen ist das ein Text, keine Rechnung. Der Computer zeigt ihn nur an."],
          ["Eine Fehlermeldung", false, "Das ist ein ganz normaler Text. Er wird angezeigt, nur nicht ausgerechnet."]
        ] },
      { t: "pick", h: "Welches Zeichen heißt „mal“?",
        html: `<p>Pro Kiste passen 25 Teile. Es sind 12 Kisten. Welche Zeile rechnet richtig?</p>`,
        mono: true,
        opts: [
          ["print(12 * 25)", true, "Richtig. Das Sternchen * heißt mal. Ergebnis: 300."],
          ["print(12 x 25)", false, "Ein x versteht Python nicht als mal. Es gibt einen SyntaxError."],
          ["print(12 : 25)", false, "Der Doppelpunkt ist kein Rechenzeichen. Mal ist das Sternchen *."]
        ] },
      { t: "gap", h: "Teile pro Stunde",
        task: `<p>In einer 8-Stunden-Schicht wurden 480 Teile gefertigt. Wie viele sind das pro Stunde? Tippe das richtige Rechenzeichen ein.</p>`,
        code: `print(480 ___ 8)`,
        answers: [["/"]],
        out: "60.0",
        hints: [
          "Die Teile werden auf die Stunden verteilt.",
          "Verteilen heißt teilen. Welches Zeichen steht für geteilt?",
          "Tippe: /"
        ],
        explain: "Beim Teilen kommt immer eine Kommazahl raus, deshalb 60.0. Python schreibt dabei einen Punkt statt eines Kommas." },
      { t: "pick", h: "Punkt statt Komma",
        html: `<pre><code>print(15 / 2)</code></pre>`,
        mono: true,
        opts: [
          ["7.5", true, "Richtig. Python schreibt Kommazahlen mit Punkt, wie im Englischen."],
          ["7,5", false, "Fast. Python benutzt einen Punkt statt eines Kommas."],
          ["7", false, "Python rechnet genau und lässt den Rest nicht weg."]
        ] },
      { t: "pick", h: "Punkt vor Strich",
        html: `<p>Wie in der Schule gilt: Mal und geteilt zuerst, dann plus und minus.</p><pre><code>print(2 + 3 * 4)</code></pre>`,
        mono: true,
        opts: [
          ["14", true, "Genau. Zuerst 3 * 4 = 12, dann 2 + 12 = 14."],
          ["20", false, "Das wäre (2 + 3) * 4. Ohne Klammern wird aber zuerst mal gerechnet."],
          ["234", false, "Hier wird gerechnet, nicht aneinandergehängt."]
        ] },
      { t: "find", h: "Fehler finden: Kein Fehler und trotzdem falsch",
        task: `<p>Eine Maschine braucht 2,5 Minuten pro Teil. Das Programm soll ausrechnen, wie lange 4 Teile dauern. Es kommt <b>keine</b> Fehlermeldung, aber die Ausgabe ist komisch:</p><pre class="out">Dauer in Minuten:
2 20</pre><p>Tippe die Zeile an, die falsch ist.</p>`,
        lines: ["print(\"Dauer in Minuten:\")", "print(2,5 * 4)"],
        bad: 1,
        fix: "print(2.5 * 4)",
        why: "Python schreibt Kommazahlen mit Punkt. Mit Komma denkt Python, es sind zwei Dinge: die 2 und die Rechnung 5 * 4. Deshalb zeigt es 2 und 20 an. Richtig ist 2.5, dann kommt 10.0 heraus.",
        ok: { 0: "Diese Zeile zeigt nur einen Text an. Sie stimmt." },
        hints: [
          "Wie schreibt Python Kommazahlen?",
          "Python nimmt einen Punkt statt eines Kommas.",
          "Zeile 2: 2,5 muss 2.5 heißen."
        ] },
      { t: "code", h: "Teile der Früh- und Spätschicht",
        task: `<p>Die Frühschicht hat 350 Teile gefertigt, die Spätschicht 410. Lass den Computer die Summe ausrechnen. Schreib die Rechnung in print, nicht das Ergebnis.</p><pre class="out">760</pre>`,
        starter: `# Schreib deine Zeile hier drunter\n`,
        need: [{ re: "350\\s*\\+\\s*410|410\\s*\\+\\s*350", msg: "Lass den Computer rechnen: Schreib 350 + 410 in die Klammern, nicht das Ergebnis." }],
        tests: [{ in: [], out: "760" }],
        hints: [
          "Du brauchst print und darin eine Rechnung mit +.",
          "Zahlen stehen ohne Anführungszeichen.",
          "Tippe: print(350 + 410)"
        ],
        solution: `print(350 + 410)`,
        explain: [
          "print zeigt das Ergebnis der Rechnung an. Ohne Anführungszeichen wird gerechnet."
        ] },
      { t: "code", h: "Gute Teile",
        task: `<p>Von 500 Teilen waren 12 Ausschuss. Wie viele gute Teile bleiben? Lass es den Computer ausrechnen.</p><pre class="out">488</pre>`,
        starter: `# Schreib deine Zeile hier drunter\n`,
        need: [{ re: "500\\s*-\\s*12", msg: "Lass den Computer rechnen: Schreib 500 - 12 in die Klammern." }],
        tests: [{ in: [], out: "488" }],
        hints: [
          "Ausschuss wird abgezogen.",
          "Das Zeichen für minus ist der kurze Strich -.",
          "Tippe: print(500 - 12)"
        ],
        solution: `print(500 - 12)`,
        explain: [
          "500 minus 12 ergibt 488 gute Teile."
        ] },
      { t: "text", h: "Das hast du gelernt",
        html: `<ul><li>Zahlen stehen <b>ohne</b> Anführungszeichen. Dann rechnet der Computer.</li>
<li>Rechenzeichen: <code>+</code> <code>-</code> <code>*</code> (mal) <code>/</code> (geteilt)</li>
<li>Kommazahlen haben einen Punkt: <code>7.5</code></li>
<li>Punkt vor Strich gilt auch hier. Mit Klammern kannst du die Reihenfolge ändern.</li></ul>` },
      { t: "quiz", q: "Welche Sätze zum Rechnen stimmen?",
        opts: [
          ["print(5 * 4) zeigt 20 an.", true, "Das Sternchen heißt mal."],
          ["print(\"5 * 4\") zeigt ebenfalls 20 an.", false, "In Anführungszeichen ist es ein Text. Angezeigt wird 5 * 4."],
          ["Kommazahlen schreibt Python mit einem Punkt.", true, "Zum Beispiel 7.5 statt 7,5."],
          ["Für mal benutzt man in Python den Buchstaben x.", false, "Mal ist das Sternchen *. Ein x gibt einen Fehler."],
          ["Beim Teilen mit / kommt immer eine Kommazahl heraus.", true, "Auch bei 480 / 8 kommt 60.0 heraus."]
        ] }
    ]
  },
  {
    id: "s0-l5", titel: "Werte merken: Variablen", min: 15,
    schritte: [
      { t: "text", h: "Eine Kiste mit Namen",
        html: `<p>Im Lager stehen Kisten mit einem Etikett, zum Beispiel <b>„Schrauben M6“</b>. Wer die Schrauben braucht, sucht nur das Etikett und findet den Inhalt.</p>
<p>Eine <button class="gl" data-g="variable">Variable</button> ist so eine Kiste mit Etikett. Du legst einen Wert hinein und kannst ihn später über den Namen wiederfinden:</p>
<pre><code>teile = 350</code></pre>
<p>Das heißt: <b>Leg 350 in die Kiste mit dem Namen teile.</b> Das Gleichheitszeichen bedeutet hier also „leg hinein“. Das nennt man <button class="gl" data-g="zuweisung">Zuweisung</button>.</p>
<p>Danach kannst du den Inhalt anzeigen:</p>
<pre><code>teile = 350
print(teile)</code></pre>
<pre class="out">350</pre>
<p>Achtung: Bei <code>print(teile)</code> stehen <b>keine</b> Anführungszeichen. Sonst würde der Computer das Wort „teile“ anzeigen statt den Inhalt der Kiste.</p>` },
      { t: "pick", h: "Was zeigt der Computer an?",
        html: `<pre><code>soll = 450
print(soll)</code></pre>`,
        mono: true,
        opts: [
          ["450", true, "Richtig. Der Computer schaut in die Kiste soll und zeigt den Inhalt an."],
          ["soll", false, "Das käme nur bei print(\"soll\") mit Anführungszeichen. Ohne zeigt er den Inhalt."],
          ["soll = 450", false, "Die erste Zeile legt nur den Wert in die Kiste. Angezeigt wird nur, was print bekommt."]
        ] },
      { t: "pick", h: "Mit Anführungszeichen",
        html: `<pre><code>soll = 450
print("soll")</code></pre>`,
        mono: true,
        opts: [
          ["soll", true, "Genau. Mit Anführungszeichen ist es ein Text. Der Computer zeigt das Wort, nicht den Inhalt der Kiste."],
          ["450", false, "Wegen der Anführungszeichen ist soll hier ein Text, kein Kistenname."],
          ["Eine Fehlermeldung", false, "Ein Text in Anführungszeichen ist immer erlaubt. Es wird einfach das Wort angezeigt."]
        ] },
      { t: "pick", h: "Neuer Inhalt",
        html: `<p>Eine Kiste hat immer nur einen Inhalt. Was passiert hier?</p><pre><code>teile = 100
teile = 150
print(teile)</code></pre>`,
        mono: true,
        opts: [
          ["150", true, "Richtig. Der neue Wert ersetzt den alten. Die 100 ist weg."],
          ["100", false, "Der Computer liest von oben nach unten. In Zeile 2 kommt ein neuer Inhalt in die Kiste."],
          ["250", false, "Es wird nichts addiert. Der alte Inhalt wird einfach ersetzt."]
        ] },
      { t: "gap", h: "Leg den Wert in die Kiste",
        task: `<p>Das Soll für heute ist 400 Teile. Fülle die Lücke so, dass der Computer 400 anzeigt.</p>`,
        code: `soll = ___\nprint(soll)`,
        answers: [["400"]],
        out: "400",
        hints: [
          "In die Lücke kommt der Wert, der in die Kiste soll.",
          "Es ist eine Zahl, also ohne Anführungszeichen.",
          "Tippe: 400"
        ],
        explain: "Links vom = steht der Name der Kiste, rechts der Inhalt." },
      { t: "order", h: "Erst die Kisten füllen, dann rechnen",
        task: `<p>Mit Variablen kann man auch rechnen. Bring die Zeilen in die richtige Reihenfolge, sodass am Ende das Ergebnis angezeigt wird:</p><pre class="out">760</pre>`,
        mono: true,
        lines: ["frueh = 350", "spaet = 410", "gesamt = frueh + spaet", "print(gesamt)"],
        hints: [
          "Der Computer kann nur in eine Kiste schauen, die schon gefüllt ist.",
          "Zuerst müssen frueh und spaet einen Wert bekommen. Angezeigt wird ganz am Ende.",
          "Reihenfolge: frueh, spaet, gesamt ausrechnen, print."
        ],
        out: "760",
        explain: "gesamt = frueh + spaet heißt: Schau in beide Kisten, rechne zusammen und leg das Ergebnis in die Kiste gesamt." },
      { t: "pick", h: "Welcher Name ist erlaubt?",
        html: `<p>Für Namen gibt es Regeln: keine Leerzeichen, nicht mit einer Ziffer anfangen. Statt Leerzeichen nimmt man einen Unterstrich <code>_</code>. Umlaute lässt man am besten weg.</p><p>Welcher Name ist gut?</p>`,
        mono: true,
        opts: [
          ["teile_pro_kiste", true, "Richtig. Klein geschrieben, Unterstriche statt Leerzeichen."],
          ["teile pro kiste", false, "Leerzeichen sind in Namen nicht erlaubt. Nimm Unterstriche: teile_pro_kiste"],
          ["2schicht", false, "Ein Name darf nicht mit einer Ziffer anfangen. Besser: schicht2"]
        ] },
      { t: "find", h: "Fehler finden: Tippfehler im Namen",
        task: `<p>Das Programm soll die guten Teile anzeigen. Der Computer meldet:</p><div class="errbox"><b>NameError</b><code class="block">name 'auschuss' is not defined</code></div><p>Tippe die Zeile an, die du reparieren musst.</p>`,
        lines: ["teile = 350", "ausschuss = 12", "gut = teile - auschuss", "print(gut)"],
        bad: 2,
        fix: "gut = teile - ausschuss",
        why: "In Zeile 3 fehlt ein s: auschuss statt ausschuss. Für den Computer ist das eine ganz andere Kiste, und die gibt es nicht. Der Name muss genau gleich geschrieben sein.",
        ok: { 0: "Hier wird die Kiste teile gefüllt. Das stimmt.", 1: "Hier heißt die Kiste ausschuss, mit zwei s. So ist es richtig. Wo steht der Name anders?", 3: "print(gut) zeigt den Inhalt der Kiste gut an. Das stimmt." },
        hints: [
          "Vergleiche den Namen in der Meldung mit den Namen im Programm.",
          "Zähle die s in ausschuss in Zeile 2 und in Zeile 3.",
          "Zeile 3: auschuss statt ausschuss."
        ] },
      { t: "code", h: "Rechne mit den Kisten",
        task: `<p>Zwei Kisten sind schon gefüllt. Schreib darunter zwei Zeilen:</p><ol><li>Leg die Summe von <code>frueh</code> und <code>spaet</code> in eine Kiste <code>gesamt</code>.</li><li>Zeig <code>gesamt</code> an.</li></ol><pre class="out">760</pre>`,
        starter: `frueh = 350\nspaet = 410\n`,
        need: [{ re: "frueh\\s*\\+\\s*spaet|spaet\\s*\\+\\s*frueh", msg: "Rechne mit den Namen der Kisten: frueh + spaet. Nicht mit den Zahlen." }],
        tests: [{ in: [], out: "760" }],
        hints: [
          "Die neue Kiste bekommt ihren Inhalt mit =, wie die beiden darüber.",
          "Zeile 3: gesamt = frueh + spaet",
          "Zeile 3: gesamt = frueh + spaet und Zeile 4: print(gesamt)"
        ],
        solution: `frueh = 350\nspaet = 410\ngesamt = frueh + spaet\nprint(gesamt)`,
        explain: [
          "Die Kiste frueh bekommt den Wert 350.",
          "Die Kiste spaet bekommt den Wert 410.",
          "Der Computer schaut in beide Kisten, rechnet 350 + 410 und legt 760 in die Kiste gesamt.",
          "print zeigt den Inhalt von gesamt an, ohne Anführungszeichen."
        ] },
      { t: "code", h: "Ganz allein: Teile im Lager",
        task: `<p>Im Lager stehen 12 Kisten mit je 25 Teilen. Schreib ein Programm mit drei Zeilen:</p><ol><li>Eine Variable <code>kisten</code> mit dem Wert 12</li><li>Eine Variable <code>pro_kiste</code> mit dem Wert 25</li><li>Zeig <code>kisten * pro_kiste</code> an</li></ol><pre class="out">300</pre>`,
        starter: `# Schreib deine drei Zeilen hier drunter\n`,
        need: [{ re: "kisten\\s*=\\s*12", msg: "Leg zuerst 12 in die Kiste kisten: kisten = 12" },
               { re: "pro_kiste\\s*=\\s*25", msg: "Leg 25 in die Kiste pro_kiste: pro_kiste = 25" },
               { re: "kisten\\s*\\*\\s*pro_kiste|pro_kiste\\s*\\*\\s*kisten", msg: "Rechne mit den Namen: kisten * pro_kiste" }],
        tests: [{ in: [], out: "300" }],
        hints: [
          "Die ersten beiden Zeilen sehen aus wie frueh = 350, nur mit anderen Namen und Werten.",
          "Zeile 1: kisten = 12 und Zeile 2: pro_kiste = 25",
          "Zeile 3: print(kisten * pro_kiste)"
        ],
        solution: `kisten = 12\npro_kiste = 25\nprint(kisten * pro_kiste)`,
        explain: [
          "Die Kiste kisten bekommt den Wert 12.",
          "Die Kiste pro_kiste bekommt den Wert 25.",
          "Der Computer rechnet 12 * 25 und zeigt 300 an."
        ] },
      { t: "text", h: "Das hast du gelernt",
        html: `<ul><li>Eine <b>Variable</b> ist eine Kiste mit Namen. <code>teile = 350</code> legt 350 hinein.</li>
<li><code>print(teile)</code> ohne Anführungszeichen zeigt den Inhalt.</li>
<li>Ein neuer Wert ersetzt den alten.</li>
<li>Mit Variablen kann man rechnen: <code>gesamt = frueh + spaet</code></li>
<li>Namen: klein, ohne Leerzeichen, nicht mit einer Ziffer am Anfang.</li></ul>
<p>Warum das nützlich ist? Ändert sich das Soll, änderst du nur eine Zeile. Alle Rechnungen darunter stimmen dann automatisch.</p>` },
      { t: "quiz", q: "Welche Sätze zu Variablen stimmen?",
        opts: [
          ["teile = 350 legt den Wert 350 in die Variable teile.", true, "Das = heißt hier: leg hinein."],
          ["print(\"teile\") zeigt den Inhalt der Variable an.", false, "Mit Anführungszeichen wird das Wort teile angezeigt, nicht der Inhalt."],
          ["Bekommt eine Variable einen neuen Wert, ist der alte weg.", true, "Eine Kiste hat immer nur einen Inhalt."],
          ["Ein Variablenname darf Leerzeichen enthalten.", false, "Statt Leerzeichen nimmt man einen Unterstrich."],
          ["Mit Variablen kann man genauso rechnen wie mit Zahlen.", true, "Zum Beispiel gesamt = frueh + spaet."]
        ] }
    ]
  },
  {
    id: "s0-w1", titel: "Wiederholung: Lektion 1 bis 5", min: 15, wdh: true,
    schritte: [
      { t: "text", h: "Kurz durchatmen und üben",
        html: `<p>In dieser Lektion kommt <b>nichts Neues</b>. Du übst nur, was du schon kannst, bunt gemischt:</p>
<ul><li>Programme laufen von oben nach unten.</li>
<li><code>print</code> zeigt etwas an.</li>
<li>Fehlermeldungen lesen und reparieren.</li>
<li>Rechnen mit <code>+ - * /</code>.</li>
<li>Variablen, also Kisten mit Namen.</li></ul>
<p>Das ist wie ein Probelauf vor dem Serienstart: Läuft alles rund, geht es mit dem nächsten Thema weiter. Hakt es irgendwo, sagt dir die Erklärung, in welcher Lektion du nachschauen kannst.</p>
<p class="note small">Tipps und Lösungen sind wie immer da. Nimm sie ruhig, wenn du festhängst.</p>` },
      { t: "pick", h: "Text und Rechnung",
        html: `<pre><code>print("Kisten:")
print(4 * 25)</code></pre><p>Was zeigt der Computer an?</p>`,
        mono: true, fix: true,
        opts: [
          ["Kisten:\n100", true, "Richtig. Erst der Text, dann das Ergebnis der Rechnung. Jedes print beginnt eine neue Zeile."],
          ["Kisten:\n4 * 25", false, "Die Rechnung steht ohne Anführungszeichen. Dann rechnet der Computer (Lektion 4)."],
          ["Kisten: 100", false, "Zwei print-Zeilen geben zwei Zeilen in der Ausgabe (Lektion 1)."]
        ] },
      { t: "order", h: "Schichtbericht",
        task: `<p>Das Programm soll genau diese Ausgabe erzeugen:</p><pre class="out">Frühschicht
350
Spätschicht
410</pre><p>Bring die Zeilen in die richtige Reihenfolge.</p>`,
        mono: true,
        lines: ["print(\"Frühschicht\")", "print(350)", "print(\"Spätschicht\")", "print(410)"],
        hints: [
          "Die Reihenfolge der Zeilen ist auch die Reihenfolge in der Ausgabe.",
          "Ganz oben steht print(\"Frühschicht\"), direkt darunter ihre Zahl.",
          "Reihenfolge: Frühschicht, 350, Spätschicht, 410."
        ],
        out: "Frühschicht\n350\nSpätschicht\n410",
        explain: "Der Computer arbeitet Zeile für Zeile von oben nach unten. Zahlen kann print auch ohne Anführungszeichen anzeigen." },
      { t: "pick", h: "Was will die Meldung sagen?",
        html: `<pre><code>teile = 350
print(tiele)</code></pre><div class="errbox"><b>NameError in Zeile 2</b><code class="block">name 'tiele' is not defined</code></div><p>Was ist los?</p>`,
        opts: [
          ["Der Name ist vertippt. Die Kiste heißt teile, nicht tiele.", true, "Genau. Der Computer kennt nur Kisten, die vorher gefüllt wurden. tiele gibt es nicht (Lektion 3 und 5)."],
          ["Die Zahl 350 ist zu groß.", false, "350 ist kein Problem. Die Meldung nennt 'tiele', also geht es um diesen Namen."],
          ["Bei print fehlen die Anführungszeichen.", false, "Mit Anführungszeichen würde das Wort tiele angezeigt, nicht der Inhalt der Kiste. Der Fehler ist der Tippfehler im Namen."]
        ] },
      { t: "gap", h: "Teile im Regal",
        task: `<p>Im Regal stehen 6 Kisten mit je 25 Teilen. Welches Rechenzeichen fehlt, damit 150 herauskommt?</p>`,
        code: `kisten = 6\npro_kiste = 25\nprint(kisten ___ pro_kiste)`,
        answers: [["*"]],
        out: "150",
        hints: [
          "Gesucht ist: 6 Kisten mal 25 Teile.",
          "Mal ist kein x, sondern ein anderes Zeichen.",
          "Tippe ein Sternchen: *"
        ],
        explain: "Mit Variablen rechnest du genauso wie mit Zahlen. Das Sternchen heißt mal." },
      { t: "pick", h: "Punkt vor Strich",
        html: `<pre><code>print(10 + 20 / 2)</code></pre><p>Was kommt raus?</p>`,
        mono: true,
        opts: [
          ["20.0", true, "Richtig. Zuerst 20 / 2 = 10.0, dann 10 + 10.0 = 20.0. Beim Teilen kommt immer eine Kommazahl raus."],
          ["15.0", false, "Das wäre (10 + 20) / 2. Ohne Klammern wird aber zuerst geteilt (Lektion 4)."],
          ["20", false, "Fast. Beim Teilen mit / kommt immer eine Kommazahl heraus, deshalb steht hinten .0."]
        ] },
      { t: "pick", h: "Kiste oder Wort?",
        html: `<pre><code>soll = 400
soll = 450
print("soll")</code></pre><p>Was zeigt der Computer an?</p>`,
        mono: true,
        opts: [
          ["soll", true, "Genau. Wegen der Anführungszeichen wird das Wort angezeigt, nicht der Inhalt der Kiste."],
          ["450", false, "Das käme bei print(soll) ohne Anführungszeichen. Hier steht soll aber in Anführungszeichen (Lektion 5)."],
          ["400", false, "Selbst ohne Anführungszeichen wäre es 450, weil der neue Wert den alten ersetzt. Hier wird aber nur das Wort angezeigt."]
        ] },
      { t: "gap", h: "Der richtige Name",
        task: `<p>Der Computer soll <b>480</b> anzeigen. Welcher Name muss in die Lücke?</p>`,
        code: `___ = 480\nprint(teile)`,
        answers: [["teile"]],
        out: "480",
        hints: [
          "print zeigt den Inhalt einer Kiste an. Wie heißt diese Kiste?",
          "Der Name muss genau so geschrieben sein wie in der print-Zeile.",
          "Tippe: teile"
        ],
        explain: "Der Name beim Füllen und beim Anzeigen muss genau gleich sein, sonst gibt es einen NameError." },
      { t: "code", h: "Repariere zwei Fehler",
        task: `<p>Dieses Programm hat <b>zwei</b> Fehler. Führe es aus, lies die Meldung, repariere und führe es noch mal aus. Am Ende soll das erscheinen:</p><pre class="out">Lager
300</pre>`,
        starter: `Print("Lager")\nkisten = 12\nprint(kisten * 25\n`,
        tests: [{ in: [], out: "Lager\n300" }],
        hints: [
          "Schau dir die Klammern in Zeile 3 an: Geht jede Klammer, die aufgeht, auch wieder zu?",
          "In Zeile 3 fehlt am Ende eine ). Und in Zeile 1 stimmt die Schreibweise von print nicht.",
          "Zeile 1: print klein schreiben. Zeile 3: print(kisten * 25)"
        ],
        solution: `print("Lager")\nkisten = 12\nprint(kisten * 25)`,
        explain: [
          "print wird immer klein geschrieben. Print mit großem P gibt einen NameError.",
          "12 in die Kiste kisten legen.",
          "Inhalt der Kiste mal 25 rechnen und anzeigen. Die Klammer am Ende muss wieder zugehen, sonst gibt es einen SyntaxError."
        ] },
      { t: "code", h: "Ganz allein: Tagessumme",
        task: `<p>Drei Schichten haben gefertigt: Früh 350, Spät 410, Nacht 240 Teile. Schreib ein Programm mit vier Zeilen:</p><ol><li>Variable <code>frueh</code> mit 350</li><li>Variable <code>spaet</code> mit 410</li><li>Variable <code>nacht</code> mit 240</li><li>Zeig die Summe der drei Variablen an</li></ol><pre class="out">1000</pre>`,
        starter: `# Schreib deine vier Zeilen hier drunter\n`,
        need: [{ re: "frueh\\s*=\\s*350", msg: "Leg zuerst 350 in die Kiste frueh: frueh = 350" },
               { re: "spaet\\s*=\\s*410", msg: "Leg 410 in die Kiste spaet: spaet = 410" },
               { re: "nacht\\s*=\\s*240", msg: "Leg 240 in die Kiste nacht: nacht = 240" },
               { re: "print\\s*\\(.*frueh.*\\+|print\\s*\\(.*\\+.*frueh", msg: "Rechne mit den Namen der Kisten, zum Beispiel print(frueh + spaet + nacht)." }],
        tests: [{ in: [], out: "1000" }],
        hints: [
          "Jede Kiste bekommt eine eigene Zeile: name = zahl",
          "Die drei Kisten sind frueh = 350, spaet = 410 und nacht = 240.",
          "Letzte Zeile: print(frueh + spaet + nacht)"
        ],
        solution: `frueh = 350\nspaet = 410\nnacht = 240\nprint(frueh + spaet + nacht)`,
        explain: [
          "350 in die Kiste frueh legen.",
          "410 in die Kiste spaet legen.",
          "240 in die Kiste nacht legen.",
          "In alle drei Kisten schauen, zusammenrechnen und das Ergebnis anzeigen."
        ] },
      { t: "code", h: "Ganz allein: Teile pro Stunde",
        task: `<p>In 8 Stunden wurden 480 Teile gefertigt. Schreib ein Programm mit drei Zeilen:</p><ol><li>Variable <code>teile</code> mit 480</li><li>Variable <code>stunden</code> mit 8</li><li>Zeig <code>teile</code> geteilt durch <code>stunden</code> an</li></ol><pre class="out">60.0</pre>`,
        starter: `# Schreib deine drei Zeilen hier drunter\n`,
        need: [{ re: "teile\\s*=\\s*480", msg: "Leg zuerst 480 in die Kiste teile: teile = 480" },
               { re: "stunden\\s*=\\s*8", msg: "Leg 8 in die Kiste stunden: stunden = 8" },
               { re: "teile\\s*/\\s*stunden", msg: "Rechne mit den Namen: teile / stunden" }],
        tests: [{ in: [], out: "60.0" }],
        hints: [
          "Zuerst die zwei Kisten füllen, dann rechnen.",
          "Geteilt ist der Schrägstrich /.",
          "Letzte Zeile: print(teile / stunden)"
        ],
        solution: `teile = 480\nstunden = 8\nprint(teile / stunden)`,
        explain: [
          "480 in die Kiste teile legen.",
          "8 in die Kiste stunden legen.",
          "Teilen und anzeigen. Beim Teilen kommt immer eine Kommazahl heraus, deshalb 60.0."
        ] },
      { t: "text", h: "Gut gemacht",
        html: `<p>Wenn das meiste geklappt hat, bist du bereit für die nächsten Themen: Text und Zahl, Eingaben und Entscheidungen.</p>
<p>Wenn etwas oft danebenging, lohnt sich ein kurzer Blick zurück:</p>
<ul><li>Reihenfolge und print: Lektion 1 und 2</li>
<li>Fehlermeldungen: Lektion 3</li>
<li>Rechnen: Lektion 4</li>
<li>Variablen: Lektion 5</li></ul>
<p>Du findest alle Lektionen im <b>Lernpfad</b>. Fertige Lektionen kannst du jederzeit noch mal öffnen.</p>` },
      { t: "quiz", q: "Welche Sätze stimmen?",
        opts: [
          ["print(3 * 5) zeigt 15 an.", true, "Ohne Anführungszeichen rechnet der Computer. Das Sternchen heißt mal."],
          ["Ein NameError kommt oft von einem vertippten Namen.", true, "Zum Beispiel tiele statt teile oder Print statt print."],
          ["print(\"teile\") zeigt den Inhalt der Kiste teile an.", false, "Mit Anführungszeichen wird das Wort teile angezeigt."],
          ["print(9 / 3) zeigt 3 an.", false, "Beim Teilen kommt immer eine Kommazahl heraus: 3.0"],
          ["Der Computer arbeitet ein Programm von oben nach unten ab.", true, "Zeile für Zeile, wie eine Arbeitsanweisung."]
        ] }
    ]
  },
  {
    id: "s0-l6", titel: "Text oder Zahl?", min: 15,
    schritte: [
      { t: "text", h: "Zwei verschiedene Sorten",
        html: `<p>Für den Computer gibt es einen großen Unterschied zwischen</p>
<ul><li><code>5</code>: einer <button class="gl" data-g="zahl">Zahl</button>. Mit der kann er rechnen.</li>
<li><code>"5"</code>: einem <button class="gl" data-g="text">Text</button>, in dem zufällig eine 5 steht. Wie die Nummer auf einem Etikett.</li></ul>
<p>Das merkt man beim Plus-Zeichen:</p>
<pre><code>print(5 + 3)
print("5" + "3")</code></pre>
<pre class="out">8
53</pre>
<p>Bei Zahlen rechnet <code>+</code>. Bei Texten klebt <code>+</code> die beiden Texte einfach aneinander, wie zwei Etiketten nebeneinander.</p>` },
      { t: "pick", h: "Was kommt raus?",
        html: `<pre><code>print("12" + "5")</code></pre>`,
        mono: true,
        opts: [
          ["125", true, "Richtig. Beides sind Texte, also werden sie aneinandergeklebt."],
          ["17", false, "Das käme bei Zahlen raus. Hier stehen beide in Anführungszeichen, es sind also Texte."],
          ["12 + 5", false, "Das + steht außerhalb der Anführungszeichen. Es klebt die beiden Texte zusammen."]
        ] },
      { t: "pick", h: "Text und Zahl mischen?",
        html: `<pre><code>print("Teile: " + 350)</code></pre><p>Was passiert?</p>`,
        opts: [
          ["Eine Fehlermeldung: TypeError", true, "Genau. Text und Zahl lassen sich mit + nicht verbinden. Der Computer weiß nicht, ob er rechnen oder kleben soll."],
          ["Teile: 350", false, "Leider nicht. Text und Zahl mit + mag Python nicht. Gleich lernst du, wie es richtig geht."],
          ["Teile: + 350", false, "Das + steht nicht im Text. Python versucht, Text und Zahl zu verbinden, und meldet einen Fehler."]
        ] },
      { t: "text", h: "Der Trick mit dem Komma",
        html: `<p>Willst du Text und Zahl zusammen anzeigen, trenn sie in print mit einem <b>Komma</b>:</p>
<pre><code>print("Teile:", 350)</code></pre>
<pre class="out">Teile: 350</pre>
<p>print zeigt alles nacheinander an und setzt automatisch ein Leerzeichen dazwischen. Das geht auch mit Variablen:</p>
<pre><code>gesamt = 760
print("Gesamt:", gesamt, "Teile")</code></pre>
<pre class="out">Gesamt: 760 Teile</pre>` },
      { t: "gap", h: "Komma rein",
        task: `<p>Der Computer soll <b>Gesamt: 760</b> anzeigen. Welches Zeichen fehlt?</p>`,
        code: `print("Gesamt:"___ 760)`,
        answers: [[","]],
        out: "Gesamt: 760",
        hints: [
          "Text und Zahl sollen getrennt an print übergeben werden.",
          "Das Zeichen trennt zwei Dinge in einer Aufzählung.",
          "Tippe: ,"
        ],
        explain: "Das Komma trennt die Teile. print setzt das Leerzeichen dazwischen selbst." },
      { t: "text", h: "Aus Text eine Zahl machen",
        html: `<p>Manchmal hast du eine Zahl als Text, zum Beispiel <code>"40"</code>. Mit <button class="gl" data-g="int">int</button> machst du daraus eine echte Zahl:</p>
<pre><code>print(int("40") + 2)</code></pre>
<pre class="out">42</pre>
<p>int kommt vom englischen „integer“ und heißt <b>ganze Zahl</b>. Das brauchst du in der nächsten Lektion, wenn der Computer dich nach einer Zahl fragt.</p>` },
      { t: "pick", h: "Was kommt raus?",
        html: `<pre><code>menge = "25"
print(int(menge) + 5)</code></pre>`,
        mono: true,
        opts: [
          ["30", true, "Richtig. int macht aus dem Text \"25\" die Zahl 25. Dann wird gerechnet."],
          ["255", false, "Ohne int würden zwei Texte aneinandergeklebt. Hier macht int aber vorher eine Zahl daraus."],
          ["Eine Fehlermeldung", false, "Ohne int gäbe es einen TypeError. Mit int ist menge eine Zahl, und das Rechnen klappt."]
        ] },
      { t: "find", h: "Fehler finden: Text plus Zahl",
        task: `<p>Der Computer meldet einen <b>TypeError</b>. Tippe die Zeile an, die falsch ist.</p>`,
        lines: ["frueh = 400", "spaet = 360", "gesamt = frueh + spaet", "print(\"Gesamt: \" + gesamt)"],
        bad: 3,
        fix: "print(\"Gesamt:\", gesamt)",
        why: "In Zeile 4 wird ein Text mit einer Zahl per + verbunden. Das geht nicht. Mit einem Komma statt + zeigt print beides nacheinander an.",
        ok: { 0: "Hier kommt eine Zahl in die Kiste. Das stimmt.", 1: "Hier kommt eine Zahl in die Kiste. Das stimmt.", 2: "Zwei Zahlen mit + addieren ist völlig in Ordnung: 760." },
        hints: [
          "Wo wird ein Text mit einer Zahl gemischt?",
          "Schau auf das + in der print-Zeile.",
          "Zeile 4: Text + Zahl. Richtig ist ein Komma."
        ] },
      { t: "code", h: "Text und Zahl anzeigen",
        task: `<p>Die Variable <code>teile</code> ist schon da. Schreib darunter eine Zeile, die diese Ausgabe erzeugt. Nimm dafür die Variable und ein Komma.</p><pre class="out">Teile heute: 480</pre>`,
        starter: `teile = 480\n`,
        need: [{ re: "print\\s*\\(.*,\\s*teile", msg: "Benutze die Variable teile hinter einem Komma in print." }],
        tests: [{ in: [], out: "Teile heute: 480" }],
        hints: [
          "In print kommen zwei Dinge: ein Text und die Variable.",
          "Der Text ist \"Teile heute:\" und danach kommt ein Komma.",
          "Tippe: print(\"Teile heute:\", teile)"
        ],
        solution: `teile = 480\nprint("Teile heute:", teile)`,
        explain: [
          "Die Variable teile bekommt die Zahl 480.",
          "print zeigt zuerst den Text an, dann ein Leerzeichen, dann den Inhalt von teile."
        ] },
      { t: "code", h: "Repariere den TypeError",
        task: `<p>Führe das Programm aus: Es gibt einen TypeError, weil <code>menge</code> ein Text ist. Repariere die print-Zeile mit <code>int</code>, sodass gerechnet wird:</p><pre class="out">30</pre>`,
        starter: `menge = "25"\nprint(menge + 5)\n`,
        tests: [{ in: [], out: "30" }],
        hints: [
          "menge ist ein Text, weil \"25\" in Anführungszeichen steht.",
          "Pack menge in int( ), dann wird daraus eine Zahl.",
          "Zeile 2: print(int(menge) + 5)"
        ],
        solution: `menge = "25"\nprint(int(menge) + 5)`,
        explain: [
          "menge enthält den Text \"25\", keine Zahl.",
          "int(menge) macht daraus die Zahl 25. Dann rechnet der Computer 25 + 5."
        ] },
      { t: "text", h: "Das hast du gelernt",
        html: `<ul><li><code>5</code> ist eine Zahl, <code>"5"</code> ist ein Text.</li>
<li><code>+</code> rechnet bei Zahlen und klebt bei Texten.</li>
<li>Text + Zahl gibt einen <button class="gl" data-g="typeerror">TypeError</button>.</li>
<li>Mit Komma in print zeigst du Text und Zahl zusammen an: <code>print("Teile:", 350)</code></li>
<li><code>int("40")</code> macht aus einem Text eine Zahl.</li></ul>` },
      { t: "quiz", q: "Welche Sätze stimmen?",
        opts: [
          ["\"7\" ist ein Text, 7 ist eine Zahl.", true, "Die Anführungszeichen machen den Unterschied."],
          ["print(\"2\" + \"2\") zeigt 4 an.", false, "Zwei Texte werden aneinandergeklebt: 22."],
          ["print(\"Teile:\", 50) zeigt Teile: 50 an.", true, "Das Komma trennt, print setzt ein Leerzeichen dazwischen."],
          ["Text und Zahl kann man immer mit + verbinden.", false, "Das gibt einen TypeError. Nimm ein Komma in print."],
          ["int(\"40\") macht aus dem Text eine Zahl.", true, "Danach kann man damit rechnen."]
        ] }
    ]
  },
  {
    id: "s0-l7", titel: "Der Computer fragt nach", min: 15,
    schritte: [
      { t: "text", h: "Wie ein Terminal an der Maschine",
        html: `<p>Manche Maschinen fragen dich am Bildschirm: <i>„Stückzahl eingeben“</i>. Du tippst etwas ein, und die Maschine arbeitet damit weiter.</p>
<p>Das kann Python auch, mit <button class="gl" data-g="input">input</button>:</p>
<pre><code>name = input("Wie heißt du? ")
print("Hallo", name)</code></pre>
<ol><li>Der Computer zeigt die Frage <i>Wie heißt du?</i> an und wartet.</li>
<li>Was du eintippst, legt er in die Kiste <code>name</code>.</li>
<li>Dann zeigt er <i>Hallo</i> und deinen Namen an.</li></ol>
<p>Tippst du <b>Nico</b> ein, sieht das so aus:</p>
<pre class="out">Wie heißt du? Nico
Hallo Nico</pre>` },
      { t: "text", h: "So geht das in der App",
        html: `<p>In der App gibt es unter dem Editor ein Feld <b>Eingaben</b>. Dort trägst du vorher ein, was du „eintippen“ würdest. Eine <button class="gl" data-g="eingabe">Eingabe</button> pro Zeile.</p>
<p>Beim <b>Prüfen</b> probiert die App dein Programm mit eigenen Eingaben aus. Dabei zeigt sie die Fragen nicht an, nur das, was print ausgibt.</p>
<p class="note small">Wenn du input benutzt und das Feld Eingaben leer ist, kommt ein EOFError. Das heißt nur: Es fehlt eine Eingabe.</p>` },
      { t: "pick", h: "Was kommt raus?",
        html: `<pre><code>schicht = input("Welche Schicht? ")
print("Heute:", schicht)</code></pre><p>Du tippst ein: <b>Spät</b></p>`,
        mono: true, fix: true,
        opts: [
          ["Welche Schicht? Spät\nHeute: Spät", true, "Richtig. Erst die Frage mit deiner Eingabe, dann die Ausgabe von print."],
          ["Heute: schicht", false, "schicht steht ohne Anführungszeichen. Angezeigt wird also der Inhalt der Kiste: Spät."],
          ["Welche Schicht?\nHeute:", false, "Deine Eingabe landet in der Kiste schicht und wird von print angezeigt."]
        ] },
      { t: "pick", h: "Was gibt input zurück?",
        html: `<p>Du tippst bei input eine <b>5</b> ein. Was liegt danach in der Kiste?</p>`,
        opts: [
          ["Der Text \"5\"", true, "Genau. input gibt immer einen Text zurück, auch wenn du eine Zahl eintippst."],
          ["Die Zahl 5", false, "Leider nicht. input gibt immer Text zurück. Deshalb braucht man int, wenn man rechnen will."],
          ["Gar nichts", false, "Was du eintippst, landet in der Kiste. Nur eben als Text."]
        ] },
      { t: "pick", h: "Vorsicht, Text!",
        html: `<pre><code>menge = input("Menge? ")
print(menge + menge)</code></pre><p>Du tippst ein: <b>5</b>. Was zeigt print an?</p>`,
        mono: true,
        opts: [
          ["55", true, "Richtig. menge ist der Text \"5\", und zwei Texte werden aneinandergeklebt."],
          ["10", false, "Das käme bei Zahlen raus. input gibt aber Text zurück."],
          ["Eine Fehlermeldung", false, "Text + Text ist erlaubt, das klebt zusammen. Fehler gäbe es nur bei Text + Zahl."]
        ] },
      { t: "gap", h: "Mach eine Zahl daraus",
        task: `<p>Damit gerechnet wird, muss die Eingabe eine Zahl werden. Welches Wort fehlt? Du tippst als Eingabe <b>5</b> ein.</p>`,
        code: `menge = ___(input("Menge? "))\nprint(menge * 2)`,
        answers: [["int"]],
        out: "Menge? 5\n10",
        hints: [
          "Du kennst es aus der letzten Lektion: Es macht aus einem Text eine Zahl.",
          "Es hat drei Buchstaben und heißt „ganze Zahl“.",
          "Tippe: int"
        ],
        explain: "Zuerst fragt input nach. Den Text gibt es direkt an int weiter, und int macht daraus eine Zahl. So kann man gleich damit rechnen." },
      { t: "order", h: "Gute Teile ausrechnen",
        task: `<p>Das Programm soll nach Teilen und Ausschuss fragen und dann die guten Teile anzeigen. Bring die Zeilen in die richtige Reihenfolge.</p>`,
        mono: true,
        lines: ["teile = int(input(\"Teile? \"))", "ausschuss = int(input(\"Ausschuss? \"))", "gut = teile - ausschuss", "print(\"Gute Teile:\", gut)"],
        hints: [
          "Gerechnet werden kann erst, wenn beide Zahlen da sind.",
          "Zuerst die beiden Fragen, dann rechnen, dann anzeigen.",
          "Reihenfolge: teile, ausschuss, gut, print."
        ],
        out: "Teile? 500\nAusschuss? 12\nGute Teile: 488",
        explain: "So sieht es aus, wenn man 500 und 12 eintippt. Erst fragen, dann rechnen, dann anzeigen." },
      { t: "find", h: "Fehler finden: Die Spur zurückverfolgen",
        task: `<p>Du tippst als Eingabe <b>50</b> ein. Der Computer meldet:</p><div class="errbox"><b>TypeError in Zeile 3</b></div><p>Der Fehler zeigt sich in Zeile 3. Repariert werden muss aber eine andere Zeile. Welche?</p>`,
        lines: ["menge = input(\"Wie viele Teile? \")", "ausschuss = 4", "gut = menge - ausschuss", "print(\"Gute Teile:\", gut)"],
        bad: 0,
        fix: "menge = int(input(\"Wie viele Teile? \"))",
        why: "input gibt immer Text zurück, also steckt \"50\" als Text in der Kiste menge. Mit Text kann Zeile 3 nicht rechnen. Repariert wird deshalb Zeile 1: Mit int wird aus dem Text eine Zahl.",
        ok: { 1: "Hier kommt die Zahl 4 in die Kiste. Das stimmt.", 2: "Hier meldet der Computer den Fehler. Die Zeile selbst ist aber richtig: Minus rechnen klappt, wenn menge eine Zahl ist. Woher kommt menge?", 3: "Die Zeile kommt gar nicht mehr dran, weil das Programm vorher stoppt." },
        hints: [
          "Was gibt input zurück: Text oder Zahl?",
          "In Zeile 3 ist menge noch Text. Wo wird menge gefüllt?",
          "Zeile 1: Dort fehlt int(...) um input."
        ] },
      { t: "code", h: "Begrüßung",
        task: `<p>Die erste Zeile fragt schon nach dem Namen. Schreib darunter eine Zeile, die <b>Guten Morgen,</b> und den Namen anzeigt. Bei der Eingabe Nico also:</p><pre class="out">Guten Morgen, Nico</pre><p class="small muted">Im Feld Eingaben steht schon Nico. Du kannst dort auch einen anderen Namen eintragen.</p>`,
        starter: `name = input("Wie heißt du? ")\n`,
        inputs: "Nico",
        need: [{ re: "print\\s*\\(.*name", msg: "Zeig den Inhalt der Variable name mit print an." }],
        tests: [{ in: ["Nico"], out: "Guten Morgen, Nico" }, { in: ["Aylin"], out: "Guten Morgen, Aylin" }],
        hints: [
          "Du brauchst print mit einem Text und der Variable name, getrennt durch ein Komma.",
          "Der Text ist \"Guten Morgen,\" mit Komma im Text.",
          "Tippe: print(\"Guten Morgen,\", name)"
        ],
        solution: `name = input("Wie heißt du? ")\nprint("Guten Morgen,", name)`,
        explain: [
          "input fragt nach dem Namen und legt die Eingabe in die Kiste name.",
          "print zeigt den Text und dahinter den Namen an. Das erste Komma steht im Text, das zweite trennt Text und Variable."
        ] },
      { t: "code", h: "Teile in Kisten",
        task: `<p>In eine Kiste passen 25 Teile. Die erste Zeile fragt nach der Anzahl Kisten und macht schon eine Zahl daraus. Schreib darunter eine Zeile, die die Teile ausrechnet und so anzeigt (bei 4 Kisten):</p><pre class="out">Teile: 100</pre>`,
        starter: `kisten = int(input("Wie viele Kisten? "))\n`,
        inputs: "4",
        need: [{ re: "kisten\\s*\\*\\s*25|25\\s*\\*\\s*kisten", msg: "Lass den Computer rechnen: kisten * 25" }],
        tests: [{ in: ["4"], out: "Teile: 100" }, { in: ["10"], out: "Teile: 250" }],
        hints: [
          "Du brauchst print mit dem Text \"Teile:\", einem Komma und einer Rechnung.",
          "Die Rechnung ist kisten * 25.",
          "Tippe: print(\"Teile:\", kisten * 25)"
        ],
        solution: `kisten = int(input("Wie viele Kisten? "))\nprint("Teile:", kisten * 25)`,
        explain: [
          "input fragt nach, int macht aus der Eingabe eine Zahl, die landet in kisten.",
          "print zeigt den Text an und dahinter das Ergebnis von kisten mal 25."
        ] },
      { t: "text", h: "Das hast du gelernt",
        html: `<ul><li><code>input("Frage")</code> zeigt eine Frage an und wartet auf eine Eingabe.</li>
<li>Die Eingabe legst du in eine Variable: <code>name = input("Name? ")</code></li>
<li>input gibt <b>immer Text</b> zurück.</li>
<li>Für Zahlen: <code>int(input("Menge? "))</code></li></ul>
<p>Jetzt fehlt nur noch eine Sache für dein Mini-Projekt: Der Computer soll entscheiden können. Das kommt in der nächsten Lektion.</p>` },
      { t: "quiz", q: "Welche Sätze zu input stimmen?",
        opts: [
          ["input zeigt eine Frage an und wartet auf eine Eingabe.", true, "Wie ein Terminal an der Maschine."],
          ["input gibt eine Zahl zurück, wenn man eine Zahl eintippt.", false, "input gibt immer Text zurück. Für Zahlen braucht man int."],
          ["int(input(\"Menge? \")) liefert eine Zahl, mit der man rechnen kann.", true, "int macht aus dem eingetippten Text eine Zahl."],
          ["In der App trägt man Eingaben im Feld unter dem Editor ein.", true, "Eine Eingabe pro Zeile."],
          ["Ohne Eingabe läuft ein Programm mit input trotzdem normal.", false, "Dann fehlt die Eingabe und es kommt ein EOFError."]
        ] }
    ]
  },
  {
    id: "s0-l8", titel: "Wenn, dann: Entscheidungen", min: 15,
    schritte: [
      { t: "text", h: "Eine Prüfregel",
        html: `<p>Bei der Qualitätsprüfung gibt es Regeln wie: <b>Wenn das Teil länger als 100 mm ist, dann aussortieren.</b></p>
<p>Mit <button class="gl" data-g="if">if</button> (englisch „wenn“) kann der Computer so eine Regel befolgen:</p>
<pre><code>laenge = 102
if laenge &gt; 100:
    print("Aussortieren")</code></pre>
<ul><li>Hinter if steht die <button class="gl" data-g="bedingung">Bedingung</button>: <code>laenge &gt; 100</code>, also „länger als 100“.</li>
<li>Am Ende der Zeile steht ein <b>Doppelpunkt</b>. Er heißt: Jetzt kommt das „dann“.</li>
<li>Die Zeile darunter ist <button class="gl" data-g="einrueckung">eingerückt</button> (4 Leerzeichen). Sie wird nur ausgeführt, wenn die Bedingung stimmt.</li></ul>
<p>Hier ist 102 größer als 100, also zeigt der Computer <i>Aussortieren</i> an. Wäre das Teil 98 mm lang, käme nichts.</p>` },
      { t: "text", h: "Vergleichen",
        html: `<p>Diese <button class="gl" data-g="vergleich">Vergleiche</button> brauchst du am häufigsten:</p>
<ul><li><code>&gt;</code> größer als</li><li><code>&lt;</code> kleiner als</li><li><code>&gt;=</code> größer oder gleich</li><li><code>&lt;=</code> kleiner oder gleich</li><li><code>==</code> gleich (zwei Gleichheitszeichen!)</li></ul>
<p class="note small">Warum zwei? Ein einzelnes <code>=</code> heißt ja schon „leg in die Kiste“. Zum Vergleichen nimmt man deshalb <code>==</code>.</p>` },
      { t: "pick", h: "Was kommt raus?",
        html: `<pre><code>teile = 500
if teile &gt;= 450:
    print("Soll erreicht")</code></pre>`,
        mono: true,
        opts: [
          ["Soll erreicht", true, "Richtig. 500 ist größer oder gleich 450, die Bedingung stimmt."],
          ["Nichts", false, "500 ist größer als 450. Die Bedingung stimmt, also wird die eingerückte Zeile ausgeführt."],
          ["500", false, "print zeigt hier nur den Text an. teile wird nur verglichen."]
        ] },
      { t: "pick", h: "Und jetzt?",
        html: `<pre><code>teile = 400
if teile &gt;= 450:
    print("Soll erreicht")</code></pre>`,
        mono: true,
        opts: [
          ["Nichts, die Ausgabe bleibt leer", true, "Genau. 400 ist kleiner als 450. Die Bedingung stimmt nicht, also überspringt der Computer die eingerückte Zeile."],
          ["Soll erreicht", false, "400 ist kleiner als 450. Die Bedingung stimmt nicht."],
          ["Eine Fehlermeldung", false, "Das Programm ist richtig geschrieben. Die eingerückte Zeile wird nur übersprungen."]
        ] },
      { t: "text", h: "Sonst: else",
        html: `<p>Oft willst du auch sagen, was passiert, wenn die Bedingung <b>nicht</b> stimmt. Dafür gibt es <button class="gl" data-g="else">else</button> (englisch „sonst“):</p>
<pre><code>teile = 400
if teile &gt;= 450:
    print("Soll erreicht")
else:
    print("Soll verfehlt")</code></pre>
<pre class="out">Soll verfehlt</pre>
<p>else steht genau unter if, nicht eingerückt, und hat auch einen Doppelpunkt. Es wird immer genau <b>einer</b> der beiden Wege genommen.</p>` },
      { t: "gap", h: "Zu heiß?",
        task: `<p>Ist die Temperatur <b>größer als</b> 80 Grad, soll <i>Zu heiß</i> erscheinen. Welches Zeichen fehlt?</p>`,
        code: `temperatur = 95\nif temperatur ___ 80:\n    print("Zu heiß")`,
        answers: [[">"]],
        out: "Zu heiß",
        hints: [
          "Gesucht ist das Zeichen für „größer als“.",
          "Die offene Seite zeigt zur größeren Zahl, die Spitze zur kleineren.",
          "Tippe: >"
        ],
        explain: "95 ist größer als 80, also stimmt die Bedingung und die eingerückte Zeile wird ausgeführt." },
      { t: "pick", h: "Welche Version ist richtig?",
        html: `<p>Nur eine Version funktioniert. Achte auf Doppelpunkt und Einrückung.</p>`,
        mono: true, fix: true,
        opts: [
          ["if teile > 100:\n    print(\"Viel\")", true, "Richtig: Doppelpunkt am Ende, darunter 4 Leerzeichen eingerückt."],
          ["if teile > 100\n    print(\"Viel\")", false, "Hier fehlt der Doppelpunkt am Ende der if-Zeile. Das gibt einen SyntaxError."],
          ["if teile > 100:\nprint(\"Viel\")", false, "Hier fehlt die Einrückung. Python weiß sonst nicht, was zum if gehört. Das gibt einen IndentationError."]
        ] },
      { t: "find", h: "Fehler finden: Ein Gleichheitszeichen zu wenig",
        task: `<p>Das Programm soll prüfen, ob genau 450 Teile gefertigt wurden. Der Computer meldet einen <b>SyntaxError</b>. Tippe die falsche Zeile an.</p>`,
        lines: ["teile = 450", "if teile = 450:", "    print(\"Genau Soll\")"],
        bad: 1,
        fix: "if teile == 450:",
        why: "Zum Vergleichen braucht man zwei Gleichheitszeichen: ==. Ein einzelnes = heißt „leg in die Kiste“ und darf hinter if nicht stehen.",
        ok: { 0: "Hier wird 450 in die Kiste gelegt. Dafür ist ein einzelnes = genau richtig.", 2: "Eingerückt mit 4 Leerzeichen, Text in Anführungszeichen: Das stimmt." },
        hints: [
          "Hinter if wird verglichen. Wie viele Gleichheitszeichen braucht ein Vergleich?",
          "Schau auf die if-Zeile.",
          "Zeile 2: = muss == heißen."
        ] },
      { t: "code", h: "Deine erste Prüfregel",
        task: `<p>Die ersten zwei Zeilen sind schon da. Schreib darunter die eingerückte Zeile, die <b>Zu heiß</b> anzeigt.</p><p class="small muted">Die 4 Leerzeichen am Anfang von Zeile 3 sind schon da. Tippe einfach in Zeile 3 hinter die Leerzeichen. Später rückt der Editor nach einem Doppelpunkt automatisch ein, wenn du Enter tippst.</p>`,
        starter: `temperatur = int(input("Temperatur? "))\nif temperatur > 80:\n    `,
        inputs: "95",
        tests: [{ in: ["95"], out: "Zu heiß" }, { in: ["60"], out: "" }],
        hints: [
          "Die neue Zeile muss eingerückt sein, also mit 4 Leerzeichen anfangen.",
          "Sie sieht aus wie ein normales print, nur weiter rechts.",
          "Tippe in Zeile 3 hinter die Leerzeichen: print(\"Zu heiß\")"
        ],
        solution: `temperatur = int(input("Temperatur? "))\nif temperatur > 80:\n    print("Zu heiß")`,
        explain: [
          "Der Computer fragt nach der Temperatur und macht eine Zahl daraus.",
          "Die Bedingung: Ist die Temperatur größer als 80?",
          "Diese eingerückte Zeile kommt nur, wenn die Bedingung stimmt."
        ] },
      { t: "code", h: "Mit else",
        task: `<p>Jetzt soll bei 80 Grad oder weniger <b>Alles ok</b> erscheinen. Ergänze else und die eingerückte Zeile darunter.</p>`,
        starter: `temperatur = int(input("Temperatur? "))\nif temperatur > 80:\n    print("Zu heiß")\n`,
        inputs: "60",
        need: [{ re: "\\n\\s*else\\s*:", msg: "Benutze else: in einer eigenen Zeile, mit Doppelpunkt." }],
        tests: [{ in: ["95"], out: "Zu heiß" }, { in: ["60"], out: "Alles ok" }, { in: ["80"], out: "Alles ok" }],
        hints: [
          "else steht genau unter if, also ganz links, und endet mit einem Doppelpunkt.",
          "Unter else kommt eine eingerückte Zeile mit print.",
          "Zeile 4: else: und Zeile 5: vier Leerzeichen und print(\"Alles ok\")"
        ],
        solution: `temperatur = int(input("Temperatur? "))\nif temperatur > 80:\n    print("Zu heiß")\nelse:\n    print("Alles ok")`,
        explain: [
          "Nach der Temperatur fragen und eine Zahl daraus machen.",
          "Ist sie größer als 80?",
          "Dann: Zu heiß.",
          "Sonst, also bei 80 oder weniger:",
          "Alles ok."
        ] },
      { t: "text", h: "Das hast du gelernt",
        html: `<ul><li><code>if bedingung:</code> heißt „wenn das stimmt, dann …“</li>
<li>Die Zeilen für „dann“ sind 4 Leerzeichen eingerückt.</li>
<li><code>else:</code> heißt „sonst“ und steht genau unter if.</li>
<li>Vergleiche: <code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code> <code>==</code></li>
<li>Doppelpunkt nicht vergessen!</li></ul>
<p>Jetzt hast du alles beisammen für dein erstes eigenes Programm.</p>` },
      { t: "quiz", q: "Welche Sätze zu if stimmen?",
        opts: [
          ["Die eingerückten Zeilen unter if laufen nur, wenn die Bedingung stimmt.", true, "Sonst werden sie übersprungen."],
          ["Am Ende der if-Zeile steht ein Doppelpunkt.", true, "Ohne Doppelpunkt gibt es einen SyntaxError."],
          ["Zum Vergleichen auf „gleich“ nimmt man ein einzelnes =.", false, "Ein = legt in die Kiste. Vergleichen geht mit ==."],
          ["Bei if und else laufen immer beide Wege.", false, "Es läuft immer genau einer: entweder der if-Weg oder der else-Weg."],
          ["else steht genau unter if und ist nicht eingerückt.", true, "Und hat ebenfalls einen Doppelpunkt."]
        ] }
    ]
  },
  {
    id: "s0-l9", titel: "Mini-Projekt: Soll/Ist-Rechner", min: 15,
    schritte: [
      { t: "text", h: "Dein erstes eigenes Programm",
        html: `<p>Jetzt baust du ein kleines Werkzeug für die Schicht. Am Ende soll es so funktionieren:</p>
<pre class="out">Soll? 450
Ist? 430
Soll: 450
Ist: 430
Differenz: -20
Es fehlen 20 Teile</pre>
<p>Du brauchst dafür nur, was du schon kannst: <b>input</b>, <b>int</b>, <b>Variablen</b>, <b>Rechnen</b>, <b>print mit Komma</b> und <b>if/else</b>.</p>
<p>Wir bauen es in drei kleinen Schritten. Jeder Schritt baut auf dem letzten auf.</p>` },
      { t: "order", h: "Erst der Plan",
        task: `<p>Profis planen zuerst in normaler Sprache. Bring die Schritte in die richtige Reihenfolge.</p>`,
        lines: ["Nach dem Soll fragen", "Nach dem Ist fragen", "Differenz ausrechnen: Ist minus Soll", "Prüfen: Soll erreicht oder nicht?", "Ergebnis anzeigen"],
        hints: [
          "Rechnen geht erst, wenn beide Zahlen da sind.",
          "Erst beide Fragen, dann rechnen, dann prüfen.",
          "Reihenfolge: Soll, Ist, Differenz, prüfen, anzeigen."
        ],
        explain: "Genau diese Reihenfolge baust du jetzt in Python nach. Wie eine Arbeitsanweisung." },
      { t: "code", h: "Schritt 1: Nach Soll und Ist fragen",
        task: `<p>Die ersten beiden Zeilen fragen nach dem Soll und zeigen es an. Schreib darunter zwei Zeilen, die genauso nach dem <b>Ist</b> fragen und es anzeigen. Bei den Eingaben 450 und 430:</p><pre class="out">Soll: 450
Ist: 430</pre>`,
        starter: `soll = int(input("Soll? "))\nprint("Soll:", soll)\n`,
        inputs: "450\n430",
        need: [{ re: "ist\\s*=\\s*int\\s*\\(\\s*input", msg: "Frag in einer Zeile nach dem Ist: ist = int(input(\"Ist? \"))" }],
        tests: [{ in: ["450", "430"], out: "Soll: 450\nIst: 430" }, { in: ["300", "320"], out: "Soll: 300\nIst: 320" }],
        hints: [
          "Die zwei neuen Zeilen sehen fast genauso aus wie die ersten beiden. Nur heißt es ist statt soll.",
          "Zeile 3: ist = int(input(\"Ist? \"))",
          "Zeile 3: ist = int(input(\"Ist? \")) und Zeile 4: print(\"Ist:\", ist)"
        ],
        solution: `soll = int(input("Soll? "))\nprint("Soll:", soll)\nist = int(input("Ist? "))\nprint("Ist:", ist)`,
        explain: [
          "Nach dem Soll fragen, eine Zahl daraus machen und in die Kiste soll legen.",
          "Das Soll anzeigen.",
          "Nach dem Ist fragen, eine Zahl daraus machen und in die Kiste ist legen.",
          "Das Ist anzeigen."
        ] },
      { t: "pick", h: "Was ist die Differenz?",
        html: `<p>Die Differenz rechnen wir als <b>Ist minus Soll</b>:</p><pre><code>differenz = ist - soll</code></pre><p>Soll ist 450, Ist ist 430. Was liegt danach in <code>differenz</code>?</p>`,
        mono: true,
        opts: [
          ["-20", true, "Richtig. 430 - 450 = -20. Das Minus zeigt: Es fehlen Teile."],
          ["20", false, "Das wäre Soll minus Ist. Hier rechnen wir Ist minus Soll, also 430 - 450."],
          ["880", false, "Hier wird abgezogen, nicht addiert."]
        ] },
      { t: "code", h: "Schritt 2: Differenz ausrechnen",
        task: `<p>Dein Programm von Schritt 1 ist schon da. Schreib darunter zwei Zeilen: Rechne die Differenz aus und zeig sie an. Bei 450 und 430:</p><pre class="out">Soll: 450
Ist: 430
Differenz: -20</pre>`,
        starter: `soll = int(input("Soll? "))\nprint("Soll:", soll)\nist = int(input("Ist? "))\nprint("Ist:", ist)\n`,
        inputs: "450\n430",
        need: [{ re: "differenz\\s*=\\s*ist\\s*-\\s*soll", msg: "Rechne die Differenz in eine Variable: differenz = ist - soll" }],
        tests: [{ in: ["450", "430"], out: "Soll: 450\nIst: 430\nDifferenz: -20" }, { in: ["450", "470"], out: "Soll: 450\nIst: 470\nDifferenz: 20" }],
        hints: [
          "Zuerst kommt die Rechnung in eine neue Kiste differenz, dann print.",
          "Zeile 5: differenz = ist - soll",
          "Zeile 5: differenz = ist - soll und Zeile 6: print(\"Differenz:\", differenz)"
        ],
        solution: `soll = int(input("Soll? "))\nprint("Soll:", soll)\nist = int(input("Ist? "))\nprint("Ist:", ist)\ndifferenz = ist - soll\nprint("Differenz:", differenz)`,
        explain: [
          "Nach dem Soll fragen.",
          "Soll anzeigen.",
          "Nach dem Ist fragen.",
          "Ist anzeigen.",
          "Ist minus Soll ausrechnen und in die Kiste differenz legen.",
          "Die Differenz anzeigen."
        ] },
      { t: "code", h: "Schritt 3: Soll erreicht?",
        task: `<p>Zum Schluss soll das Programm entscheiden:</p><ul><li>Ist das Ist <b>größer oder gleich</b> dem Soll: <b>Soll erreicht</b></li><li>Sonst: <b>Es fehlen 20 Teile</b> (mit der richtigen Zahl)</li></ul><p>Bei 450 und 430:</p><pre class="out">Soll: 450
Ist: 430
Differenz: -20
Es fehlen 20 Teile</pre><p class="small muted">Wie viele fehlen, rechnest du mit soll - ist direkt in print aus.</p>`,
        starter: `soll = int(input("Soll? "))\nprint("Soll:", soll)\nist = int(input("Ist? "))\nprint("Ist:", ist)\ndifferenz = ist - soll\nprint("Differenz:", differenz)\n`,
        inputs: "450\n430",
        need: [{ re: "\\bif\\b", msg: "Benutze if, damit das Programm entscheiden kann." }, { re: "\\belse\\s*:", msg: "Benutze else: für den Fall, dass das Soll nicht erreicht ist." }],
        tests: [
          { in: ["450", "430"], out: "Soll: 450\nIst: 430\nDifferenz: -20\nEs fehlen 20 Teile" },
          { in: ["450", "470"], out: "Soll: 450\nIst: 470\nDifferenz: 20\nSoll erreicht" },
          { in: ["450", "450"], out: "Soll: 450\nIst: 450\nDifferenz: 0\nSoll erreicht" }
        ],
        hints: [
          "Die Bedingung heißt: ist >= soll. Am Ende der Zeile kommt ein Doppelpunkt.",
          "Unter if: print(\"Soll erreicht\") eingerückt. Dann else: und darunter eingerückt das zweite print.",
          "Das zweite print: print(\"Es fehlen\", soll - ist, \"Teile\")"
        ],
        solution: `soll = int(input("Soll? "))\nprint("Soll:", soll)\nist = int(input("Ist? "))\nprint("Ist:", ist)\ndifferenz = ist - soll\nprint("Differenz:", differenz)\nif ist >= soll:\n    print("Soll erreicht")\nelse:\n    print("Es fehlen", soll - ist, "Teile")`,
        explain: [
          "Nach dem Soll fragen.",
          "Soll anzeigen.",
          "Nach dem Ist fragen.",
          "Ist anzeigen.",
          "Differenz ausrechnen.",
          "Differenz anzeigen.",
          "Wenn das Ist größer oder gleich dem Soll ist …",
          "… dann: Soll erreicht.",
          "Sonst …",
          "… ausrechnen, wie viele fehlen, und mit Text davor und dahinter anzeigen."
        ] },
      { t: "text", h: "Geschafft!",
        html: `<p>Du hast dein erstes eigenes Programm gebaut. Es fragt nach, rechnet und entscheidet. Genau so arbeiten auch große Programme, nur mit mehr Zeilen.</p>
<p>Probier es ruhig noch ein paar Mal mit <b>Ausführen</b> und eigenen Zahlen im Feld Eingaben aus.</p>
<p><b>Ideen zum Weiterspielen</b> in der Spielwiese (unter Mehr):</p>
<ul><li>Zusätzlich nach dem Ausschuss fragen und ihn vom Ist abziehen.</li>
<li>Eine dritte Meldung, wenn das Soll weit übertroffen wurde.</li></ul>
<p>Als Nächstes lernst du noch vier Dinge, die dir den Weg in Stufe 1 leichter machen: genauer vergleichen, mehrere Fälle, Schritte wiederholen und Listen. Dann folgt dein zweites Mini-Projekt und zum Schluss eine kleine Abschlussprüfung.</p>` },
      { t: "quiz", q: "Welche Sätze zu deinem Soll/Ist-Rechner stimmen?",
        opts: [
          ["int(input(…)) sorgt dafür, dass man mit der Eingabe rechnen kann.", true, "input gibt Text, int macht eine Zahl daraus."],
          ["differenz = ist - soll ergibt eine negative Zahl, wenn Teile fehlen.", true, "Zum Beispiel 430 - 450 = -20."],
          ["Bei Ist gleich Soll zeigt das Programm Es fehlen 0 Teile an.", false, "Bei >= gilt auch Gleichstand als erreicht. Es zeigt Soll erreicht an."],
          ["print(\"Es fehlen\", 20, \"Teile\") zeigt Es fehlen 20 Teile an.", true, "Kommas trennen die Teile, print setzt Leerzeichen dazwischen."],
          ["Die Reihenfolge der Zeilen ist egal, der Computer sortiert sie.", false, "Er arbeitet von oben nach unten. Erst fragen, dann rechnen."]
        ] }
    ]
  },
  {
    id: "s0-w2", titel: "Abschlussprüfung Stufe 0", min: 20, wdh: true,
    schritte: [
      { t: "text", h: "Zeig, was du kannst",
        html: `<p>Das ist die letzte Station von Stufe 0. Auch hier kommt <b>nichts Neues</b>. Alles stammt aus den Lektionen 1 bis 9 (die Grundlagen), bunt gemischt, mit einem Schwerpunkt auf Text und Zahl, Eingaben und Entscheidungen.</p>
<p>Am Ende siehst du, wie viele Übungen du <b>selbst gelöst</b> hast, also ohne die Lösung anzusehen. Tipps sind erlaubt.</p>
<p class="note small">Faustregel: Schaffst du 8 von 11 Übungen selbst, bist du bereit für Stufe 1. Wenn nicht, ist das kein Problem. Schau dir die Lektionen an, die in den Erklärungen genannt werden, und mach die Prüfung später noch mal.</p>` },
      { t: "pick", h: "Kleben oder rechnen?",
        html: `<pre><code>print("3" + "4")</code></pre><p>Was zeigt der Computer an?</p>`,
        mono: true,
        opts: [
          ["34", true, "Richtig. Beides sind Texte, also klebt + sie aneinander."],
          ["7", false, "Das käme bei Zahlen raus. Hier stehen beide in Anführungszeichen (Lektion 6)."],
          ["Eine Fehlermeldung", false, "Text + Text ist erlaubt, das klebt zusammen. Fehler gäbe es nur bei Text + Zahl."]
        ] },
      { t: "pick", h: "Text und Zahl zusammen",
        html: `<pre><code>print("Teile:", 20 * 3)</code></pre><p>Was zeigt der Computer an?</p>`,
        mono: true,
        opts: [
          ["Teile: 60", true, "Genau. Die Rechnung wird ausgeführt, und print setzt zwischen die Teile ein Leerzeichen."],
          ["Teile:60", false, "Fast. print setzt beim Komma automatisch ein Leerzeichen dazwischen (Lektion 6)."],
          ["Teile: 20 * 3", false, "Die Rechnung steht nicht in Anführungszeichen. Also rechnet der Computer."]
        ] },
      { t: "pick", h: "Eingabe und Plus",
        html: `<pre><code>menge = input("Menge? ")
print(menge + 10)</code></pre><p>Du tippst ein: <b>5</b>. Was passiert?</p>`,
        opts: [
          ["Eine Fehlermeldung: TypeError", true, "Richtig. input gibt immer Text zurück. Text + Zahl geht nicht. Mit int(input(…)) wäre es richtig (Lektion 7)."],
          ["15", false, "Das käme raus, wenn menge eine Zahl wäre. input gibt aber immer Text zurück."],
          ["510", false, "Kleben geht nur bei Text + Text. Hier ist 10 eine Zahl, deshalb gibt es einen Fehler."]
        ] },
      { t: "gap", h: "Damit gerechnet wird",
        task: `<p>Du tippst als Eingabe <b>500</b> ein. Welches Wort fehlt, damit das Programm rechnen kann?</p>`,
        code: `teile = ___(input("Teile? "))\nausschuss = 12\nprint("Gut:", teile - ausschuss)`,
        answers: [["int"]],
        out: "Teile? 500\nGut: 488",
        hints: [
          "input gibt Text zurück. Mit Text kann man nicht rechnen.",
          "Das Wort macht aus Text eine ganze Zahl. Es hat 3 Buchstaben.",
          "Tippe: int"
        ],
        explain: "int macht aus dem eingetippten Text eine Zahl. Erst dann klappt teile - ausschuss." },
      { t: "pick", h: "Genau an der Grenze",
        html: `<pre><code>temperatur = 80
if temperatur &gt; 80:
    print("Zu heiß")
else:
    print("Alles ok")</code></pre><p>Was zeigt der Computer an?</p>`,
        mono: true,
        opts: [
          ["Alles ok", true, "Richtig. 80 ist nicht größer als 80. Die Bedingung stimmt nicht, also läuft der else-Weg."],
          ["Zu heiß", false, "> heißt „größer als“. 80 ist aber gleich 80, nicht größer. Für „größer oder gleich“ bräuchte man >= (Lektion 8)."],
          ["Zu heiß\nAlles ok", false, "Bei if und else läuft immer nur genau einer der beiden Wege."]
        ] },
      { t: "gap", h: "Soll erreicht?",
        task: `<p>Das Soll gilt als erreicht, wenn das Ist <b>größer oder gleich</b> dem Soll ist. Welcher Vergleich fehlt?</p>`,
        code: `soll = 450\nist = 450\nif ist ___ soll:\n    print("Soll erreicht")`,
        answers: [[">="]],
        out: "Soll erreicht",
        hints: [
          "Gleichstand soll auch als erreicht zählen.",
          "Es sind zwei Zeichen: größer und gleich.",
          "Tippe: >="
        ],
        explain: ">= heißt größer oder gleich. Bei 450 und 450 stimmt die Bedingung also." },
      { t: "pick", h: "Welche Zeile prüft richtig?",
        html: `<p>Das Programm soll prüfen, ob die Variable <code>linie</code> gleich 3 ist. Welche Zeile ist richtig?</p>`,
        mono: true,
        opts: [
          ["if linie == 3:", true, "Richtig: zwei Gleichheitszeichen zum Vergleichen und ein Doppelpunkt am Ende."],
          ["if linie = 3:", false, "Ein einzelnes = heißt „leg in die Kiste“. Zum Vergleichen braucht man == (Lektion 8)."],
          ["if linie == 3", false, "Hier fehlt der Doppelpunkt am Ende. Das gibt einen SyntaxError."]
        ] },
      { t: "order", h: "Prüfregel für die Länge",
        task: `<p>Das Programm soll nach der Länge fragen. Ist das Teil <b>länger als 100</b>, soll <i>Aussortieren</i> erscheinen, sonst <i>In Ordnung</i>. Bring die Zeilen in die richtige Reihenfolge.</p>`,
        mono: true,
        lines: ["laenge = int(input(\"Länge? \"))", "if laenge > 100:", "    print(\"Aussortieren\")", "else:", "    print(\"In Ordnung\")"],
        hints: [
          "Zuerst muss das Programm die Länge kennen. Erst dann kann es vergleichen.",
          "Direkt unter if kommt die eingerückte Zeile für den Fall „zu lang“.",
          "Reihenfolge: fragen, if, Aussortieren, else, In Ordnung."
        ],
        out: "Länge? 102\nAussortieren",
        explain: "So sieht es aus, wenn man 102 eintippt. Erst fragen, dann entscheiden. Unter if und unter else steht jeweils die eingerückte Zeile, die zu diesem Weg gehört." },
      { t: "code", h: "Repariere das Programm",
        task: `<p>Dieses Programm soll bei mehr als 50 Teilen <b>Große Charge</b> anzeigen, sonst <b>Kleine Charge</b>. Es hat <b>zwei</b> Fehler. Führe es aus, lies die Meldung und repariere es Schritt für Schritt. Bei der Eingabe 80:</p><pre class="out">Große Charge</pre>`,
        starter: `menge = input("Menge? ")\nif menge > 50\n    print("Große Charge")\nelse:\n    print("Kleine Charge")\n`,
        inputs: "80",
        tests: [{ in: ["80"], out: "Große Charge" }, { in: ["20"], out: "Kleine Charge" }, { in: ["50"], out: "Kleine Charge" }],
        hints: [
          "Der erste Fehler ist ein SyntaxError in Zeile 2: Was steht am Ende jeder if-Zeile?",
          "Danach kommt ein TypeError: menge ist ein Text und wird mit der Zahl 50 verglichen. Was macht aus der Eingabe eine Zahl?",
          "Zeile 1: menge = int(input(\"Menge? \")) und Zeile 2: if menge > 50:"
        ],
        solution: `menge = int(input("Menge? "))\nif menge > 50:\n    print("Große Charge")\nelse:\n    print("Kleine Charge")`,
        explain: [
          "Nach der Menge fragen und mit int gleich eine Zahl daraus machen. Ohne int ist menge ein Text, und Text mit Zahl vergleichen gibt einen TypeError.",
          "Wenn die Menge größer als 50 ist … Der Doppelpunkt am Ende darf nicht fehlen.",
          "… dann: Große Charge.",
          "Sonst …",
          "… Kleine Charge."
        ] },
      { t: "code", h: "Soll pro Stunde",
        task: `<p>Die erste Zeile fragt schon nach dem Soll für eine 8-Stunden-Schicht. Schreib darunter eine Zeile, die ausrechnet, wie viele Teile das pro Stunde sind, und so anzeigt (bei 480):</p><pre class="out">Pro Stunde: 60.0</pre>`,
        starter: `soll = int(input("Soll? "))\n`,
        inputs: "480",
        need: [{ re: "soll\\s*/\\s*8", msg: "Lass den Computer rechnen: soll / 8" }],
        tests: [{ in: ["480"], out: "Pro Stunde: 60.0" }, { in: ["400"], out: "Pro Stunde: 50.0" }],
        hints: [
          "Text und Zahl zeigst du mit einem Komma in print an.",
          "Die Rechnung lautet soll / 8. Sie kann direkt in print stehen.",
          "Zeile 2: print(\"Pro Stunde:\", soll / 8)"
        ],
        solution: `soll = int(input("Soll? "))\nprint("Pro Stunde:", soll / 8)`,
        explain: [
          "Nach dem Soll fragen und eine Zahl daraus machen.",
          "Soll durch 8 Stunden teilen und mit Text davor anzeigen. Beim Teilen kommt eine Kommazahl heraus."
        ] },
      { t: "code", h: "Ganz allein: Ausschuss-Check",
        task: `<p>Das große Finale. Schreib ein Programm, das</p><ol><li>nach den <b>Teilen</b> fragt,</li><li>nach dem <b>Ausschuss</b> fragt,</li><li>die guten Teile ausrechnet und anzeigt,</li><li>prüft: Ist der Ausschuss <b>größer als 10</b>, zeigt es <i>Ausschuss zu hoch</i> an, sonst <i>Ausschuss ok</i>.</li></ol><p>Bei 500 Teilen und 12 Ausschuss:</p><pre class="out">Gute Teile: 488
Ausschuss zu hoch</pre><p class="small muted">Im Feld Eingaben stehen schon 500 und 12. Du kannst sie ändern und ausprobieren.</p>`,
        starter: `# Schreib dein Programm hier drunter\n`,
        inputs: "500\n12",
        need: [{ re: "int\\s*\\(\\s*input", msg: "Frag mit int(input(…)) nach, damit du mit den Eingaben rechnen kannst." },
               { re: "\\bif\\b", msg: "Benutze if, damit das Programm entscheiden kann." },
               { re: "\\belse\\s*:", msg: "Benutze else: für den Fall, dass der Ausschuss in Ordnung ist." }],
        tests: [
          { in: ["500", "12"], out: "Gute Teile: 488\nAusschuss zu hoch" },
          { in: ["300", "5"], out: "Gute Teile: 295\nAusschuss ok" },
          { in: ["200", "10"], out: "Gute Teile: 190\nAusschuss ok" }
        ],
        hints: [
          "Plane zuerst: fragen, fragen, rechnen, anzeigen, entscheiden. Das sind etwa 7 Zeilen.",
          "Die ersten Zeilen: teile = int(input(\"Teile? \")) und ausschuss = int(input(\"Ausschuss? \")). Dann gut = teile - ausschuss.",
          "Danach: print(\"Gute Teile:\", gut), dann if ausschuss > 10: mit eingerücktem print, dann else: mit eingerücktem print."
        ],
        solution: `teile = int(input("Teile? "))\nausschuss = int(input("Ausschuss? "))\ngut = teile - ausschuss\nprint("Gute Teile:", gut)\nif ausschuss > 10:\n    print("Ausschuss zu hoch")\nelse:\n    print("Ausschuss ok")`,
        explain: [
          "Nach den Teilen fragen und eine Zahl daraus machen.",
          "Nach dem Ausschuss fragen und eine Zahl daraus machen.",
          "Gute Teile ausrechnen: Teile minus Ausschuss.",
          "Die guten Teile mit Text davor anzeigen.",
          "Wenn der Ausschuss größer als 10 ist …",
          "… dann: Ausschuss zu hoch.",
          "Sonst …",
          "… Ausschuss ok."
        ] },
      { t: "text", h: "Stufe 0 geschafft!",
        html: `<p>Herzlichen Glückwunsch. Du hast die ganze Stufe 0 durchgearbeitet. Du kannst jetzt:</p>
<ul><li>Programme lesen und von oben nach unten durchdenken,</li>
<li>Fehlermeldungen lesen und reparieren,</li>
<li>rechnen und Werte in Variablen merken,</li>
<li>Text und Zahl auseinanderhalten,</li>
<li>nach Eingaben fragen und mit if/elif/else entscheiden,</li>
<li>Schritte mit einer Schleife wiederholen und Listen durchgehen.</li></ul>
<p>Auf dem nächsten Bildschirm siehst du, wie viele Übungen du selbst gelöst hast. In Stufe 1 vertiefst du Schleifen und Listen und lernst, eigene Befehle zu bauen.</p>` },
      { t: "quiz", q: "Welche Sätze stimmen?",
        opts: [
          ["input gibt immer Text zurück, auch wenn man eine Zahl eintippt.", true, "Deshalb braucht man int(input(…)) zum Rechnen."],
          ["print(\"Teile:\", 5) zeigt Teile: 5 an.", true, "Das Komma trennt, print setzt ein Leerzeichen dazwischen."],
          ["Bei temperatur = 80 stimmt die Bedingung temperatur > 80.", false, "80 ist nicht größer als 80. Dafür bräuchte man >=."],
          ["if linie = 3: vergleicht, ob linie gleich 3 ist.", false, "Vergleichen geht mit ==. Ein einzelnes = legt in die Kiste."],
          ["Die Zeilen unter if und else sind eingerückt.", true, "4 Leerzeichen zeigen, welche Zeilen zu welchem Weg gehören."]
        ] }
    ]
  }
];

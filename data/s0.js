// Neuralworks – Stufe 0: Erste Schritte (ganz ohne Vorwissen)
// Leichte Schritt-Typen zusätzlich zu text, code und quiz:
//   pick  = „Was kommt raus?“ – eine Antwort antippen (opts: [Text, richtig?, Erklärung])
//   gap   = Lücke füllen (code mit ___, answers: erlaubte Antworten je Lücke)
//   order = Zeilen in die richtige Reihenfolge bringen (lines in richtiger Reihenfolge)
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
  }
];

// Neuralworks – Stufe 1: Python-Start, Lektionen 4 bis 15 (Schleifen bis Projekt)
// Formate wie in data/s1.js. Erzeugt als JSON-Daten, damit Code mit \n sicher maskiert ist.
window.NW = window.NW || {};
NW.LEKTIONEN = NW.LEKTIONEN || {};
NW.LEKTIONEN.s1 = NW.LEKTIONEN.s1 || [];
NW.LEKTIONEN.s1.push(...[
 {
  "id": "s1-l4",
  "titel": "Wiederholen mit while",
  "min": 30,
  "schritte": [
   {
    "t": "text",
    "h": "Schleifen mit while",
    "html": "<p>Eine <code>while</code>-Schleife wiederholt ihren Block, <b>solange</b> die Bedingung wahr ist. Vor jedem Durchlauf prüft Python die Bedingung neu.</p>\n<pre><code>teile = 3\nwhile teile > 0:\n    print(\"Teil fertig\")\n    teile = teile - 1\nprint(\"Auftrag erledigt\")</code></pre>\n<table class=\"cmp\"><tr><th>VBA</th><th>Python</th></tr>\n<tr><td><code>Do While x &gt; 0<br>&nbsp;&nbsp;...<br>Loop</code></td><td><code>while x &gt; 0:<br>&nbsp;&nbsp;&nbsp;&nbsp;...</code></td></tr></table>\n<p>Ändert sich die Bedingung nie, läuft die Schleife endlos. Die App bricht dann nach 6 Sekunden ab und sagt dir Bescheid.</p>\n<p>Kurzschreibweise: <code>teile -= 1</code> heißt dasselbe wie <code>teile = teile - 1</code>, genauso <code>summe += 5</code>.</p>"
   },
   {
    "t": "code",
    "h": "Countdown vor dem Anlauf",
    "task": "<p>Lies eine ganze Zahl ein und zähle mit einer <code>while</code>-Schleife bis 1 herunter. Danach kommt „Start!“.</p><p>Bei 3:</p><pre class=\"out\">3\n2\n1\nStart!</pre>",
    "starter": "n = int(input(\"Startwert: \"))\n",
    "inputs": "3",
    "tests": [
     {
      "in": [
       "3"
      ],
      "out": "3\n2\n1\nStart!"
     },
     {
      "in": [
       "1"
      ],
      "out": "1\nStart!"
     },
     {
      "in": [
       "5"
      ],
      "out": "5\n4\n3\n2\n1\nStart!"
     }
    ],
    "need": [
     {
      "re": "\\bwhile\\b",
      "msg": "Löse die Aufgabe mit einer while-Schleife."
     }
    ],
    "hints": [
     "Die Schleife soll laufen, solange n größer als 0 ist: while n > 0:",
     "Im Block: zuerst n ausgeben, dann n um 1 verringern. Sonst läuft sie endlos.",
     "Nach der Schleife, nicht eingerückt: print(\"Start!\")"
    ],
    "solution": "n = int(input(\"Startwert: \"))\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint(\"Start!\")",
    "explain": [
     "Die Eingabe wird zur ganzen Zahl.",
     "Vor jedem Durchlauf prüft Python, ob n noch größer als 0 ist.",
     "Eingerückt, gehört zur Schleife: gibt den aktuellen Wert aus.",
     "n wird kleiner. Ohne diese Zeile wäre die Bedingung immer wahr.",
     "Nicht eingerückt, läuft also erst, wenn die Schleife fertig ist."
    ]
   },
   {
    "t": "text",
    "h": "Eingaben sammeln bis 0",
    "html": "<p>Oft weißt du vorher nicht, wie viele Werte kommen. Dann liest du so lange ein, bis ein Endezeichen kommt, zum Beispiel 0:</p>\n<pre><code>wert = int(input(\"Stück: \"))\nwhile wert != 0:\n    # wert verarbeiten\n    wert = int(input(\"Stück: \"))</code></pre>\n<p>Die erste Eingabe steht vor der Schleife, die nächste am Ende des Blocks. So wird die 0 nie mitgezählt.</p>\n<p>Alternative: <code>while True:</code> mit <code>break</code>. <code>break</code> beendet die Schleife sofort.</p>"
   },
   {
    "t": "code",
    "h": "Stückzahlen summieren",
    "task": "<p>Lies Stückzahlen ein, bis 0 eingegeben wird. Gib danach die Summe und die Anzahl der Eingaben aus (die 0 zählt nicht mit).</p><p>Bei 12, 8, 0:</p><pre class=\"out\">Summe: 20\nEingaben: 2</pre>",
    "starter": "summe = 0\nanzahl = 0\n# Lies hier Werte ein, bis 0 kommt\n\nprint(f\"Summe: {summe}\")\nprint(f\"Eingaben: {anzahl}\")\n",
    "inputs": "12\n8\n0",
    "tests": [
     {
      "in": [
       "12",
       "8",
       "0"
      ],
      "out": "Summe: 20\nEingaben: 2"
     },
     {
      "in": [
       "0"
      ],
      "out": "Summe: 0\nEingaben: 0"
     },
     {
      "in": [
       "5",
       "5",
       "5",
       "5",
       "0"
      ],
      "out": "Summe: 20\nEingaben: 4"
     }
    ],
    "need": [
     {
      "re": "\\bwhile\\b",
      "msg": "Löse die Aufgabe mit einer while-Schleife."
     }
    ],
    "hints": [
     "Lies den ersten Wert vor der Schleife ein. Die Bedingung lautet: while wert != 0:",
     "Im Block: summe += wert und anzahl += 1. Am Ende des Blocks den nächsten Wert einlesen.",
     "Vergisst du das erneute input() im Block, läuft die Schleife endlos."
    ],
    "solution": "summe = 0\nanzahl = 0\nwert = int(input(\"Stück (0 = Ende): \"))\nwhile wert != 0:\n    summe += wert\n    anzahl += 1\n    wert = int(input(\"Stück (0 = Ende): \"))\nprint(f\"Summe: {summe}\")\nprint(f\"Eingaben: {anzahl}\")",
    "explain": [
     "Die Summe startet bei 0.",
     "Der Zähler startet ebenfalls bei 0.",
     "Der erste Wert wird vor der Schleife gelesen, damit die Bedingung etwas zum Prüfen hat.",
     "Die Schleife läuft, solange keine 0 eingegeben wurde.",
     "Kurz für summe = summe + wert.",
     "Jede gültige Eingabe erhöht den Zähler um 1.",
     "Den nächsten Wert lesen. Ist er 0, endet die Schleife bei der nächsten Prüfung.",
     "Nach der Schleife: Ausgabe der Summe.",
     "Und der Anzahl."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zu while stimmen?",
    "opts": [
     [
      "Eine while-Schleife läuft, solange ihre Bedingung wahr ist.",
      true,
      "Vor jedem Durchlauf wird die Bedingung neu geprüft."
     ],
     [
      "Ändert sich die Bedingung nie, läuft die Schleife endlos.",
      true,
      "Darum muss sich im Block etwas ändern, das die Bedingung irgendwann falsch macht."
     ],
     [
      "break beendet die Schleife sofort, auch mitten im Block.",
      true,
      "Der Rest des Blocks wird übersprungen, es geht hinter der Schleife weiter."
     ],
     [
      "Der Block einer while-Schleife läuft immer mindestens einmal.",
      false,
      "Die Bedingung wird zuerst geprüft. Ist sie gleich falsch, läuft der Block kein einziges Mal."
     ],
     [
      "zahl += 2 bedeutet dasselbe wie zahl = 2.",
      false,
      "zahl += 2 heißt zahl = zahl + 2, der alte Wert wird also erhöht."
     ]
    ]
   }
  ]
 },
 {
  "id": "s1-l5",
  "titel": "Zählschleifen mit for",
  "min": 30,
  "schritte": [
   {
    "t": "text",
    "h": "for und range",
    "html": "<p>Wenn du vorher weißt, wie oft etwas passieren soll, nimmst du <code>for</code> mit <code>range</code>:</p>\n<pre><code>for i in range(1, 4):\n    print(\"Durchlauf\", i)</code></pre><pre class=\"out\">Durchlauf 1\nDurchlauf 2\nDurchlauf 3</pre>\n<table class=\"cmp\"><tr><th>Ausdruck</th><th>Zahlen</th></tr>\n<tr><td><code>range(4)</code></td><td>0, 1, 2, 3</td></tr>\n<tr><td><code>range(1, 4)</code></td><td>1, 2, 3</td></tr>\n<tr><td><code>range(0, 20, 5)</code></td><td>0, 5, 10, 15</td></tr></table>\n<p>Wichtig: Die Endzahl gehört <b>nicht</b> dazu. <code>For i = 1 To 3</code> aus VBA entspricht <code>range(1, 4)</code>.</p>"
   },
   {
    "t": "text",
    "h": "Zahlen schön ausgeben",
    "html": "<p>Mit einem Format im f-String legst du die Nachkommastellen fest. Hinter die Variable kommt ein Doppelpunkt und <code>.2f</code> für 2 Stellen:</p>\n<pre><code>betrag = 49.5\nprint(f\"{betrag:.2f} €\")</code></pre><pre class=\"out\">49.50 €</pre>\n<p>Im f-String darf auch gerechnet werden: <code>f\"{3 * 16.5:.2f}\"</code> ergibt <code>49.50</code>.</p>"
   },
   {
    "t": "code",
    "h": "Lohntabelle",
    "task": "<p>Lies den Stundenlohn als Kommazahl ein. Gib für 1 bis 8 Stunden den Verdienst mit 2 Nachkommastellen aus.</p><p>Bei 16.5:</p><pre class=\"out\">1 h: 16.50 €\n2 h: 33.00 €\n3 h: 49.50 €\n4 h: 66.00 €\n5 h: 82.50 €\n6 h: 99.00 €\n7 h: 115.50 €\n8 h: 132.00 €</pre>",
    "starter": "lohn = float(input(\"Stundenlohn: \"))\n",
    "inputs": "16.5",
    "tests": [
     {
      "in": [
       "16.5"
      ],
      "out": "1 h: 16.50 €\n2 h: 33.00 €\n3 h: 49.50 €\n4 h: 66.00 €\n5 h: 82.50 €\n6 h: 99.00 €\n7 h: 115.50 €\n8 h: 132.00 €"
     },
     {
      "in": [
       "17.25"
      ],
      "out": "1 h: 17.25 €\n2 h: 34.50 €\n3 h: 51.75 €\n4 h: 69.00 €\n5 h: 86.25 €\n6 h: 103.50 €\n7 h: 120.75 €\n8 h: 138.00 €"
     }
    ],
    "need": [
     {
      "re": "\\bfor\\b",
      "msg": "Löse die Aufgabe mit einer for-Schleife."
     }
    ],
    "hints": [
     "Die Stunden laufen von 1 bis 8, also range(1, 9).",
     "for h in range(1, 9): und im Block den Verdienst h * lohn ausgeben.",
     "Die Ausgabe: print(f\"{h} h: {h * lohn:.2f} €\")"
    ],
    "solution": "lohn = float(input(\"Stundenlohn: \"))\nfor h in range(1, 9):\n    print(f\"{h} h: {h * lohn:.2f} €\")",
    "explain": [
     "Der Lohn wird als Kommazahl eingelesen.",
     "h nimmt nacheinander die Werte 1 bis 8 an. Die 9 gehört nicht mehr dazu.",
     "Der f-String rechnet h * lohn und zeigt das Ergebnis mit 2 Nachkommastellen."
    ]
   },
   {
    "t": "code",
    "h": "Jedes 5. Teil prüfen",
    "task": "<p>Bei der Qualitätskontrolle wird jedes 5. Teil geprüft. Lies die Anzahl der Teile ein und gib die Nummern der Prüfteile aus, danach ihre Anzahl.</p><p>Bei 12 Teilen:</p><pre class=\"out\">Prüfen: Teil 5\nPrüfen: Teil 10\nPrüfteile: 2</pre>",
    "starter": "n = int(input(\"Anzahl Teile: \"))\nanzahl = 0\n",
    "inputs": "12",
    "tests": [
     {
      "in": [
       "12"
      ],
      "out": "Prüfen: Teil 5\nPrüfen: Teil 10\nPrüfteile: 2"
     },
     {
      "in": [
       "4"
      ],
      "out": "Prüfteile: 0"
     },
     {
      "in": [
       "20"
      ],
      "out": "Prüfen: Teil 5\nPrüfen: Teil 10\nPrüfen: Teil 15\nPrüfen: Teil 20\nPrüfteile: 4"
     }
    ],
    "need": [
     {
      "re": "\\brange\\(",
      "msg": "Nutze range() mit Schrittweite."
     }
    ],
    "hints": [
     "range kann in Schritten zählen: range(5, ..., 5) liefert 5, 10, 15, ...",
     "Damit auch Teil n selbst dabei sein kann, muss das Ende n + 1 sein.",
     "for nr in range(5, n + 1, 5): dann ausgeben und anzahl += 1. Am Ende die Anzahl ausgeben."
    ],
    "solution": "n = int(input(\"Anzahl Teile: \"))\nanzahl = 0\nfor nr in range(5, n + 1, 5):\n    print(f\"Prüfen: Teil {nr}\")\n    anzahl += 1\nprint(f\"Prüfteile: {anzahl}\")",
    "explain": [
     "Die Anzahl der Teile wird eingelesen.",
     "Zähler für die Prüfteile.",
     "Start 5, Ende n + 1 (gehört nicht dazu), Schrittweite 5. Bei n = 4 läuft die Schleife gar nicht.",
     "Gibt die Nummer des Prüfteils aus.",
     "Zählt das Prüfteil.",
     "Nach der Schleife: wie viele Teile geprüft werden."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zu for und range stimmen?",
    "opts": [
     [
      "for i in range(3): print(i) gibt 0, 1 und 2 aus.",
      true,
      "range(3) beginnt bei 0 und endet vor der 3."
     ],
     [
      "range(1, 5) enthält die Zahlen 1, 2, 3, 4 und 5.",
      false,
      "Die Endzahl gehört nicht dazu: 1, 2, 3, 4."
     ],
     [
      "range(0, 10, 5) enthält genau die Zahlen 0 und 5.",
      true,
      "Schrittweite 5, und die 10 gehört als Endzahl nicht dazu."
     ],
     [
      "For i = 1 To 5 aus VBA entspricht for i in range(1, 6).",
      true,
      "Weil die Endzahl nicht dazugehört, braucht Python eine Zahl mehr."
     ],
     [
      "f\"{2.5:.2f}\" ergibt den Text 2.5 mit einer Stelle.",
      false,
      "Das Format .2f zeigt immer 2 Nachkommastellen: 2.50."
     ]
    ]
   }
  ]
 },
 {
  "id": "s1-l6",
  "titel": "Listen",
  "min": 30,
  "schritte": [
   {
    "t": "text",
    "h": "Viele Werte in einer Liste",
    "html": "<p>Eine Liste speichert mehrere Werte in einer Variable. Sie steht in eckigen Klammern:</p>\n<pre><code>stunden = [8, 9.5, 7]\nprint(stunden[0])    # 8, Python zählt ab 0\nprint(stunden[-1])   # 7, der letzte Wert\nstunden.append(10)   # hängt 10 hinten an\nprint(len(stunden))  # 4 Einträge</code></pre>\n<table class=\"cmp\"><tr><th>Ausdruck</th><th>Ergebnis</th></tr>\n<tr><td><code>sum(stunden)</code></td><td>Summe</td></tr>\n<tr><td><code>min(stunden)</code>, <code>max(stunden)</code></td><td>kleinster, größter Wert</td></tr>\n<tr><td><code>8 in stunden</code></td><td>True, wenn 8 vorkommt</td></tr></table>\n<p>Anders als ein VBA-Array muss eine Liste nicht mit fester Größe angelegt werden. Sie wächst mit jedem <code>append</code>. Eine leere Liste schreibst du als <code>[]</code>.</p>"
   },
   {
    "t": "code",
    "h": "Wochenstunden",
    "task": "<p>Werte die Liste mit den Stunden von Montag bis Freitag aus. Nutze <code>len</code>, <code>sum</code>, <code>max</code> und für Montag und Freitag den Index:</p><pre class=\"out\">Tage: 5\nGesamt: 43.5 h\nLängster Tag: 10 h\nMontag: 7.5 h\nFreitag: 8.5 h</pre>",
    "starter": "stunden = [7.5, 9.5, 10, 8, 8.5]\n# Gib Tage, Gesamt, längsten Tag, Montag und Freitag aus\n",
    "tests": [
     {
      "in": [],
      "out": "Tage: 5\nGesamt: 43.5 h\nLängster Tag: 10 h\nMontag: 7.5 h\nFreitag: 8.5 h"
     }
    ],
    "need": [
     {
      "re": "len\\(",
      "msg": "Nutze len() für die Anzahl."
     },
     {
      "re": "sum\\(",
      "msg": "Nutze sum() für die Summe."
     },
     {
      "re": "max\\(",
      "msg": "Nutze max() für den längsten Tag."
     },
     {
      "re": "\\[-1\\]",
      "msg": "Nutze für Freitag den Index -1."
     }
    ],
    "hints": [
     "Die Anzahl liefert len(stunden), die Summe sum(stunden), den größten Wert max(stunden).",
     "Montag ist der erste Eintrag, also Index 0. Freitag ist der letzte: Index -1.",
     "Zum Beispiel: print(f\"Montag: {stunden[0]} h\")"
    ],
    "solution": "stunden = [7.5, 9.5, 10, 8, 8.5]\nprint(f\"Tage: {len(stunden)}\")\nprint(f\"Gesamt: {sum(stunden)} h\")\nprint(f\"Längster Tag: {max(stunden)} h\")\nprint(f\"Montag: {stunden[0]} h\")\nprint(f\"Freitag: {stunden[-1]} h\")",
    "explain": [
     "Die Liste mit 5 Werten. Ganze Zahlen und Kommazahlen dürfen gemischt sein.",
     "len() zählt die Einträge.",
     "sum() addiert alle Werte. Weil Kommazahlen dabei sind, ist das Ergebnis ein float.",
     "max() liefert den größten Wert, hier die 10.",
     "Index 0 ist der erste Eintrag.",
     "Index -1 ist immer der letzte Eintrag, egal wie lang die Liste ist."
    ]
   },
   {
    "t": "code",
    "h": "Messwerte sammeln",
    "task": "<p>Lies Messwerte (Kommazahlen) ein, bis 0 kommt, und sammle sie mit <code>append</code> in der Liste. Gib danach Anzahl, kleinsten und größten Wert aus. Wurde gar kein Wert eingegeben, gib „Keine Messwerte“ aus.</p><p>Bei 10.02, 9.98, 10.05, 0:</p><pre class=\"out\">Anzahl: 3\nKleinster: 9.98\nGrößter: 10.05</pre>",
    "starter": "werte = []\neingabe = float(input(\"Messwert (0 = Ende): \"))\n# Sammle die Werte mit while und append\n\n# Werte auswerten\n",
    "inputs": "10.02\n9.98\n10.05\n0",
    "tests": [
     {
      "in": [
       "10.02",
       "9.98",
       "10.05",
       "0"
      ],
      "out": "Anzahl: 3\nKleinster: 9.98\nGrößter: 10.05"
     },
     {
      "in": [
       "0"
      ],
      "out": "Keine Messwerte"
     },
     {
      "in": [
       "10",
       "0"
      ],
      "out": "Anzahl: 1\nKleinster: 10.0\nGrößter: 10.0"
     }
    ],
    "need": [
     {
      "re": "\\.append\\(",
      "msg": "Sammle die Werte mit append()."
     }
    ],
    "hints": [
     "Die Schleife kennst du aus Lektion 4: while eingabe != 0: und am Ende des Blocks neu einlesen.",
     "Im Block: werte.append(eingabe)",
     "Eine leere Liste gilt bei if als falsch. Also: if werte: ... else: print(\"Keine Messwerte\")"
    ],
    "solution": "werte = []\neingabe = float(input(\"Messwert (0 = Ende): \"))\nwhile eingabe != 0:\n    werte.append(eingabe)\n    eingabe = float(input(\"Messwert (0 = Ende): \"))\nif werte:\n    print(f\"Anzahl: {len(werte)}\")\n    print(f\"Kleinster: {min(werte)}\")\n    print(f\"Größter: {max(werte)}\")\nelse:\n    print(\"Keine Messwerte\")",
    "explain": [
     "Eine leere Liste, die gleich gefüllt wird.",
     "Der erste Messwert.",
     "Solange keine 0 kommt.",
     "Hängt den Wert hinten an die Liste an.",
     "Den nächsten Wert lesen.",
     "Eine Liste mit Einträgen gilt als wahr, eine leere als falsch.",
     "Anzahl der Einträge.",
     "Kleinster Wert. Bei einer leeren Liste gäbe min() einen Fehler, deshalb vorher das if.",
     "Größter Wert.",
     "Greift, wenn die Liste leer ist.",
     "Hinweis statt Fehlermeldung."
    ]
   },
   {
    "t": "quiz",
    "q": "liste = [4, 8, 15, 16]. Welche Aussagen stimmen?",
    "opts": [
     [
      "liste[0] ist 4.",
      true,
      "Python zählt ab 0, Index 0 ist der erste Eintrag."
     ],
     [
      "liste[4] ist 16.",
      false,
      "Der letzte Index ist 3. liste[4] führt zu einem IndexError."
     ],
     [
      "liste[-1] ist 16.",
      true,
      "Negative Indizes zählen von hinten, -1 ist der letzte Eintrag."
     ],
     [
      "Nach liste.append(23) ist len(liste) gleich 5.",
      true,
      "append hängt einen Eintrag an, aus 4 werden 5."
     ],
     [
      "sum(liste) ergibt 16, also den größten Wert.",
      false,
      "sum addiert alles: 43. Den größten Wert liefert max."
     ]
    ]
   }
  ]
 },
 {
  "id": "s1-l7",
  "titel": "Listen auswerten",
  "min": 30,
  "schritte": [
   {
    "t": "text",
    "h": "Jeden Wert durchgehen",
    "html": "<p>Mit <code>for</code> gehst du eine Liste direkt durch. Die Variable bekommt bei jedem Durchlauf den nächsten Wert:</p>\n<pre><code>masse = [10.02, 9.91, 10.04]\nfor m in masse:\n    if abs(m - 10) &lt;= 0.05:\n        print(m, \"OK\")</code></pre>\n<p><code>abs()</code> liefert den Betrag, also die Abweichung ohne Vorzeichen: <code>abs(-0.09)</code> ist 0.09.</p>\n<table class=\"cmp\"><tr><th>Aufgabe</th><th>Muster</th></tr>\n<tr><td>Zählen</td><td><code>anzahl += 1</code> im if</td></tr>\n<tr><td>Filtern</td><td><code>gut.append(m)</code> im if</td></tr>\n<tr><td>Durchschnitt</td><td><code>sum(liste) / len(liste)</code></td></tr>\n<tr><td>Sortieren</td><td><code>sorted(liste)</code></td></tr></table>"
   },
   {
    "t": "code",
    "h": "Toleranzprüfung",
    "task": "<p>Das Sollmaß ist 10 mm, erlaubt sind ±0.05 mm. Der Code liest schon die Anzahl und die Maße in die Liste <code>masse</code> ein. Gib für jedes Maß „OK“ oder „Ausschuss“ aus und am Ende, wie viele Ausschuss sind.</p><p>Bei 3 Maßen 10.02, 10.08, 9.97:</p><pre class=\"out\">10.02 OK\n10.08 Ausschuss\n9.97 OK\nAusschuss: 1 von 3</pre>",
    "starter": "n = int(input(\"Anzahl: \"))\nmasse = []\nfor i in range(n):\n    masse.append(float(input(\"Maß: \")))\n# Prüfe hier jedes Maß\n",
    "inputs": "3\n10.02\n10.08\n9.97",
    "tests": [
     {
      "in": [
       "3",
       "10.02",
       "10.08",
       "9.97"
      ],
      "out": "10.02 OK\n10.08 Ausschuss\n9.97 OK\nAusschuss: 1 von 3"
     },
     {
      "in": [
       "2",
       "9.9",
       "10.1"
      ],
      "out": "9.9 Ausschuss\n10.1 Ausschuss\nAusschuss: 2 von 2"
     },
     {
      "in": [
       "1",
       "10"
      ],
      "out": "10.0 OK\nAusschuss: 0 von 1"
     }
    ],
    "need": [
     {
      "re": "for\\s+\\w+\\s+in\\s+masse",
      "msg": "Gehe die Liste mit for ... in masse: durch."
     }
    ],
    "hints": [
     "Lege einen Zähler ausschuss = 0 an und gehe mit for m in masse: alle Maße durch.",
     "Die Bedingung für OK: abs(m - 10) <= 0.05",
     "Im else-Zweig: ausgeben und ausschuss += 1. Nach der Schleife: print(f\"Ausschuss: {ausschuss} von {len(masse)}\")"
    ],
    "solution": "n = int(input(\"Anzahl: \"))\nmasse = []\nfor i in range(n):\n    masse.append(float(input(\"Maß: \")))\nausschuss = 0\nfor m in masse:\n    if abs(m - 10) <= 0.05:\n        print(f\"{m} OK\")\n    else:\n        print(f\"{m} Ausschuss\")\n        ausschuss += 1\nprint(f\"Ausschuss: {ausschuss} von {len(masse)}\")",
    "explain": [
     "Wie viele Maße kommen.",
     "Leere Liste für die Maße.",
     "Die Schleife läuft n-mal. i wird hier nicht gebraucht, nur gezählt.",
     "Jedes Maß wird als Kommazahl gelesen und angehängt.",
     "Zähler für den Ausschuss.",
     "m bekommt nacheinander jedes Maß aus der Liste.",
     "Die Abweichung vom Sollmaß, ohne Vorzeichen, darf höchstens 0.05 sein.",
     "Im Toleranzbereich.",
     "Sonst ist es Ausschuss.",
     "Ausgabe für das Ausschussteil.",
     "Und mitzählen.",
     "Nach der Schleife die Zusammenfassung. len(masse) ist die Gesamtzahl."
    ]
   },
   {
    "t": "code",
    "h": "Überstunden der Woche",
    "task": "<p>Berechne aus der Liste die Summe der Überstunden (alles über 8 h pro Tag), die Anzahl der Tage mit Überstunden und den Durchschnitt pro Tag mit 2 Nachkommastellen:</p><pre class=\"out\">Überstunden: 4.25 h\nTage mit Überstunden: 3\nSchnitt: 8.65 h</pre>",
    "starter": "tage = [8.5, 8, 9.75, 7, 10]\n# Werte die Liste aus\n",
    "tests": [
     {
      "in": [],
      "out": "Überstunden: 4.25 h\nTage mit Überstunden: 3\nSchnitt: 8.65 h"
     }
    ],
    "need": [
     {
      "re": "\\bfor\\b",
      "msg": "Gehe die Liste mit einer for-Schleife durch."
     }
    ],
    "hints": [
     "Zwei Startwerte: summe = 0 und anzahl = 0. Dann for h in tage:",
     "Nur wenn h > 8: summe += h - 8 und anzahl += 1",
     "Durchschnitt: sum(tage) / len(tage), ausgegeben mit :.2f"
    ],
    "solution": "tage = [8.5, 8, 9.75, 7, 10]\nsumme = 0\nanzahl = 0\nfor h in tage:\n    if h > 8:\n        summe += h - 8\n        anzahl += 1\nprint(f\"Überstunden: {summe} h\")\nprint(f\"Tage mit Überstunden: {anzahl}\")\nschnitt = sum(tage) / len(tage)\nprint(f\"Schnitt: {schnitt:.2f} h\")",
    "explain": [
     "Die Stunden von Montag bis Freitag.",
     "Summe der Überstunden.",
     "Zähler für die Tage mit Überstunden.",
     "h ist nacheinander jeder Tageswert.",
     "Nur Tage über 8 Stunden zählen.",
     "Nur der Teil über 8 Stunden kommt dazu.",
     "Der Tag wird gezählt.",
     "0.5 + 1.75 + 2 = 4.25.",
     "Drei Tage lagen über 8 Stunden.",
     "Durchschnitt: Summe aller Tage geteilt durch die Anzahl.",
     "Mit .2f werden genau 2 Nachkommastellen gezeigt."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zum Auswerten von Listen stimmen?",
    "opts": [
     [
      "for m in masse: geht jeden Wert der Liste der Reihe nach durch.",
      true,
      "m bekommt bei jedem Durchlauf den nächsten Wert."
     ],
     [
      "abs(-0.03) ergibt 0.03.",
      true,
      "abs() entfernt das Vorzeichen."
     ],
     [
      "sum(liste) / len(liste) berechnet den Durchschnitt.",
      true,
      "Summe geteilt durch Anzahl."
     ],
     [
      "sorted(liste) gibt die Werte absteigend sortiert zurück.",
      false,
      "sorted sortiert aufsteigend. Absteigend geht mit sorted(liste, reverse=True)."
     ],
     [
      "Eine for-Schleife über eine Liste braucht range(len(liste)).",
      false,
      "for wert in liste: reicht. range(len(...)) brauchst du nur, wenn du den Index willst."
     ]
    ]
   }
  ]
 },
 {
  "id": "s1-l8",
  "titel": "Eigene Funktionen",
  "min": 35,
  "schritte": [
   {
    "t": "text",
    "h": "Funktionen mit def",
    "html": "<p>Eine Funktion fasst Code unter einem Namen zusammen. Du schreibst sie einmal und rufst sie beliebig oft auf:</p>\n<pre><code>def brutto(stunden, lohn):\n    return stunden * lohn\n\nprint(brutto(8, 17.5))   # 140.0</code></pre>\n<ul><li><code>def</code> leitet die Funktion ein, in Klammern stehen die <b>Parameter</b>.</li>\n<li><code>return</code> gibt das Ergebnis zurück und beendet die Funktion.</li>\n<li>Ohne <code>return</code> liefert sie <code>None</code>, also „nichts“.</li></ul>\n<table class=\"cmp\"><tr><th>VBA</th><th>Python</th></tr>\n<tr><td><code>Function Brutto(h, l)<br>&nbsp;&nbsp;Brutto = h * l<br>End Function</code></td><td><code>def brutto(h, l):<br>&nbsp;&nbsp;&nbsp;&nbsp;return h * l</code></td></tr></table>\n<p><b>return statt print:</b> Eine Funktion, die ihr Ergebnis zurückgibt, kannst du weiterverwenden, z. B. in einer Rechnung. Ein <code>print</code> in der Funktion zeigt den Wert nur an.</p>"
   },
   {
    "t": "code",
    "h": "Funktion für Überstunden",
    "task": "<p>Schreib die Funktion <code>ueberstunden(stunden)</code>. Sie gibt die Stunden über 8 <b>zurück</b> (mit <code>return</code>), bei 8 oder weniger 0.</p><p>Die beiden <code>print</code>-Zeilen unten testen sie und geben aus:</p><pre class=\"out\">1.5\n0</pre>",
    "starter": "def ueberstunden(stunden):\n    # Gib die Stunden über 8 zurück, sonst 0\n    pass\n\nprint(ueberstunden(9.5))\nprint(ueberstunden(7))\n",
    "tests": [
     {
      "in": [],
      "check": "ueberstunden(9.5) == 1.5",
      "msg": "ueberstunden(9.5) sollte 1.5 zurückgeben. Nutze return, nicht print."
     },
     {
      "in": [],
      "check": "ueberstunden(8) == 0",
      "msg": "ueberstunden(8) sollte 0 zurückgeben."
     },
     {
      "in": [],
      "check": "ueberstunden(6) == 0",
      "msg": "ueberstunden(6) sollte 0 zurückgeben, nicht -2."
     },
     {
      "in": [],
      "check": "ueberstunden(10.25) == 2.25",
      "msg": "ueberstunden(10.25) sollte 2.25 zurückgeben."
     },
     {
      "in": [],
      "out": "1.5\n0"
     }
    ],
    "hints": [
     "Ersetze pass durch ein if: if stunden > 8:",
     "Im if: return stunden - 8. Danach, nicht mehr im if: return 0",
     "Ein return beendet die Funktion. Das zweite return wird also nur erreicht, wenn das if nicht zutraf."
    ],
    "solution": "def ueberstunden(stunden):\n    if stunden > 8:\n        return stunden - 8\n    return 0\nprint(ueberstunden(9.5))\nprint(ueberstunden(7))",
    "explain": [
     "Die Funktion heißt ueberstunden und bekommt einen Wert, der in der Funktion stunden heißt.",
     "Mehr als 8 Stunden?",
     "Dann wird die Differenz zurückgegeben, und die Funktion ist sofort fertig.",
     "Wird nur erreicht, wenn das if nicht zutraf.",
     "Aufruf mit 9.5, print zeigt das Ergebnis 1.5.",
     "Aufruf mit 7, Ergebnis 0."
    ]
   },
   {
    "t": "text",
    "h": "Mehrere Parameter und Standardwerte",
    "html": "<p>Ein Parameter kann einen <b>Standardwert</b> haben. Lässt du ihn beim Aufruf weg, wird der Standard genommen:</p>\n<pre><code>def zuschlag(betrag, prozent=25):\n    return betrag * prozent / 100\n\nzuschlag(200)       # 50.0, prozent ist 25\nzuschlag(200, 50)   # 100.0\nzuschlag(200, prozent=10)  # 20.0, mit Namen</code></pre>\n<p>Variablen, die du in einer Funktion anlegst, gibt es nur dort. Außerhalb sind sie unbekannt.</p>"
   },
   {
    "t": "code",
    "h": "Verdienst mit Nachtzuschlag",
    "task": "<p>Schreib die Funktion <code>verdienst(stunden, lohn, nacht=False)</code>. Sie gibt Stunden mal Lohn zurück, gerundet auf 2 Stellen. Ist <code>nacht</code> wahr, kommen 25 % Zuschlag dazu.</p><pre class=\"out\">160\n200.0</pre>",
    "starter": "def verdienst(stunden, lohn, nacht=False):\n    pass\n\nprint(verdienst(8, 20))\nprint(verdienst(8, 20, True))\n",
    "tests": [
     {
      "in": [],
      "check": "verdienst(8, 20) == 160",
      "msg": "verdienst(8, 20) sollte 160 zurückgeben."
     },
     {
      "in": [],
      "check": "verdienst(8, 20, True) == 200",
      "msg": "verdienst(8, 20, True) sollte mit 25 % Zuschlag 200 zurückgeben."
     },
     {
      "in": [],
      "check": "verdienst(7.5, 16.8) == 126",
      "msg": "verdienst(7.5, 16.8) sollte 126 zurückgeben."
     },
     {
      "in": [],
      "check": "verdienst(7.5, 16.8, nacht=True) == 157.5",
      "msg": "verdienst(7.5, 16.8, nacht=True) sollte 157.5 zurückgeben."
     },
     {
      "in": [],
      "out": "160\n200.0"
     }
    ],
    "need": [
     {
      "re": "nacht\\s*=\\s*False",
      "msg": "Lass den Parameter nacht=False mit Standardwert stehen."
     }
    ],
    "hints": [
     "Rechne zuerst betrag = stunden * lohn.",
     "if nacht: betrag = betrag * 1.25 (25 % mehr heißt mal 1.25).",
     "Zum Schluss: return round(betrag, 2)"
    ],
    "solution": "def verdienst(stunden, lohn, nacht=False):\n    betrag = stunden * lohn\n    if nacht:\n        betrag = betrag * 1.25\n    return round(betrag, 2)\nprint(verdienst(8, 20))\nprint(verdienst(8, 20, True))",
    "explain": [
     "Drei Parameter. nacht ist False, wenn beim Aufruf nichts angegeben wird.",
     "Grundverdienst.",
     "if nacht: reicht, weil nacht schon True oder False ist. == True ist nicht nötig.",
     "25 % Zuschlag: mal 1.25.",
     "round(..., 2) rundet auf Cent und vermeidet Kommazahl-Ungenauigkeiten.",
     "Ohne Nacht: 8 × 20 = 160. round() auf eine ganze Zahl lässt sie ganzzahlig.",
     "Mit Nacht: 160 × 1.25 = 200.0, ein float."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zu Funktionen stimmen?",
    "opts": [
     [
      "return gibt einen Wert an die Stelle zurück, an der die Funktion aufgerufen wurde.",
      true,
      "Dort kannst du ihn speichern, ausgeben oder weiterrechnen."
     ],
     [
      "Eine Funktion ohne return liefert None zurück.",
      true,
      "None heißt „kein Wert“."
     ],
     [
      "Bei def f(x, y=2): ist f(5) ein gültiger Aufruf.",
      true,
      "y bekommt dann den Standardwert 2."
     ],
     [
      "Nach return läuft der restliche Code der Funktion weiter.",
      false,
      "return beendet die Funktion sofort."
     ],
     [
      "In einer Funktion angelegte Variablen gelten auch außerhalb.",
      false,
      "Sie gelten nur innerhalb der Funktion. Außerhalb gibt es einen NameError."
     ]
    ]
   }
  ]
 },
 {
  "id": "s1-l9",
  "titel": "Texte bearbeiten",
  "min": 30,
  "schritte": [
   {
    "t": "text",
    "h": "String-Methoden",
    "html": "<p>Texte haben eingebaute Methoden. Du rufst sie mit einem Punkt auf. Sie ändern den Text nicht, sondern liefern einen <b>neuen</b>:</p>\n<table class=\"cmp\"><tr><th>VBA</th><th>Python</th><th>Ergebnis</th></tr>\n<tr><td><code>Trim(s)</code></td><td><code>s.strip()</code></td><td>ohne Leerzeichen am Rand</td></tr>\n<tr><td><code>UCase(s)</code></td><td><code>s.upper()</code></td><td>GROSS</td></tr>\n<tr><td><code>Replace(s, \",\", \".\")</code></td><td><code>s.replace(\",\", \".\")</code></td><td>ersetzt</td></tr>\n<tr><td><code>Split(s, \"-\")</code></td><td><code>s.split(\"-\")</code></td><td>Liste der Teile</td></tr>\n<tr><td><code>Left(s, 3)</code></td><td><code>s[:3]</code></td><td>die ersten 3 Zeichen</td></tr>\n<tr><td><code>InStr(s, \"x\") &gt; 0</code></td><td><code>\"x\" in s</code></td><td>True oder False</td></tr></table>\n<p>Methoden lassen sich verketten: <code>\" va-12 \".strip().upper()</code> ergibt <code>\"VA-12\"</code>.</p>"
   },
   {
    "t": "code",
    "h": "Deutsche Kommazahlen",
    "task": "<p>Wer am Handy oder aus Excel „7,5“ eingibt, bringt <code>float()</code> zum Absturz. Klick auf <b>Ausführen</b> (die Eingabe ist schon eingetragen), lies den Fehler und repariere das Programm. Es soll Komma und Punkt verstehen und Leerzeichen am Rand ignorieren.</p><pre class=\"out\">Stunden: 7.5</pre>",
    "starter": "eingabe = input(\"Stunden: \")\nstunden = float(eingabe)\nprint(f\"Stunden: {stunden}\")\n",
    "inputs": "7,5",
    "tests": [
     {
      "in": [
       "7,5"
      ],
      "out": "Stunden: 7.5"
     },
     {
      "in": [
       " 8 "
      ],
      "out": "Stunden: 8.0"
     },
     {
      "in": [
       "10,25"
      ],
      "out": "Stunden: 10.25"
     }
    ],
    "need": [
     {
      "re": "\\.replace\\(",
      "msg": "Nutze replace(), um das Komma zu ersetzen."
     }
    ],
    "hints": [
     "Der ValueError entsteht, weil float() nur einen Punkt als Dezimaltrennzeichen kennt.",
     "Ersetze vor dem Umwandeln das Komma: eingabe.replace(\",\", \".\")",
     "Zusammen: stunden = float(eingabe.strip().replace(\",\", \".\"))"
    ],
    "solution": "eingabe = input(\"Stunden: \")\nstunden = float(eingabe.strip().replace(\",\", \".\"))\nprint(f\"Stunden: {stunden}\")",
    "explain": [
     "Die Eingabe kommt als Text.",
     "strip() entfernt Leerzeichen am Rand, replace macht aus dem Komma einen Punkt, dann wandelt float() um.",
     "Ausgabe mit Punkt, so wie Python Kommazahlen schreibt."
    ]
   },
   {
    "t": "code",
    "h": "Artikelnummer zerlegen",
    "task": "<p>Artikelnummern sind aufgebaut wie <code>VA-2024-0815</code>: Bereich, Jahr, laufende Nummer. Zerlege die Eingabe mit <code>split</code>. Der Bereich soll immer großgeschrieben sein, die Nummer ohne führende Nullen.</p><pre class=\"out\">Bereich: VA\nJahr: 2024\nNummer: 815</pre>",
    "starter": "nummer = input(\"Artikelnummer: \")\n# Zerlege die Nummer\n",
    "inputs": "VA-2024-0815",
    "tests": [
     {
      "in": [
       "VA-2024-0815"
      ],
      "out": "Bereich: VA\nJahr: 2024\nNummer: 815"
     },
     {
      "in": [
       "  pr-2026-0042 "
      ],
      "out": "Bereich: PR\nJahr: 2026\nNummer: 42"
     }
    ],
    "need": [
     {
      "re": "\\.split\\(",
      "msg": "Zerlege die Nummer mit split()."
     }
    ],
    "hints": [
     "Bereinige die Eingabe zuerst: input(...).strip().upper()",
     "teile = nummer.split(\"-\") liefert eine Liste mit 3 Einträgen: teile[0], teile[1], teile[2].",
     "Führende Nullen verschwinden, wenn du den Text in eine Zahl umwandelst: int(teile[2])"
    ],
    "solution": "nummer = input(\"Artikelnummer: \").strip().upper()\nteile = nummer.split(\"-\")\nprint(f\"Bereich: {teile[0]}\")\nprint(f\"Jahr: {teile[1]}\")\nprint(f\"Nummer: {int(teile[2])}\")",
    "explain": [
     "Eingabe lesen, Leerzeichen am Rand entfernen und alles großschreiben.",
     "Aus \"VA-2024-0815\" wird die Liste [\"VA\", \"2024\", \"0815\"].",
     "Der erste Teil.",
     "Der zweite Teil.",
     "int(\"0815\") ist 815. Die führende Null fällt weg."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zu Texten stimmen?",
    "opts": [
     [
      "\"7,5\".replace(\",\", \".\") ergibt \"7.5\".",
      true,
      "Das Komma wird durch einen Punkt ersetzt."
     ],
     [
      "\"VA-2024\".split(\"-\") ergibt [\"VA\", \"2024\"].",
      true,
      "split trennt am Bindestrich und liefert eine Liste."
     ],
     [
      "\"Nacht\"[:3] ergibt \"Nac\".",
      true,
      "[:3] nimmt die Zeichen mit Index 0, 1 und 2."
     ],
     [
      "\" Hallo Welt \".strip() entfernt auch das Leerzeichen in der Mitte.",
      false,
      "strip entfernt nur Leerzeichen am Anfang und Ende."
     ],
     [
      "s.upper() ändert den Text, der in s gespeichert ist, dauerhaft.",
      false,
      "Texte sind unveränderlich. upper liefert einen neuen Text, s bleibt gleich, außer du schreibst s = s.upper()."
     ]
    ]
   }
  ]
 },
 {
  "id": "s1-l10",
  "titel": "Dictionaries: Nachschlagen wie SVERWEIS",
  "min": 30,
  "schritte": [
   {
    "t": "text",
    "h": "Schlüssel und Wert",
    "html": "<p>Ein <b>Dictionary</b> speichert Paare aus Schlüssel und Wert. Es funktioniert wie eine kleine Nachschlagetabelle, ähnlich wie SVERWEIS in Excel:</p>\n<pre><code>lager = {\"Schrauben\": 500, \"Muttern\": 320}\nprint(lager[\"Schrauben\"])   # 500\nlager[\"Dübel\"] = 150        # neuer Eintrag\nlager[\"Muttern\"] -= 20      # Wert ändern</code></pre>\n<table class=\"cmp\"><tr><th>Ausdruck</th><th>Bedeutung</th></tr>\n<tr><td><code>\"Dübel\" in lager</code></td><td>Gibt es den Schlüssel?</td></tr>\n<tr><td><code>lager.get(\"Nägel\", 0)</code></td><td>Wert oder 0, falls nicht vorhanden</td></tr>\n<tr><td><code>for teil in lager:</code></td><td>geht alle Schlüssel durch</td></tr>\n<tr><td><code>lager.values()</code></td><td>alle Werte, z. B. für <code>sum()</code></td></tr></table>\n<p>Fragst du mit <code>lager[\"Nägel\"]</code> nach einem Schlüssel, den es nicht gibt, kommt ein <code>KeyError</code>. In VBA entspricht das dem <code>Scripting.Dictionary</code>.</p>"
   },
   {
    "t": "code",
    "h": "Lohn nachschlagen",
    "task": "<p>Lies Schicht und Stunden ein. Schlag den Stundenlohn im Dictionary nach und gib den Verdienst mit 2 Nachkommastellen aus. Gibt es die Schicht nicht, gib „Unbekannte Schicht“ aus.</p><p>Bei Spät und 8 Stunden:</p><pre class=\"out\">Verdienst: 142.40 €</pre>",
    "starter": "loehne = {\"Früh\": 16.5, \"Spät\": 17.8, \"Nacht\": 20.6}\nschicht = input(\"Schicht: \").strip()\nstunden = float(input(\"Stunden: \"))\n# Lohn nachschlagen und ausgeben\n",
    "inputs": "Spät\n8",
    "tests": [
     {
      "in": [
       "Spät",
       "8"
      ],
      "out": "Verdienst: 142.40 €"
     },
     {
      "in": [
       "Nacht",
       "7.5"
      ],
      "out": "Verdienst: 154.50 €"
     },
     {
      "in": [
       "Früh",
       "6"
      ],
      "out": "Verdienst: 99.00 €"
     },
     {
      "in": [
       "Mittag",
       "8"
      ],
      "out": "Unbekannte Schicht"
     }
    ],
    "need": [
     {
      "re": "loehne\\[",
      "msg": "Schlag den Lohn mit loehne[schicht] nach."
     }
    ],
    "hints": [
     "Prüfe zuerst, ob es die Schicht gibt: if schicht in loehne:",
     "Den Lohn holst du mit loehne[schicht].",
     "print(f\"Verdienst: {stunden * loehne[schicht]:.2f} €\") und im else-Zweig die Meldung."
    ],
    "solution": "loehne = {\"Früh\": 16.5, \"Spät\": 17.8, \"Nacht\": 20.6}\nschicht = input(\"Schicht: \").strip()\nstunden = float(input(\"Stunden: \"))\nif schicht in loehne:\n    print(f\"Verdienst: {stunden * loehne[schicht]:.2f} €\")\nelse:\n    print(\"Unbekannte Schicht\")",
    "explain": [
     "Das Dictionary: Schichtname als Schlüssel, Stundenlohn als Wert.",
     "Schicht einlesen, Leerzeichen am Rand entfernen.",
     "Stunden als Kommazahl.",
     "in prüft, ob der Schlüssel vorhanden ist. So gibt es keinen KeyError.",
     "loehne[schicht] liefert den passenden Lohn.",
     "Alle anderen Eingaben.",
     "Meldung statt Absturz."
    ]
   },
   {
    "t": "code",
    "h": "Fehlercodes zählen",
    "task": "<p>Zähle, wie oft jeder Fehlercode in der Liste vorkommt. Nutze dafür ein Dictionary und gib die Codes sortiert aus:</p><pre class=\"out\">E03: 1\nE07: 2\nE12: 3</pre>",
    "starter": "fehler = [\"E12\", \"E07\", \"E12\", \"E03\", \"E12\", \"E07\"]\n# Zähle mit einem Dictionary\n",
    "tests": [
     {
      "in": [],
      "out": "E03: 1\nE07: 2\nE12: 3"
     }
    ],
    "need": [
     {
      "re": "\\{\\s*\\}",
      "msg": "Lege ein leeres Dictionary an: anzahl = {}"
     }
    ],
    "hints": [
     "Starte mit einem leeren Dictionary: anzahl = {}",
     "Für jeden Code: anzahl[code] = anzahl.get(code, 0) + 1",
     "Ausgabe sortiert: for code in sorted(anzahl): print(f\"{code}: {anzahl[code]}\")"
    ],
    "solution": "fehler = [\"E12\", \"E07\", \"E12\", \"E03\", \"E12\", \"E07\"]\nanzahl = {}\nfor code in fehler:\n    anzahl[code] = anzahl.get(code, 0) + 1\nfor code in sorted(anzahl):\n    print(f\"{code}: {anzahl[code]}\")",
    "explain": [
     "Die Liste mit den gemeldeten Fehlercodes.",
     "Ein leeres Dictionary für die Zählung.",
     "Jeden Code der Liste einmal anfassen.",
     "get liefert den bisherigen Zählerstand oder 0 beim ersten Mal. Dann plus 1.",
     "sorted(anzahl) liefert die Schlüssel alphabetisch sortiert.",
     "Code und Anzahl ausgeben."
    ]
   },
   {
    "t": "quiz",
    "q": "lager = {\"Schrauben\": 500, \"Muttern\": 320}. Welche Aussagen stimmen?",
    "opts": [
     [
      "lager[\"Schrauben\"] ergibt 500.",
      true,
      "Mit dem Schlüssel in eckigen Klammern holst du den Wert."
     ],
     [
      "lager[\"Dübel\"] ergibt 0, weil der Schlüssel fehlt.",
      false,
      "Ein fehlender Schlüssel führt zu einem KeyError. 0 liefert nur get mit Standardwert."
     ],
     [
      "lager.get(\"Dübel\", 0) ergibt 0.",
      true,
      "get gibt den Standardwert zurück, wenn der Schlüssel fehlt."
     ],
     [
      "lager[\"Muttern\"] = 300 überschreibt den alten Wert.",
      true,
      "Jeder Schlüssel kommt nur einmal vor, der Wert wird ersetzt."
     ],
     [
      "\"Schrauben\" in lager prüft, ob der Wert 500 vorkommt.",
      false,
      "in prüft die Schlüssel, nicht die Werte."
     ]
    ]
   }
  ]
 },
 {
  "id": "s1-l11",
  "titel": "Fehler abfangen",
  "min": 30,
  "schritte": [
   {
    "t": "text",
    "h": "try und except",
    "html": "<p>Manche Fehler kannst du nicht verhindern, zum Beispiel falsche Eingaben. Mit <code>try</code> und <code>except</code> fängst du sie ab, statt dass das Programm abstürzt:</p>\n<pre><code>try:\n    teile = int(input(\"Teile: \"))\nexcept ValueError:\n    print(\"Das war keine ganze Zahl.\")</code></pre>\n<p>Python führt den <code>try</code>-Block aus. Tritt dort ein <code>ValueError</code> auf, springt es in den <code>except</code>-Block. Ohne Fehler wird <code>except</code> übersprungen.</p>\n<table class=\"cmp\"><tr><th>VBA</th><th>Python</th></tr>\n<tr><td><code>On Error GoTo Fehler</code></td><td><code>try:</code> … <code>except ValueError:</code></td></tr></table>\n<p>Fange gezielt den Fehler ab, den du erwartest. Ein nacktes <code>except:</code> versteckt auch echte Programmierfehler.</p>"
   },
   {
    "t": "code",
    "h": "Eingabe wiederholen",
    "task": "<p>Frag so lange nach der Stückzahl, bis eine ganze Zahl eingegeben wird. Bei jeder falschen Eingabe kommt ein Hinweis.</p><p>Bei „acht“ und dann 8:</p><pre class=\"out\">Bitte eine ganze Zahl eingeben.\nTeile: 8</pre>",
    "starter": "teile = int(input(\"Teile: \"))\nprint(f\"Teile: {teile}\")\n",
    "inputs": "acht\n8",
    "tests": [
     {
      "in": [
       "acht",
       "8"
      ],
      "out": "Bitte eine ganze Zahl eingeben.\nTeile: 8"
     },
     {
      "in": [
       "12"
      ],
      "out": "Teile: 12"
     },
     {
      "in": [
       "7.5",
       "x",
       "3"
      ],
      "out": "Bitte eine ganze Zahl eingeben.\nBitte eine ganze Zahl eingeben.\nTeile: 3"
     }
    ],
    "need": [
     {
      "re": "\\btry\\s*:",
      "msg": "Fange den Fehler mit try und except ab."
     }
    ],
    "hints": [
     "Pack das Einlesen in eine Endlosschleife: while True:",
     "Darin: try: mit int(input(...)) und danach break. Klappt die Umwandlung nicht, wird break übersprungen.",
     "except ValueError: print(\"Bitte eine ganze Zahl eingeben.\") Die Ausgabe von teile kommt nach der Schleife."
    ],
    "solution": "while True:\n    try:\n        teile = int(input(\"Teile: \"))\n        break\n    except ValueError:\n        print(\"Bitte eine ganze Zahl eingeben.\")\nprint(f\"Teile: {teile}\")",
    "explain": [
     "Eine Schleife, die nur durch break endet.",
     "Ab hier werden Fehler abgefangen.",
     "Ist die Eingabe keine ganze Zahl, löst int() einen ValueError aus.",
     "Wird nur erreicht, wenn int() geklappt hat. break beendet die Schleife.",
     "Hier landet Python bei einem ValueError.",
     "Hinweis, danach beginnt die Schleife von vorn.",
     "Nach der Schleife ist teile sicher eine ganze Zahl."
    ]
   },
   {
    "t": "code",
    "h": "Quote ohne Absturz",
    "task": "<p>Die Funktion <code>quote</code> stürzt ab, wenn <code>gesamt</code> 0 ist. Fang den <code>ZeroDivisionError</code> ab und gib in diesem Fall 0.0 zurück.</p><pre class=\"out\">2.5\n0.0</pre>",
    "starter": "def quote(ausschuss, gesamt):\n    return round(ausschuss / gesamt * 100, 1)\n\nprint(quote(5, 200))\nprint(quote(0, 0))\n",
    "tests": [
     {
      "in": [],
      "check": "quote(5, 200) == 2.5",
      "msg": "quote(5, 200) sollte 2.5 zurückgeben."
     },
     {
      "in": [],
      "check": "quote(0, 0) == 0.0",
      "msg": "quote(0, 0) sollte 0.0 zurückgeben."
     },
     {
      "in": [],
      "check": "quote(3, 0) == 0.0",
      "msg": "quote(3, 0) sollte 0.0 zurückgeben."
     },
     {
      "in": [],
      "check": "quote(13, 360) == 3.6",
      "msg": "quote(13, 360) sollte 3.6 zurückgeben."
     },
     {
      "in": [],
      "out": "2.5\n0.0"
     }
    ],
    "need": [
     {
      "re": "except\\s+ZeroDivisionError",
      "msg": "Fange gezielt except ZeroDivisionError: ab."
     }
    ],
    "hints": [
     "Setze die return-Zeile in einen try-Block.",
     "Danach: except ZeroDivisionError:",
     "Im except-Block: return 0.0"
    ],
    "solution": "def quote(ausschuss, gesamt):\n    try:\n        return round(ausschuss / gesamt * 100, 1)\n    except ZeroDivisionError:\n        return 0.0\nprint(quote(5, 200))\nprint(quote(0, 0))",
    "explain": [
     "Die Funktion bekommt Ausschuss und Gesamtmenge.",
     "Ab hier werden Fehler abgefangen.",
     "Die Rechnung wie vorher. Bei gesamt = 0 entsteht hier der Fehler.",
     "Gezielt nur das Teilen durch 0 abfangen.",
     "Ohne Teile gibt es auch keinen Ausschuss, also 0.0.",
     "Normaler Fall: 5 von 200 sind 2.5 %.",
     "Kein Absturz mehr, sondern 0.0."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zu try und except stimmen?",
    "opts": [
     [
      "Der except-Block läuft nur, wenn im try-Block ein Fehler auftritt.",
      true,
      "Ohne Fehler wird er übersprungen."
     ],
     [
      "int(\"7.5\") löst einen ValueError aus.",
      true,
      "int() versteht keine Kommazahlen als Text. float(\"7.5\") würde gehen."
     ],
     [
      "except ValueError: fängt auch einen ZeroDivisionError ab.",
      false,
      "Es wird nur der genannte Fehlertyp abgefangen."
     ],
     [
      "Ein except: ohne Fehlertyp ist guter Stil, weil es alles abfängt.",
      false,
      "Es versteckt auch Tippfehler und echte Bugs. Besser gezielt abfangen."
     ],
     [
      "Nach einem abgefangenen Fehler läuft das Programm hinter dem try-Block weiter.",
      true,
      "Das Programm stürzt nicht ab, sondern macht nach dem except-Block weiter."
     ]
    ]
   }
  ]
 },
 {
  "id": "s1-l12",
  "titel": "Module: math und datetime",
  "min": 30,
  "schritte": [
   {
    "t": "text",
    "h": "Fertige Werkzeuge importieren",
    "html": "<p>Python bringt viele Module mit, die sogenannte Standardbibliothek. Mit <code>import</code> holst du sie in dein Programm:</p>\n<pre><code>import math\nmath.ceil(4.1)    # 5, aufrunden\nmath.floor(4.9)   # 4, abrunden\nmath.sqrt(16)     # 4.0, Wurzel</code></pre>\n<p>Für Uhrzeiten gibt es <code>datetime</code>. <code>strptime</code> macht aus Text eine Zeit, <code>%H:%M</code> beschreibt das Format „Stunde:Minute“:</p>\n<pre><code>from datetime import datetime, timedelta\nbeginn = datetime.strptime(\"06:00\", \"%H:%M\")\nende = datetime.strptime(\"14:30\", \"%H:%M\")\ndauer = ende - beginn                 # ein timedelta\nprint(dauer.total_seconds() / 3600)   # 8.5</code></pre>\n<p>Mit <code>timedelta(days=1)</code> rechnest du einen Tag dazu. Das brauchst du für Nachtschichten über Mitternacht. Zusätzliche Pakete wie pandas lernst du in Stufe 2.</p>"
   },
   {
    "t": "code",
    "h": "Paletten berechnen",
    "task": "<p>Das Programm berechnet die nötigen Paletten falsch: Bei 1000 Teilen und 240 pro Palette braucht man 5 Paletten, nicht 4. Repariere es mit <code>math.ceil</code>.</p><pre class=\"out\">Paletten: 5</pre>",
    "starter": "teile = int(input(\"Teile: \"))\npro_palette = int(input(\"Pro Palette: \"))\npaletten = teile // pro_palette\nprint(f\"Paletten: {paletten}\")\n",
    "inputs": "1000\n240",
    "tests": [
     {
      "in": [
       "1000",
       "240"
      ],
      "out": "Paletten: 5"
     },
     {
      "in": [
       "480",
       "240"
      ],
      "out": "Paletten: 2"
     },
     {
      "in": [
       "1",
       "240"
      ],
      "out": "Paletten: 1"
     }
    ],
    "need": [
     {
      "re": "math\\.ceil\\(",
      "msg": "Nutze math.ceil() zum Aufrunden."
     }
    ],
    "hints": [
     "// rundet immer ab. Die angefangene Palette fehlt dann.",
     "Schreib ganz oben: import math",
     "paletten = math.ceil(teile / pro_palette)"
    ],
    "solution": "import math\nteile = int(input(\"Teile: \"))\npro_palette = int(input(\"Pro Palette: \"))\npaletten = math.ceil(teile / pro_palette)\nprint(f\"Paletten: {paletten}\")",
    "explain": [
     "Holt das Modul math in das Programm.",
     "Anzahl der Teile.",
     "Wie viele Teile auf eine Palette passen.",
     "1000 / 240 = 4.17, ceil rundet auf 5 auf. Bei genau 480 / 240 = 2.0 bleibt es 2.",
     "Ausgabe."
    ]
   },
   {
    "t": "code",
    "h": "Schichtdauer",
    "task": "<p>Lies Beginn und Ende als Uhrzeit ein und gib die Dauer in Stunden aus. Endet die Schicht nach Mitternacht, liegt das Ende am nächsten Tag.</p><p>Bei 22:00 bis 06:00:</p><pre class=\"out\">Dauer: 8.0 h</pre>",
    "starter": "from datetime import datetime, timedelta\nbeginn = datetime.strptime(input(\"Beginn: \"), \"%H:%M\")\nende = datetime.strptime(input(\"Ende: \"), \"%H:%M\")\ndauer = (ende - beginn).total_seconds() / 3600\nprint(f\"Dauer: {dauer} h\")\n",
    "inputs": "22:00\n06:00",
    "tests": [
     {
      "in": [
       "06:00",
       "14:30"
      ],
      "out": "Dauer: 8.5 h"
     },
     {
      "in": [
       "22:00",
       "06:00"
      ],
      "out": "Dauer: 8.0 h"
     },
     {
      "in": [
       "13:45",
       "22:15"
      ],
      "out": "Dauer: 8.5 h"
     },
     {
      "in": [
       "05:50",
       "14:05"
      ],
      "out": "Dauer: 8.25 h"
     }
    ],
    "need": [
     {
      "re": "timedelta\\(",
      "msg": "Rechne mit timedelta(days=1) einen Tag dazu."
     }
    ],
    "hints": [
     "Klick auf Ausführen mit 22:00 und 06:00. Die Dauer ist negativ, weil 06:00 vor 22:00 liegt.",
     "Prüfe vor der Rechnung: if ende < beginn:",
     "Dann einen Tag dazurechnen: ende = ende + timedelta(days=1)"
    ],
    "solution": "from datetime import datetime, timedelta\nbeginn = datetime.strptime(input(\"Beginn: \"), \"%H:%M\")\nende = datetime.strptime(input(\"Ende: \"), \"%H:%M\")\nif ende < beginn:\n    ende = ende + timedelta(days=1)\ndauer = (ende - beginn).total_seconds() / 3600\nprint(f\"Dauer: {dauer} h\")",
    "explain": [
     "Holt datetime und timedelta aus dem Modul datetime.",
     "Aus dem Text \"06:00\" wird eine Uhrzeit.",
     "Genauso für das Ende.",
     "Liegt das Ende vor dem Beginn, geht die Schicht über Mitternacht.",
     "Dann liegt das Ende einen Tag später.",
     "Die Differenz ist ein timedelta. total_seconds() / 3600 macht daraus Stunden.",
     "Ausgabe."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zu Modulen stimmen?",
    "opts": [
     [
      "math.ceil(4.1) ergibt 5.",
      true,
      "ceil rundet immer auf."
     ],
     [
      "math.floor(4.9) ergibt 5.",
      false,
      "floor rundet immer ab, also 4."
     ],
     [
      "Nach import math schreibst du math.sqrt(16) für die Wurzel.",
      true,
      "Der Modulname kommt vor die Funktion."
     ],
     [
      "datetime.strptime(\"06:00\", \"%H:%M\") macht aus Text eine Uhrzeit.",
      true,
      "%H steht für die Stunde, %M für die Minute."
     ],
     [
      "Für math und datetime musst du erst ein Paket mit pip installieren.",
      false,
      "Beide gehören zur Standardbibliothek und sind immer dabei."
     ]
    ]
   }
  ]
 },
 {
  "id": "s1-l13",
  "titel": "Dateien lesen und schreiben",
  "min": 35,
  "schritte": [
   {
    "t": "text",
    "h": "Dateien öffnen mit with",
    "html": "<p>Mit <code>open</code> liest und schreibst du Dateien. <code>with</code> sorgt dafür, dass die Datei am Ende sicher geschlossen wird:</p>\n<pre><code>with open(\"notiz.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Erste Zeile\\n\")\n    f.write(\"Zweite Zeile\\n\")</code></pre>\n<table class=\"cmp\"><tr><th>Modus</th><th>Bedeutung</th></tr>\n<tr><td><code>\"r\"</code> (Standard)</td><td>lesen</td></tr>\n<tr><td><code>\"w\"</code></td><td>schreiben, alter Inhalt wird überschrieben</td></tr>\n<tr><td><code>\"a\"</code></td><td>am Ende anhängen</td></tr></table>\n<p><code>write</code> macht keinen Zeilenumbruch von allein, dafür steht <code>\\n</code> am Ende. <code>encoding=\"utf-8\"</code> sorgt dafür, dass Umlaute richtig gespeichert werden.</p>\n<p>In dieser App liegen Dateien in einem Übungsordner, der bei jedem Ausführen leer beginnt. Auf dem PC liegen sie neben deinem Skript.</p>"
   },
   {
    "t": "text",
    "h": "Zeilen lesen und CSV zerlegen",
    "html": "<p>Eine Datei lässt sich Zeile für Zeile durchgehen. <code>next(f)</code> überspringt eine Zeile, zum Beispiel die Überschrift:</p>\n<pre><code>with open(\"schichten.csv\", encoding=\"utf-8\") as f:\n    next(f)\n    for zeile in f:\n        teile = zeile.strip().split(\";\")</code></pre>\n<p>CSV-Dateien aus deutschem Excel trennen die Spalten meist mit Semikolon und schreiben Kommazahlen mit Komma. Beides kannst du schon: <code>split(\";\")</code> und <code>replace(\",\", \".\")</code>. Für größere Dateien gibt es das Modul <code>csv</code> und in Stufe 2 pandas.</p>"
   },
   {
    "t": "code",
    "h": "Stunden aus CSV summieren",
    "task": "<p>Die ersten Zeilen legen die Datei <code>schichten.csv</code> an. Lies sie ein, überspringe die Überschrift und summiere die Stunden in der dritten Spalte.</p><pre class=\"out\">Gesamt: 33.5 h\nTage: 4</pre>",
    "starter": "# Diese Zeilen legen die Beispieldatei an, wie ein Export aus Excel\nwith open(\"schichten.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Datum;Schicht;Stunden\\n\")\n    f.write(\"01.12.;Früh;8\\n\")\n    f.write(\"02.12.;Früh;7,5\\n\")\n    f.write(\"03.12.;Spät;9,5\\n\")\n    f.write(\"04.12.;Nacht;8,5\\n\")\n# Lies die Datei hier ein und rechne\n",
    "tests": [
     {
      "in": [],
      "out": "Gesamt: 33.5 h\nTage: 4"
     }
    ],
    "need": [
     {
      "re": "open\\(\\s*[\\\"']schichten\\.csv[\\\"']\\s*(,\\s*encoding|\\))",
      "msg": "Öffne schichten.csv zum Lesen, mit open(\"schichten.csv\", encoding=\"utf-8\")."
     }
    ],
    "hints": [
     "Öffne die Datei mit with open(\"schichten.csv\", encoding=\"utf-8\") as f: und überspringe die Überschrift mit next(f).",
     "Für jede Zeile: teile = zeile.strip().split(\";\"). Die Stunden stehen in teile[2].",
     "Umwandeln mit Komma: float(teile[2].replace(\",\", \".\")). Summe und Zähler vorher auf 0 setzen."
    ],
    "solution": "# Diese Zeilen legen die Beispieldatei an, wie ein Export aus Excel\nwith open(\"schichten.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Datum;Schicht;Stunden\\n\")\n    f.write(\"01.12.;Früh;8\\n\")\n    f.write(\"02.12.;Früh;7,5\\n\")\n    f.write(\"03.12.;Spät;9,5\\n\")\n    f.write(\"04.12.;Nacht;8,5\\n\")\nsumme = 0\ntage = 0\nwith open(\"schichten.csv\", encoding=\"utf-8\") as f:\n    next(f)\n    for zeile in f:\n        teile = zeile.strip().split(\";\")\n        summe += float(teile[2].replace(\",\", \".\"))\n        tage += 1\nprint(f\"Gesamt: {summe} h\")\nprint(f\"Tage: {tage}\")",
    "explain": [
     "Ein Kommentar, er wird nicht ausgeführt.",
     "Öffnet die Datei zum Schreiben. Gibt es sie noch nicht, wird sie angelegt.",
     "Die Überschrift. \\n beendet die Zeile.",
     "Erste Datenzeile.",
     "Zweite, mit deutschem Komma.",
     "Dritte.",
     "Vierte. Danach schließt with die Datei.",
     "Summe der Stunden.",
     "Zähler für die Tage.",
     "Öffnet die Datei zum Lesen.",
     "Überspringt die Überschrift.",
     "zeile ist nacheinander jede weitere Zeile, mit Zeilenumbruch am Ende.",
     "strip() entfernt den Zeilenumbruch, split(\";\") trennt die Spalten.",
     "Die dritte Spalte (Index 2), Komma zu Punkt, dann als Zahl addieren.",
     "Tag zählen.",
     "8 + 7.5 + 9.5 + 8.5 = 33.5.",
     "4 Datenzeilen."
    ]
   },
   {
    "t": "code",
    "h": "Bericht speichern",
    "task": "<p>Schreib die Stunden aus dem Dictionary in die Datei <code>bericht.txt</code>, eine Zeile pro Tag und am Ende die Summe. Die Datei soll so aussehen:</p><pre class=\"out\">Mo: 8 h\nDi: 9.5 h\nMi: 7 h\nSumme: 24.5 h</pre><p>Auf dem Bildschirm erscheint nur „Bericht gespeichert“.</p>",
    "starter": "tage = {\"Mo\": 8, \"Di\": 9.5, \"Mi\": 7}\n# Schreib hier die Datei bericht.txt\n\nprint(\"Bericht gespeichert\")\n",
    "tests": [
     {
      "in": [],
      "check": "open(\"bericht.txt\", encoding=\"utf-8\").read().splitlines() == [\"Mo: 8 h\", \"Di: 9.5 h\", \"Mi: 7 h\", \"Summe: 24.5 h\"]",
      "msg": "bericht.txt sollte genau die 4 Zeilen aus der Aufgabe enthalten."
     },
     {
      "in": [],
      "out": "Bericht gespeichert"
     }
    ],
    "need": [
     {
      "re": "[\\\"']w[\\\"']",
      "msg": "Öffne die Datei im Schreibmodus \"w\"."
     }
    ],
    "hints": [
     "Öffne die Datei zum Schreiben: with open(\"bericht.txt\", \"w\", encoding=\"utf-8\") as f:",
     "Im with-Block: for tag in tage: f.write(f\"{tag}: {tage[tag]} h\\n\")",
     "Die Summe aller Werte: sum(tage.values())"
    ],
    "solution": "tage = {\"Mo\": 8, \"Di\": 9.5, \"Mi\": 7}\nwith open(\"bericht.txt\", \"w\", encoding=\"utf-8\") as f:\n    for tag in tage:\n        f.write(f\"{tag}: {tage[tag]} h\\n\")\n    f.write(f\"Summe: {sum(tage.values())} h\\n\")\nprint(\"Bericht gespeichert\")",
    "explain": [
     "Die Stunden pro Tag.",
     "Öffnet bericht.txt zum Schreiben.",
     "Geht alle Schlüssel durch: Mo, Di, Mi.",
     "Eine Zeile pro Tag. \\n beendet die Zeile.",
     "Noch im with-Block, aber nach der Schleife: die Summe aller Werte.",
     "Nicht mehr eingerückt, die Datei ist hier schon geschlossen."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zu Dateien stimmen?",
    "opts": [
     [
      "Mit dem Modus \"w\" wird eine bestehende Datei überschrieben.",
      true,
      "Der alte Inhalt ist danach weg. Zum Anhängen nimmst du \"a\"."
     ],
     [
      "Mit dem Modus \"a\" werden neue Zeilen am Ende angehängt.",
      true,
      "a steht für append."
     ],
     [
      "with open(...) schließt die Datei am Ende des Blocks automatisch.",
      true,
      "Auch wenn im Block ein Fehler auftritt."
     ],
     [
      "f.write(\"A\") beginnt danach automatisch eine neue Zeile.",
      false,
      "write schreibt genau den Text. Für eine neue Zeile brauchst du \\n."
     ],
     [
      "Eine CSV aus deutschem Excel trennt die Spalten meist mit Komma.",
      false,
      "Weil das Komma für Dezimalzahlen gebraucht wird, nimmt deutsches Excel meist das Semikolon."
     ]
    ]
   }
  ]
 },
 {
  "id": "s1-l14",
  "titel": "Projekt: Schicht-Rechner, Teil 1",
  "min": 40,
  "schritte": [
   {
    "t": "text",
    "h": "Dein erstes Projekt",
    "html": "<p>In den letzten beiden Lektionen baust du einen <b>Schicht- und Überstunden-Rechner</b>. Er nimmt Beginn und Ende deiner Schichten, zieht die Pausen ab, berechnet Überstunden und speichert alles als CSV für Excel.</p>\n<ol><li><b>Teil 1:</b> Funktionen für Dauer, Pause und Arbeitszeit</li>\n<li><b>Teil 2:</b> eine Woche auswerten und als CSV speichern</li></ol>\n<p>Profis bauen Programme genauso: kleine Funktionen, die man einzeln testen kann, und darauf das eigentliche Programm.</p>"
   },
   {
    "t": "text",
    "h": "Auf dem PC nachbauen",
    "html": "<p>Dieses Projekt ist dein erstes Stück fürs <b>Portfolio</b>. Mach die Übungen hier in der App und bau den Rechner danach auf deinem PC in echtem Python nach. So geht es:</p>\n<ol><li><b>Python installieren:</b> von <a href=\"https://www.python.org/downloads/\" target=\"_blank\" rel=\"noopener\">python.org/downloads</a>. Unter Windows bietet die Seite den „Python install manager“ an. Prüfe danach im Terminal mit <code>python --version</code>, ob es klappt.</li>\n<li><b>Editor:</b> <a href=\"https://code.visualstudio.com/\" target=\"_blank\" rel=\"noopener\">Visual Studio Code</a> (kostenlos) mit der Erweiterung „Python“ von Microsoft.</li>\n<li><b>Ordner anlegen:</b> z. B. <code>python-projekte/schicht-rechner</code>, darin die Datei <code>rechner.py</code>.</li>\n<li><b>Code schreiben:</b> Übernimm Schritt für Schritt deine Lösungen aus Teil 1 und 2. Tippen statt kopieren, so bleibt mehr hängen.</li>\n<li><b>Starten:</b> im Terminal von VS Code <code>python rechner.py</code>. Eingaben tippst du direkt ins Terminal.</li></ol>\n<p>Unterschied zur App: Auf dem PC zeigt <code>input()</code> den Text in Klammern als Frage an, und Dateien wie <code>woche.csv</code> landen im selben Ordner wie dein Skript.</p>"
   },
   {
    "t": "code",
    "h": "Funktion dauer",
    "task": "<p>Schreib die Funktion <code>dauer(beginn, ende)</code>. Sie bekommt zwei Uhrzeiten als Text und gibt die Dauer in Stunden zurück, auch über Mitternacht.</p><pre class=\"out\">8.5\n8.0</pre>",
    "starter": "from datetime import datetime, timedelta\ndef dauer(beginn, ende):\n    # Wandle beide Zeiten um und gib die Stunden zurück\n    pass\n\nprint(dauer(\"06:00\", \"14:30\"))\nprint(dauer(\"22:00\", \"06:00\"))\n",
    "tests": [
     {
      "in": [],
      "check": "dauer(\"06:00\", \"14:30\") == 8.5",
      "msg": "dauer(\"06:00\", \"14:30\") sollte 8.5 zurückgeben."
     },
     {
      "in": [],
      "check": "dauer(\"22:00\", \"06:00\") == 8",
      "msg": "dauer(\"22:00\", \"06:00\") sollte 8.0 zurückgeben. Denk an Mitternacht."
     },
     {
      "in": [],
      "check": "dauer(\"13:45\", \"22:15\") == 8.5",
      "msg": "dauer(\"13:45\", \"22:15\") sollte 8.5 zurückgeben."
     },
     {
      "in": [],
      "check": "dauer(\"07:00\", \"07:30\") == 0.5",
      "msg": "dauer(\"07:00\", \"07:30\") sollte 0.5 zurückgeben."
     },
     {
      "in": [],
      "out": "8.5\n8.0"
     }
    ],
    "hints": [
     "Das kennst du aus Lektion 12, nur jetzt in einer Funktion: b = datetime.strptime(beginn, \"%H:%M\")",
     "Über Mitternacht: if e <= b: e += timedelta(days=1)",
     "Zum Schluss: return (e - b).total_seconds() / 3600"
    ],
    "solution": "from datetime import datetime, timedelta\ndef dauer(beginn, ende):\n    b = datetime.strptime(beginn, \"%H:%M\")\n    e = datetime.strptime(ende, \"%H:%M\")\n    if e <= b:\n        e += timedelta(days=1)\n    return (e - b).total_seconds() / 3600\nprint(dauer(\"06:00\", \"14:30\"))\nprint(dauer(\"22:00\", \"06:00\"))",
    "explain": [
     "Holt datetime und timedelta.",
     "Die Funktion bekommt Beginn und Ende als Text wie \"06:00\".",
     "Beginn als Uhrzeit.",
     "Ende als Uhrzeit.",
     "Ende vor oder gleich Beginn: Die Schicht geht über Mitternacht.",
     "Dann liegt das Ende am nächsten Tag.",
     "Differenz in Stunden zurückgeben.",
     "Test: Frühschicht.",
     "Test: Nachtschicht über Mitternacht."
    ]
   },
   {
    "t": "text",
    "h": "Pausen nach dem Arbeitszeitgesetz",
    "html": "<p>Nach <a href=\"https://www.gesetze-im-internet.de/arbzg/__4.html\" target=\"_blank\" rel=\"noopener\">§ 4 Arbeitszeitgesetz</a> stehen dir bei mehr als 6 bis 9 Stunden Arbeit mindestens 30 Minuten Pause zu, bei mehr als 9 Stunden mindestens 45 Minuten.</p>\n<p>Für den Rechner nehmen wir eine <b>vereinfachte Regel</b>, wie sie viele Zeiterfassungen nutzen: Von der Anwesenheit werden über 6 Stunden 0.5 h und über 9 Stunden 0.75 h abgezogen. In deinem Betrieb können Tarifvertrag oder Betriebsvereinbarung andere Regeln vorgeben.</p>\n<table class=\"cmp\"><tr><th>Anwesenheit</th><th>Pause</th></tr>\n<tr><td>bis 6 h</td><td>0</td></tr>\n<tr><td>über 6 bis 9 h</td><td>0.5 h</td></tr>\n<tr><td>über 9 h</td><td>0.75 h</td></tr></table>"
   },
   {
    "t": "code",
    "h": "Pause und Arbeitszeit",
    "task": "<p>Die Funktion <code>dauer</code> ist schon da. Schreib <code>pause(anwesend)</code> nach der Tabelle und <code>arbeitszeit(beginn, ende)</code>, die Anwesenheit minus Pause zurückgibt.</p><pre class=\"out\">8.0</pre>",
    "starter": "from datetime import datetime, timedelta\ndef dauer(beginn, ende):\n    b = datetime.strptime(beginn, \"%H:%M\")\n    e = datetime.strptime(ende, \"%H:%M\")\n    if e <= b:\n        e += timedelta(days=1)\n    return (e - b).total_seconds() / 3600\ndef pause(anwesend):\n    pass\ndef arbeitszeit(beginn, ende):\n    pass\n\nprint(arbeitszeit(\"06:00\", \"14:30\"))\n",
    "tests": [
     {
      "in": [],
      "check": "pause(5) == 0",
      "msg": "pause(5) sollte 0 zurückgeben."
     },
     {
      "in": [],
      "check": "pause(6) == 0",
      "msg": "pause(6) sollte 0 zurückgeben, erst über 6 Stunden gibt es Pause."
     },
     {
      "in": [],
      "check": "pause(6.5) == 0.5",
      "msg": "pause(6.5) sollte 0.5 zurückgeben."
     },
     {
      "in": [],
      "check": "pause(9) == 0.5",
      "msg": "pause(9) sollte 0.5 zurückgeben, erst über 9 Stunden sind es 0.75."
     },
     {
      "in": [],
      "check": "pause(9.5) == 0.75",
      "msg": "pause(9.5) sollte 0.75 zurückgeben."
     },
     {
      "in": [],
      "check": "arbeitszeit(\"06:00\", \"14:30\") == 8",
      "msg": "arbeitszeit(\"06:00\", \"14:30\") sollte 8.5 - 0.5 = 8.0 zurückgeben."
     },
     {
      "in": [],
      "check": "arbeitszeit(\"06:00\", \"11:00\") == 5",
      "msg": "arbeitszeit(\"06:00\", \"11:00\") sollte 5.0 zurückgeben."
     },
     {
      "in": [],
      "check": "arbeitszeit(\"06:00\", \"16:00\") == 9.25",
      "msg": "arbeitszeit(\"06:00\", \"16:00\") sollte 10 - 0.75 = 9.25 zurückgeben."
     },
     {
      "in": [],
      "out": "8.0"
     }
    ],
    "hints": [
     "In pause: Prüfe zuerst die größere Grenze, if anwesend > 9: return 0.75",
     "Dann if anwesend > 6: return 0.5 und am Ende return 0",
     "In arbeitszeit: anwesend = dauer(beginn, ende) und return anwesend - pause(anwesend)"
    ],
    "solution": "from datetime import datetime, timedelta\ndef dauer(beginn, ende):\n    b = datetime.strptime(beginn, \"%H:%M\")\n    e = datetime.strptime(ende, \"%H:%M\")\n    if e <= b:\n        e += timedelta(days=1)\n    return (e - b).total_seconds() / 3600\ndef pause(anwesend):\n    if anwesend > 9:\n        return 0.75\n    if anwesend > 6:\n        return 0.5\n    return 0\ndef arbeitszeit(beginn, ende):\n    anwesend = dauer(beginn, ende)\n    return anwesend - pause(anwesend)\nprint(arbeitszeit(\"06:00\", \"14:30\"))",
    "explain": [
     "Holt datetime und timedelta.",
     "Die Funktion bekommt Beginn und Ende als Text wie \"06:00\".",
     "Beginn als Uhrzeit.",
     "Ende als Uhrzeit.",
     "Ende vor oder gleich Beginn: Die Schicht geht über Mitternacht.",
     "Dann liegt das Ende am nächsten Tag.",
     "Differenz in Stunden zurückgeben.",
     "Die Pause hängt von der Anwesenheit ab.",
     "Zuerst die größere Grenze prüfen, sonst würde schon die 6-Stunden-Regel greifen.",
     "45 Minuten sind 0.75 Stunden.",
     "Über 6 bis einschließlich 9 Stunden.",
     "30 Minuten.",
     "Bis 6 Stunden keine Pause.",
     "Die zweite Funktion nutzt die beiden anderen.",
     "Anwesenheit aus Beginn und Ende.",
     "Arbeitszeit ist Anwesenheit minus Pause.",
     "Test: 8.5 h anwesend, 0.5 h Pause, 8.0 h Arbeit."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zu deinem Rechner stimmen?",
    "opts": [
     [
      "pause(9) ergibt 0.5, weil erst über 9 Stunden 0.75 abgezogen werden.",
      true,
      "anwesend > 9 ist bei genau 9 falsch, also greift die 6-Stunden-Regel."
     ],
     [
      "Die Reihenfolge der if-Abfragen in pause ist egal.",
      false,
      "Stünde > 6 zuerst, bekäme auch eine 10-Stunden-Schicht nur 0.5 h Pause."
     ],
     [
      "arbeitszeit ruft die Funktionen dauer und pause auf.",
      true,
      "Funktionen dürfen andere Funktionen nutzen."
     ],
     [
      "dauer(\"22:00\", \"06:00\") ergibt -16, weil 06:00 kleiner ist.",
      false,
      "Die Funktion rechnet dann einen Tag dazu und liefert 8.0."
     ],
     [
      "Kleine Funktionen lassen sich einzeln testen, bevor man sie kombiniert.",
      true,
      "Genau das machen die Prüfungen in dieser Lektion."
     ]
    ]
   }
  ]
 },
 {
  "id": "s1-l15",
  "titel": "Projekt: Schicht-Rechner, Teil 2",
  "min": 45,
  "schritte": [
   {
    "t": "text",
    "h": "Mehrere Werte auf einmal zuweisen",
    "html": "<p>Wenn eine Liste genau so viele Einträge hat wie Variablen links stehen, kannst du sie in einem Schritt verteilen:</p>\n<pre><code>tag, beginn, ende = \"Mo 06:00 14:30\".split()\n# tag = \"Mo\", beginn = \"06:00\", ende = \"14:30\"</code></pre>\n<p><code>split()</code> ohne Angabe trennt an Leerzeichen. Stimmt die Anzahl nicht, kommt ein <code>ValueError</code>.</p>\n<p><code>max(0.0, az - 8)</code> liefert die Überstunden, aber nie weniger als 0.</p>"
   },
   {
    "t": "code",
    "h": "Woche auswerten",
    "task": "<p>Lies Zeilen wie <code>Mo 06:00 14:30</code> ein, bis „fertig“ kommt. Gib für jeden Tag Arbeitszeit und Überstunden (über 8 h) aus, am Ende die Summen. Die Funktionen aus Teil 1 sind schon da.</p><p>Bei Mo 06:00 14:30, Di 06:00 16:00, Mi 22:00 06:00, fertig:</p><pre class=\"out\">Mo: 8.0 h, Überstunden 0.0 h\nDi: 9.25 h, Überstunden 1.25 h\nMi: 7.5 h, Überstunden 0.0 h\nWoche: 24.75 h\nÜberstunden: 1.25 h</pre>",
    "starter": "from datetime import datetime, timedelta\ndef dauer(beginn, ende):\n    b = datetime.strptime(beginn, \"%H:%M\")\n    e = datetime.strptime(ende, \"%H:%M\")\n    if e <= b:\n        e += timedelta(days=1)\n    return (e - b).total_seconds() / 3600\ndef pause(anwesend):\n    if anwesend > 9:\n        return 0.75\n    if anwesend > 6:\n        return 0.5\n    return 0\ndef arbeitszeit(beginn, ende):\n    anwesend = dauer(beginn, ende)\n    return anwesend - pause(anwesend)\nsumme = 0.0\nueber = 0.0\n# Lies Zeilen ein, bis \"fertig\" kommt\n\nprint(f\"Woche: {summe} h\")\nprint(f\"Überstunden: {ueber} h\")\n",
    "inputs": "Mo 06:00 14:30\nDi 06:00 16:00\nMi 22:00 06:00\nfertig",
    "tests": [
     {
      "in": [
       "Mo 06:00 14:30",
       "Di 06:00 16:00",
       "Mi 22:00 06:00",
       "fertig"
      ],
      "out": "Mo: 8.0 h, Überstunden 0.0 h\nDi: 9.25 h, Überstunden 1.25 h\nMi: 7.5 h, Überstunden 0.0 h\nWoche: 24.75 h\nÜberstunden: 1.25 h"
     },
     {
      "in": [
       "Fr 05:45 15:00",
       "fertig"
      ],
      "out": "Fr: 8.5 h, Überstunden 0.5 h\nWoche: 8.5 h\nÜberstunden: 0.5 h"
     },
     {
      "in": [
       "fertig"
      ],
      "out": "Woche: 0.0 h\nÜberstunden: 0.0 h"
     }
    ],
    "need": [
     {
      "re": "\\bwhile\\b",
      "msg": "Lies die Zeilen mit einer while-Schleife ein."
     },
     {
      "re": "arbeitszeit\\(",
      "msg": "Nutze die Funktion arbeitszeit()."
     }
    ],
    "hints": [
     "Das Muster aus Lektion 4: zeile = input(...) vor der Schleife, while zeile != \"fertig\": und am Ende des Blocks neu einlesen.",
     "Im Block: tag, beginn, ende = zeile.split() und az = arbeitszeit(beginn, ende)",
     "plus = max(0.0, az - 8), dann ausgeben: print(f\"{tag}: {az} h, Überstunden {plus} h\") und summe += az, ueber += plus"
    ],
    "solution": "from datetime import datetime, timedelta\ndef dauer(beginn, ende):\n    b = datetime.strptime(beginn, \"%H:%M\")\n    e = datetime.strptime(ende, \"%H:%M\")\n    if e <= b:\n        e += timedelta(days=1)\n    return (e - b).total_seconds() / 3600\ndef pause(anwesend):\n    if anwesend > 9:\n        return 0.75\n    if anwesend > 6:\n        return 0.5\n    return 0\ndef arbeitszeit(beginn, ende):\n    anwesend = dauer(beginn, ende)\n    return anwesend - pause(anwesend)\nsumme = 0.0\nueber = 0.0\nzeile = input(\"Tag Beginn Ende: \")\nwhile zeile != \"fertig\":\n    tag, beginn, ende = zeile.split()\n    az = arbeitszeit(beginn, ende)\n    plus = max(0.0, az - 8)\n    print(f\"{tag}: {az} h, Überstunden {plus} h\")\n    summe += az\n    ueber += plus\n    zeile = input(\"Tag Beginn Ende: \")\nprint(f\"Woche: {summe} h\")\nprint(f\"Überstunden: {ueber} h\")",
    "explain": [
     "Holt datetime und timedelta.",
     "Die Funktion bekommt Beginn und Ende als Text wie \"06:00\".",
     "Beginn als Uhrzeit.",
     "Ende als Uhrzeit.",
     "Ende vor oder gleich Beginn: Die Schicht geht über Mitternacht.",
     "Dann liegt das Ende am nächsten Tag.",
     "Differenz in Stunden zurückgeben.",
     "Die Pause hängt von der Anwesenheit ab.",
     "Zuerst die größere Grenze prüfen, sonst würde schon die 6-Stunden-Regel greifen.",
     "45 Minuten sind 0.75 Stunden.",
     "Über 6 bis einschließlich 9 Stunden.",
     "30 Minuten.",
     "Bis 6 Stunden keine Pause.",
     "Die zweite Funktion nutzt die beiden anderen.",
     "Anwesenheit aus Beginn und Ende.",
     "Arbeitszeit ist Anwesenheit minus Pause.",
     "Summe der Arbeitszeit, als Kommazahl gestartet.",
     "Summe der Überstunden.",
     "Die erste Zeile lesen.",
     "Solange nicht „fertig“ eingegeben wurde.",
     "Die Zeile in Tag, Beginn und Ende aufteilen.",
     "Die Funktion aus Teil 1 rechnet die Arbeitszeit.",
     "Überstunden über 8 h, nie negativ.",
     "Ausgabe für den Tag.",
     "Arbeitszeit aufsummieren.",
     "Überstunden aufsummieren.",
     "Nächste Zeile lesen.",
     "Nach der Schleife: Wochensumme.",
     "Und die Überstunden der Woche."
    ]
   },
   {
    "t": "code",
    "h": "Als CSV für Excel speichern",
    "task": "<p>Zum Schluss soll die Woche in Excel landen. Schreib die Funktion <code>csv_zahl(wert)</code>, die eine Zahl mit 2 Nachkommastellen und deutschem Komma liefert, z. B. <code>\"9,25\"</code>. Schreib dann <code>woche.csv</code> mit Semikolon als Trenner:</p><pre class=\"out\">Tag;Arbeitszeit;Überstunden\nMo;8,00;0,00\nDi;9,25;1,25\nMi;7,50;0,00</pre>",
    "starter": "def csv_zahl(wert):\n    pass\n\nwoche = {\"Mo\": 8.0, \"Di\": 9.25, \"Mi\": 7.5}\n# Schreib hier woche.csv\n\nprint(\"woche.csv gespeichert\")\n",
    "tests": [
     {
      "in": [],
      "check": "csv_zahl(1.5) == \"1,50\"",
      "msg": "csv_zahl(1.5) sollte den Text \"1,50\" zurückgeben."
     },
     {
      "in": [],
      "check": "csv_zahl(9.25) == \"9,25\"",
      "msg": "csv_zahl(9.25) sollte den Text \"9,25\" zurückgeben."
     },
     {
      "in": [],
      "check": "open(\"woche.csv\", encoding=\"utf-8\").read().splitlines() == [\"Tag;Arbeitszeit;Überstunden\", \"Mo;8,00;0,00\", \"Di;9,25;1,25\", \"Mi;7,50;0,00\"]",
      "msg": "woche.csv sollte genau die 4 Zeilen aus der Aufgabe enthalten."
     },
     {
      "in": [],
      "out": "woche.csv gespeichert"
     }
    ],
    "hints": [
     "csv_zahl: Erst mit f\"{wert:.2f}\" formatieren, dann .replace(\".\", \",\") anhängen und zurückgeben.",
     "Datei öffnen mit with open(\"woche.csv\", \"w\", encoding=\"utf-8\") as f: und zuerst die Überschrift schreiben.",
     "Für jeden Tag: plus = max(0.0, az - 8) und f.write(f\"{tag};{csv_zahl(az)};{csv_zahl(plus)}\\n\")"
    ],
    "solution": "def csv_zahl(wert):\n    return f\"{wert:.2f}\".replace(\".\", \",\")\nwoche = {\"Mo\": 8.0, \"Di\": 9.25, \"Mi\": 7.5}\nwith open(\"woche.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Tag;Arbeitszeit;Überstunden\\n\")\n    for tag in woche:\n        az = woche[tag]\n        plus = max(0.0, az - 8)\n        f.write(f\"{tag};{csv_zahl(az)};{csv_zahl(plus)}\\n\")\nprint(\"woche.csv gespeichert\")",
    "explain": [
     "Hilfsfunktion für das deutsche Zahlenformat.",
     "Erst 2 Nachkommastellen, dann den Punkt durch ein Komma ersetzen.",
     "Die Arbeitszeiten aus der letzten Übung.",
     "Datei zum Schreiben öffnen.",
     "Überschrift mit Semikolon als Trenner.",
     "Jeden Tag durchgehen.",
     "Arbeitszeit des Tages.",
     "Überstunden, nie negativ.",
     "Eine CSV-Zeile mit deutschen Zahlen.",
     "Fertig. Auf dem PC könntest du die Datei jetzt mit Excel öffnen."
    ]
   },
   {
    "t": "text",
    "h": "Ins Portfolio-Repo",
    "html": "<p>Leg auf GitHub ein eigenes Repository an, z. B. <code>python-projekte</code>. Darin bekommt jedes Projekt einen Ordner. Ohne Git-Kenntnisse geht das im Browser: <b>Add file → Upload files</b>.</p>\n<p>Jedes Projekt braucht eine <code>README.md</code>. Arbeitgeber lesen sie zuerst. Diese Gliederung reicht:</p>\n<pre><code># Schicht- und Überstunden-Rechner\nBerechnet aus Beginn und Ende die Arbeitszeit mit Pausen,\ndie Überstunden und speichert die Woche als CSV für Excel.\n\n## Starten\npython rechner.py\n\n## Was ich gelernt habe\nFunktionen, Schleifen, datetime, Dateien, Fehler abfangen</code></pre>\n<p><b>Tipp für Excel:</b> Speicherst du mit <code>encoding=\"utf-8-sig\"</code>, zeigt Excel Umlaute wie in „Überstunden“ beim Doppelklick richtig an.</p>\n<p>Keine echten persönlichen Daten ins öffentliche Repo, also keine echten Arbeitszeiten oder Namen. Nimm Beispielwerte.</p>"
   },
   {
    "t": "text",
    "h": "Geschafft: Stufe 1",
    "html": "<p>Du hast einen echten Rechner gebaut, der Uhrzeiten verarbeitet, Pausen abzieht, Überstunden berechnet und eine CSV für Excel schreibt. Dafür hast du alle Grundlagen genutzt: Variablen, if, Schleifen, Listen, Dictionaries, Funktionen, Fehlerbehandlung, Module und Dateien.</p>\n<p><b>Ideen zum Weiterbauen in der Spielwiese:</b></p>\n<ul><li>Nachtzuschlag: Stunden zwischen 22 und 6 Uhr extra ausweisen</li>\n<li>Falsche Uhrzeiten mit try abfangen</li>\n<li>Eine Monatsübersicht mit Durchschnitt pro Tag</li></ul>\n<p>In Stufe 2 arbeitest du mit echten Tabellen: pandas, Excel-Dateien und Diagramme.</p>"
   },
   {
    "t": "quiz",
    "q": "Rückblick: Welche Aussagen stimmen?",
    "opts": [
     [
      "Eine Liste wächst mit append, ein Dictionary mit einer Zuweisung an einen neuen Schlüssel.",
      true,
      "liste.append(x) und d[\"neu\"] = x."
     ],
     [
      "input() liefert eine Zahl, wenn man eine Zahl eintippt.",
      false,
      "input() liefert immer einen Text. Umwandeln musst du mit int() oder float()."
     ],
     [
      "return beendet eine Funktion und gibt einen Wert zurück.",
      true,
      "Code nach return läuft in diesem Aufruf nicht mehr."
     ],
     [
      "try und except verhindern, dass eine falsche Eingabe das Programm abstürzen lässt.",
      true,
      "Der Fehler wird abgefangen, das Programm läuft weiter."
     ],
     [
      "for i in range(1, 5) läuft fünfmal.",
      false,
      "Die Endzahl gehört nicht dazu: 1, 2, 3, 4, also viermal."
     ]
    ]
   }
  ]
 }
]);

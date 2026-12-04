// Neuralworks – Stufe 2: Daten mit Python (pandas, SQL, Diagramme)
// Erzeugt mit gen_s2.py, Ausgaben aus den Musterlösungen berechnet.
window.NW = window.NW || {};
NW.LEKTIONEN = NW.LEKTIONEN || {};
NW.LEKTIONEN.s2 = [
 {
  "id": "s2-l1",
  "titel": "Tabellen mit pandas",
  "min": 35,
  "schritte": [
   {
    "t": "text",
    "h": "Warum pandas?",
    "html": "<p><b>pandas</b> ist das Excel von Python. Fast jede Datenauswertung und fast jedes KI-Projekt beginnt damit, Tabellen einzulesen, zu bereinigen und zusammenzufassen. Der Vorteil gegenüber Excel: Ein Skript läuft morgen mit neuen Daten genauso, ohne dass du klicken musst, und es schafft auch Millionen Zeilen.</p>\n<table class=\"cmp\"><tr><th>Excel</th><th>pandas</th></tr>\n<tr><td>Tabellenblatt</td><td><b>DataFrame</b></td></tr>\n<tr><td>Spalte</td><td><b>Series</b>, z. B. <code>df[\"Stück\"]</code></td></tr>\n<tr><td><code>=SUMME(B:B)</code></td><td><code>df[\"Stück\"].sum()</code></td></tr></table>\n<pre><code>import pandas as pd\ndf = pd.DataFrame({\"Maschine\": [\"M1\", \"M2\"], \"Stück\": [412, 305]})\nprint(df)</code></pre>\n<p>Beim ersten <code>import pandas</code> lädt die App das Paket einmalig nach (ca. 9 MB, am besten im WLAN).</p>"
   },
   {
    "t": "code",
    "h": "Erster DataFrame",
    "task": "<p>Lege den DataFrame <code>df</code> mit den Spalten <code>Maschine</code> (M1, M2, M3) und <code>Stück</code> (412, 305, 571) an. Gib ihn aus und darunter die Gesamtstückzahl:</p><pre class=\"out\">  Maschine  Stück\n0       M1    412\n1       M2    305\n2       M3    571\nGesamt: 1288</pre>",
    "starter": "import pandas as pd\n# Lege hier df an\n",
    "tests": [
     {
      "in": [],
      "out": "  Maschine  Stück\n0       M1    412\n1       M2    305\n2       M3    571\nGesamt: 1288"
     },
     {
      "in": [],
      "check": "list(df[\"Stück\"]) == [412, 305, 571]",
      "msg": "df braucht die Spalte Stück mit 412, 305 und 571."
     }
    ],
    "need": [
     {
      "re": "pd\\.DataFrame\\(",
      "msg": "Lege den DataFrame mit pd.DataFrame(...) an."
     }
    ],
    "hints": [
     "Ein DataFrame entsteht aus einem Dictionary: Schlüssel sind die Spaltennamen, Werte sind Listen.",
     "df = pd.DataFrame({\"Maschine\": [\"M1\", \"M2\", \"M3\"], \"Stück\": [412, 305, 571]})",
     "Danach print(df) und print(f\"Gesamt: {df['Stück'].sum()}\")"
    ],
    "solution": "import pandas as pd\ndf = pd.DataFrame({\"Maschine\": [\"M1\", \"M2\", \"M3\"], \"Stück\": [412, 305, 571]})\nprint(df)\nprint(f\"Gesamt: {df['Stück'].sum()}\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Jeder Schlüssel wird eine Spalte, jede Liste liefert die Werte. Alle Listen müssen gleich lang sein.",
     "pandas gibt die Tabelle mit Zeilennummern (Index) ab 0 aus.",
     "df['Stück'] ist eine Spalte (Series), .sum() addiert sie. Im f-String innen einfache Anführungszeichen, weil außen doppelte stehen."
    ]
   },
   {
    "t": "text",
    "h": "Einen Überblick verschaffen",
    "html": "<table class=\"cmp\"><tr><th>Befehl</th><th>liefert</th></tr>\n<tr><td><code>df.head(3)</code></td><td>die ersten 3 Zeilen</td></tr>\n<tr><td><code>df.shape</code></td><td>(Zeilen, Spalten)</td></tr>\n<tr><td><code>len(df)</code></td><td>Anzahl Zeilen</td></tr>\n<tr><td><code>df.columns</code></td><td>Spaltennamen</td></tr>\n<tr><td><code>df.dtypes</code></td><td>Datentyp je Spalte</td></tr>\n<tr><td><code>df[\"Stück\"].mean()</code></td><td>Durchschnitt, ebenso <code>min()</code>, <code>max()</code>, <code>sum()</code></td></tr></table>\n<p>Wichtig: Bei <code>head()</code> und <code>sum()</code> stehen Klammern, weil es Methoden sind. <code>shape</code> und <code>columns</code> sind Eigenschaften, da stehen keine.</p>"
   },
   {
    "t": "code",
    "h": "Kennzahlen einer Woche",
    "task": "<p>Werte die Stückzahlen der Woche aus. Gib Anzahl der Tage, Summe, Durchschnitt mit 1 Nachkommastelle und den besten Tag aus:</p><pre class=\"out\">Tage: 5\nSumme: 6095\nSchnitt: 1219.0\nBester Tag: 1302</pre>",
    "starter": "import pandas as pd\nwoche = pd.DataFrame({\"Tag\": [\"Mo\", \"Di\", \"Mi\", \"Do\", \"Fr\"], \"Stück\": [1210, 1185, 1302, 1150, 1248]})\n# Kennzahlen ausgeben\n",
    "tests": [
     {
      "in": [],
      "out": "Tage: 5\nSumme: 6095\nSchnitt: 1219.0\nBester Tag: 1302"
     }
    ],
    "need": [
     {
      "re": "\\.mean\\(\\)",
      "msg": "Nutze .mean() für den Durchschnitt."
     },
     {
      "re": "\\.max\\(\\)",
      "msg": "Nutze .max() für den besten Tag."
     }
    ],
    "hints": [
     "Die Anzahl liefert len(woche), die Summe woche[\"Stück\"].sum().",
     "Durchschnitt: woche[\"Stück\"].mean(), formatiert mit :.1f",
     "Bester Tag: woche[\"Stück\"].max()"
    ],
    "solution": "import pandas as pd\nwoche = pd.DataFrame({\"Tag\": [\"Mo\", \"Di\", \"Mi\", \"Do\", \"Fr\"], \"Stück\": [1210, 1185, 1302, 1150, 1248]})\nprint(f\"Tage: {len(woche)}\")\nprint(f\"Summe: {woche['Stück'].sum()}\")\nprint(f\"Schnitt: {woche['Stück'].mean():.1f}\")\nprint(f\"Bester Tag: {woche['Stück'].max()}\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Der DataFrame mit zwei Spalten.",
     "len() zählt die Zeilen.",
     "Summe der Spalte Stück.",
     "mean() ist der Durchschnitt, :.1f zeigt eine Nachkommastelle.",
     "max() liefert den größten Wert."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zu pandas stimmen?",
    "opts": [
     [
      "Ein DataFrame ist eine Tabelle, eine einzelne Spalte daraus ist eine Series.",
      true,
      "df[\"Stück\"] liefert eine Series."
     ],
     [
      "df.shape liefert die Anzahl der Zeilen und Spalten.",
      true,
      "Zum Beispiel (24, 7)."
     ],
     [
      "df[\"Stück\"].sum() addiert alle Werte der Spalte Stück.",
      true,
      "Wie =SUMME() in Excel."
     ],
     [
      "Hinter df.shape müssen immer Klammern stehen: df.shape().",
      false,
      "shape ist eine Eigenschaft, keine Methode. df.shape() führt zu einem Fehler."
     ],
     [
      "pandas ist schon in Python eingebaut, wie math und datetime.",
      false,
      "pandas ist ein Zusatzpaket. Auf dem PC installierst du es mit pip install pandas."
     ]
    ]
   }
  ]
 },
 {
  "id": "s2-l2",
  "titel": "CSV-Dateien einlesen",
  "min": 30,
  "schritte": [
   {
    "t": "text",
    "h": "Daten aus Excel holen",
    "html": "<p>Im Übungsordner der App liegen ab jetzt drei erfundene Dateien: <code>produktion.csv</code> (24 Schichten an 3 Maschinen), <code>maschinen.csv</code> und <code>rohdaten.csv</code>. So beginnt <code>produktion.csv</code>:</p><pre class=\"out\">Datum;Schicht;Maschine;Artikel;Stück;Ausschuss;Laufzeit\n01.12.2026;Früh;M1;Welle;396;10;7,5\n01.12.2026;Früh;M2;Flansch;299;6;7,5\n01.12.2026;Früh;M3;Bolzen;578;4;7,5\n…</pre>\n<p>Deutsches Excel speichert CSV mit Semikolon und Dezimalkomma. Das sagst du pandas beim Einlesen:</p>\n<pre><code>df = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")</code></pre>\n<p>Ohne <code>sep=\";\"</code> landet jede Zeile in einer einzigen Spalte. Ohne <code>decimal=\",\"</code> bleibt 7,5 ein Text, mit dem man nicht rechnen kann. Dateien mit Umlauten liest du am PC notfalls mit <code>encoding=\"utf-8\"</code> oder <code>encoding=\"cp1252\"</code> (ältere Windows-Exporte).</p>"
   },
   {
    "t": "code",
    "h": "Einlesen reparieren",
    "task": "<p>Das Programm liest die Datei falsch ein. Klick auf <b>Ausführen</b> und schau dir die Spaltenzahl an. Repariere dann das Einlesen:</p><pre class=\"out\">Zeilen: 24\nSpalten: 7\nLaufzeit gesamt: 177.5 h</pre>",
    "starter": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\")\nprint(f\"Zeilen: {df.shape[0]}\")\nprint(f\"Spalten: {df.shape[1]}\")\nprint(f\"Laufzeit gesamt: {df['Laufzeit'].sum()} h\")\n",
    "tests": [
     {
      "in": [],
      "out": "Zeilen: 24\nSpalten: 7\nLaufzeit gesamt: 177.5 h"
     },
     {
      "in": [],
      "check": "df[\"Laufzeit\"].sum() == pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")[\"Laufzeit\"].sum()",
      "msg": "Die Laufzeit muss als Zahl eingelesen werden. Denk an decimal=\",\"."
     }
    ],
    "need": [
     {
      "re": "sep\\s*=\\s*[\\\"'];[\\\"']",
      "msg": "Gib das Trennzeichen mit sep=\";\" an."
     }
    ],
    "hints": [
     "Ohne Trennzeichen sieht pandas nur eine Spalte, deshalb gibt es auch die Spalte Laufzeit nicht.",
     "Ergänze sep=\";\" in read_csv.",
     "Damit 7,5 eine Zahl wird, brauchst du zusätzlich decimal=\",\"."
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nprint(f\"Zeilen: {df.shape[0]}\")\nprint(f\"Spalten: {df.shape[1]}\")\nprint(f\"Laufzeit gesamt: {df['Laufzeit'].sum()} h\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "shape[0] ist die Zeilenzahl.",
     "shape[1] ist die Spaltenzahl.",
     "Weil Laufzeit jetzt eine Kommazahl ist, kann sum() rechnen."
    ]
   },
   {
    "t": "code",
    "h": "Erster Blick auf die Daten",
    "task": "<p>Lies <code>produktion.csv</code> ein. Gib die Spaltennamen als Liste aus, dann die Gesamtstückzahl und den durchschnittlichen Ausschuss pro Schicht mit 1 Nachkommastelle:</p><pre class=\"out\">['Datum', 'Schicht', 'Maschine', 'Artikel', 'Stück', 'Ausschuss', 'Laufzeit']\nStück gesamt: 10122\nAusschuss je Schicht: 10.5</pre>",
    "starter": "import pandas as pd\n# Einlesen und auswerten\n",
    "tests": [
     {
      "in": [],
      "out": "['Datum', 'Schicht', 'Maschine', 'Artikel', 'Stück', 'Ausschuss', 'Laufzeit']\nStück gesamt: 10122\nAusschuss je Schicht: 10.5"
     }
    ],
    "need": [
     {
      "re": "read_csv\\(",
      "msg": "Lies die Datei mit pd.read_csv() ein."
     }
    ],
    "hints": [
     "Einlesen wie in der letzten Übung: pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")",
     "Die Spaltennamen als Liste: list(df.columns)",
     "Durchschnitt: df[\"Ausschuss\"].mean() mit :.1f"
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nprint(list(df.columns))\nprint(f\"Stück gesamt: {df['Stück'].sum()}\")\nprint(f\"Ausschuss je Schicht: {df['Ausschuss'].mean():.1f}\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "df.columns enthält die Spaltennamen, list() macht eine normale Liste daraus.",
     "Summe aller 24 Schichten.",
     "Mittelwert der Spalte Ausschuss."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zum Einlesen stimmen?",
    "opts": [
     [
      "CSV aus deutschem Excel braucht beim Einlesen meist sep=\";\".",
      true,
      "Deutsches Excel trennt Spalten mit Semikolon."
     ],
     [
      "Mit decimal=\",\" wird 7,5 als Zahl 7.5 eingelesen.",
      true,
      "Sonst bleibt der Wert ein Text."
     ],
     [
      "read_csv verändert die CSV-Datei auf der Festplatte.",
      false,
      "Die Datei wird nur gelesen. Alle Änderungen passieren im DataFrame im Speicher."
     ],
     [
      "df.shape[0] liefert die Anzahl der Zeilen.",
      true,
      "shape ist (Zeilen, Spalten), Index 0 sind die Zeilen."
     ],
     [
      "Fehlt sep=\";\", meldet pandas immer einen Fehler.",
      false,
      "pandas liest dann ohne Fehler, aber alles landet in einer einzigen Spalte. Darum lohnt der Blick auf shape."
     ]
    ]
   }
  ]
 },
 {
  "id": "s2-l3",
  "titel": "Spalten auswählen und filtern",
  "min": 35,
  "schritte": [
   {
    "t": "text",
    "h": "Wie WHERE in SQL",
    "html": "<p>Du kennst SQL. pandas kann dasselbe, nur mit anderer Schreibweise:</p>\n<table class=\"cmp\"><tr><th>SQL</th><th>pandas</th></tr>\n<tr><td><code>SELECT Datum, Stück</code></td><td><code>df[[\"Datum\", \"Stück\"]]</code></td></tr>\n<tr><td><code>WHERE Maschine = 'M2'</code></td><td><code>df[df[\"Maschine\"] == \"M2\"]</code></td></tr>\n<tr><td><code>WHERE a AND b</code></td><td><code>df[(a) &amp; (b)]</code></td></tr>\n<tr><td><code>WHERE a OR b</code></td><td><code>df[(a) | (b)]</code></td></tr>\n<tr><td><code>WHERE x IN ('M1','M3')</code></td><td><code>df[df[\"Maschine\"].isin([\"M1\", \"M3\"])]</code></td></tr></table>\n<p><code>df[\"Maschine\"] == \"M2\"</code> liefert für jede Zeile True oder False. Steckt man das in <code>df[...]</code>, bleiben nur die Zeilen mit True übrig.</p>\n<p>Wichtig: In pandas heißt es <code>&amp;</code> und <code>|</code> statt <code>and</code> und <code>or</code>, und jede Bedingung braucht eigene Klammern.</p>\n<p><code>print(tabelle.to_string(index=False))</code> gibt eine Tabelle ohne Zeilennummern aus.</p>"
   },
   {
    "t": "code",
    "h": "Nur Maschine M2",
    "task": "<p>Filtere alle Schichten der Maschine M2 in den DataFrame <code>m2</code>. Gib die Anzahl der Schichten und die Stückzahl aus:</p><pre class=\"out\">Schichten: 8\nStück: 2426</pre>",
    "starter": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\n# Filtere hier m2\n",
    "tests": [
     {
      "in": [],
      "out": "Schichten: 8\nStück: 2426"
     },
     {
      "in": [],
      "check": "len(m2) == 8 and set(m2[\"Maschine\"]) == {\"M2\"}",
      "msg": "m2 sollte genau die 8 Zeilen der Maschine M2 enthalten."
     }
    ],
    "need": [
     {
      "re": "==\\s*[\\\"']M2[\\\"']",
      "msg": "Filtere mit == \"M2\"."
     }
    ],
    "hints": [
     "Die Bedingung lautet df[\"Maschine\"] == \"M2\".",
     "m2 = df[df[\"Maschine\"] == \"M2\"]",
     "Ausgabe: len(m2) und m2[\"Stück\"].sum()"
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nm2 = df[df[\"Maschine\"] == \"M2\"]\nprint(f\"Schichten: {len(m2)}\")\nprint(f\"Stück: {m2['Stück'].sum()}\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Die Bedingung liefert True/False je Zeile, df[...] behält nur die True-Zeilen.",
     "len() zählt die gefilterten Zeilen.",
     "Summe nur über M2."
    ]
   },
   {
    "t": "code",
    "h": "Problemschichten finden",
    "task": "<p>Finde alle <b>Spätschichten</b> mit <b>mehr als 15</b> Ausschussteilen. Gib nur Datum, Maschine und Ausschuss aus, ohne Zeilennummern:</p><pre class=\"out\">     Datum Maschine  Ausschuss\n01.12.2026       M2         16\n02.12.2026       M2         20\n03.12.2026       M2         28\n04.12.2026       M2         21</pre>",
    "starter": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\n# Filtere mit zwei Bedingungen\n",
    "tests": [
     {
      "in": [],
      "out": "     Datum Maschine  Ausschuss\n01.12.2026       M2         16\n02.12.2026       M2         20\n03.12.2026       M2         28\n04.12.2026       M2         21"
     }
    ],
    "need": [
     {
      "re": "&",
      "msg": "Verknüpfe die beiden Bedingungen mit &."
     }
    ],
    "hints": [
     "Zwei Bedingungen: df[\"Schicht\"] == \"Spät\" und df[\"Ausschuss\"] > 15",
     "Verknüpft mit &, jede Bedingung in eigenen Klammern: df[(...) & (...)]",
     "Spalten wählen und ausgeben: print(problem[[\"Datum\", \"Maschine\", \"Ausschuss\"]].to_string(index=False))"
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nproblem = df[(df[\"Schicht\"] == \"Spät\") & (df[\"Ausschuss\"] > 15)]\nprint(problem[[\"Datum\", \"Maschine\", \"Ausschuss\"]].to_string(index=False))",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Beide Bedingungen müssen stimmen, darum &. Die Klammern sind Pflicht.",
     "Doppelte eckige Klammern: außen die Auswahl, innen die Liste der Spalten. to_string(index=False) lässt die Zeilennummern weg."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zum Filtern stimmen?",
    "opts": [
     [
      "df[df[\"Stück\"] > 400] behält nur Zeilen mit mehr als 400 Stück.",
      true,
      "Die Bedingung wählt die Zeilen aus."
     ],
     [
      "Zwei Bedingungen verknüpft man in pandas mit and.",
      false,
      "In pandas nimmt man & (und) bzw. | (oder), jeweils mit Klammern um jede Bedingung."
     ],
     [
      "df[[\"Datum\", \"Stück\"]] wählt zwei Spalten aus.",
      true,
      "Innen steht die Liste der Spalten, wie SELECT in SQL."
     ],
     [
      "Nach dem Filtern ist die CSV-Datei kleiner geworden.",
      false,
      "Nur der neue DataFrame ist kleiner. Die Datei und auch df bleiben unverändert."
     ],
     [
      "isin([\"M1\", \"M3\"]) entspricht IN ('M1', 'M3') in SQL.",
      true,
      "Es prüft, ob der Wert in der Liste vorkommt."
     ]
    ]
   }
  ]
 },
 {
  "id": "s2-l4",
  "titel": "Mit Spalten rechnen",
  "min": 30,
  "schritte": [
   {
    "t": "text",
    "h": "Formeln ohne Schleife",
    "html": "<p>In Excel schreibst du eine Formel und ziehst sie nach unten. In pandas rechnest du mit ganzen Spalten auf einmal, eine Schleife ist nicht nötig:</p>\n<pre><code>df[\"Gut\"] = df[\"Stück\"] - df[\"Ausschuss\"]\ndf[\"Quote\"] = (df[\"Ausschuss\"] / df[\"Stück\"] * 100).round(2)</code></pre>\n<p>Die neue Spalte entsteht durch die Zuweisung. <code>.round(2)</code> rundet jede Zeile auf 2 Stellen.</p>\n<p>Das ist nicht nur kürzer, sondern bei großen Tabellen auch viel schneller als eine for-Schleife.</p>"
   },
   {
    "t": "code",
    "h": "Gutteile und Quote",
    "task": "<p>Lege die Spalten <code>Gut</code> (Stück minus Ausschuss) und <code>Quote</code> (Ausschuss in Prozent vom Stück, auf 2 Stellen gerundet) an. Gib aus:</p><pre class=\"out\">Gutteile: 9869\nHöchste Quote: 8.54 %</pre>",
    "starter": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\n# Neue Spalten anlegen\n\nprint(f\"Gutteile: {df['Gut'].sum()}\")\nprint(f\"Höchste Quote: {df['Quote'].max()} %\")\n",
    "tests": [
     {
      "in": [],
      "out": "Gutteile: 9869\nHöchste Quote: 8.54 %"
     },
     {
      "in": [],
      "check": "(df[\"Gut\"] == df[\"Stück\"] - df[\"Ausschuss\"]).all()",
      "msg": "Die Spalte Gut sollte Stück minus Ausschuss sein."
     }
    ],
    "hints": [
     "Neue Spalte: df[\"Gut\"] = df[\"Stück\"] - df[\"Ausschuss\"]",
     "Quote: Ausschuss geteilt durch Stück mal 100.",
     "df[\"Quote\"] = (df[\"Ausschuss\"] / df[\"Stück\"] * 100).round(2)"
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\ndf[\"Gut\"] = df[\"Stück\"] - df[\"Ausschuss\"]\ndf[\"Quote\"] = (df[\"Ausschuss\"] / df[\"Stück\"] * 100).round(2)\nprint(f\"Gutteile: {df['Gut'].sum()}\")\nprint(f\"Höchste Quote: {df['Quote'].max()} %\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Zieht in jeder Zeile den Ausschuss vom Stück ab und speichert das Ergebnis als neue Spalte.",
     "Die Klammer berechnet die Quote für alle Zeilen, round(2) rundet jede auf 2 Stellen.",
     "Summe der neuen Spalte.",
     "Größter Wert der Quote."
    ]
   },
   {
    "t": "code",
    "h": "Stück pro Stunde",
    "task": "<p>Berechne für jede Schicht die Stück pro Stunde Laufzeit (auf 1 Stelle gerundet) in der Spalte <code>Pro_h</code>. Gib den Durchschnitt und die Anzahl der Schichten unter 45 Stück/h aus:</p><pre class=\"out\">Schnitt: 57.1 Stück/h\nUnter 45 Stück/h: 8</pre>",
    "starter": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\n# Pro_h berechnen und auswerten\n",
    "tests": [
     {
      "in": [],
      "out": "Schnitt: 57.1 Stück/h\nUnter 45 Stück/h: 8"
     },
     {
      "in": [],
      "check": "\"Pro_h\" in df.columns",
      "msg": "Lege die Spalte Pro_h an."
     }
    ],
    "hints": [
     "df[\"Pro_h\"] = (df[\"Stück\"] / df[\"Laufzeit\"]).round(1)",
     "Durchschnitt mit df[\"Pro_h\"].mean() und :.1f",
     "Schichten unter 45: len(df[df[\"Pro_h\"] < 45])"
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\ndf[\"Pro_h\"] = (df[\"Stück\"] / df[\"Laufzeit\"]).round(1)\nprint(f\"Schnitt: {df['Pro_h'].mean():.1f} Stück/h\")\nlangsam = df[df[\"Pro_h\"] < 45]\nprint(f\"Unter 45 Stück/h: {len(langsam)}\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Teilt Stück durch Laufzeit, Zeile für Zeile.",
     "Mittelwert der neuen Spalte.",
     "Filter aus der letzten Lektion.",
     "Anzahl der langsamen Schichten. Das sind alle Schichten von M2, die Fräse ist einfach langsamer."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zum Rechnen mit Spalten stimmen?",
    "opts": [
     [
      "df[\"Gut\"] = df[\"Stück\"] - df[\"Ausschuss\"] rechnet für jede Zeile.",
      true,
      "pandas rechnet Spalte gegen Spalte, Zeile für Zeile."
     ],
     [
      "Für eine neue Spalte braucht man eine for-Schleife über alle Zeilen.",
      false,
      "Die Zuweisung an df[\"Name\"] reicht. Das ist kürzer und schneller."
     ],
     [
      "(df[\"Stück\"] / df[\"Laufzeit\"]).round(1) rundet jedes Ergebnis auf 1 Stelle.",
      true,
      "round wirkt auf jede Zeile."
     ],
     [
      "Eine neue Spalte wird automatisch auch in die CSV-Datei geschrieben.",
      false,
      "Sie existiert nur im DataFrame. Speichern geht mit to_csv."
     ],
     [
      "Mit df[\"Stück\"] * 2 entsteht eine Series mit den doppelten Werten.",
      true,
      "Eine Zahl wirkt auf jede Zeile der Spalte."
     ]
    ]
   }
  ]
 },
 {
  "id": "s2-l5",
  "titel": "Sortieren und Rangfolgen",
  "min": 25,
  "schritte": [
   {
    "t": "text",
    "h": "ORDER BY in pandas",
    "html": "<pre><code>top = df.sort_values(\"Stück\", ascending=False).head(3)</code></pre>\n<p><code>sort_values</code> sortiert nach einer Spalte, <code>ascending=False</code> heißt absteigend (größte zuerst). <code>head(3)</code> nimmt die ersten 3, wie <code>LIMIT 3</code> in SQL.</p>\n<p>Eine einzelne Zeile holst du mit <code>.iloc</code> über ihre Position: <code>top.iloc[0]</code> ist die erste Zeile. Daraus liest du Werte wie aus einem Dictionary: <code>top.iloc[0][\"Maschine\"]</code>.</p>\n<p>Nach mehreren Spalten sortierst du mit einer Liste: <code>df.sort_values([\"Maschine\", \"Stück\"])</code>.</p>"
   },
   {
    "t": "code",
    "h": "Die 3 besten Schichten",
    "task": "<p>Gib die 3 Schichten mit den meisten Stück aus, mit Datum, Schicht, Maschine und Stück, ohne Zeilennummern:</p><pre class=\"out\">     Datum Schicht Maschine  Stück\n02.12.2026    Früh       M3    583\n03.12.2026    Spät       M3    580\n01.12.2026    Früh       M3    578</pre>",
    "starter": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\n# Sortieren und die besten 3 ausgeben\n",
    "tests": [
     {
      "in": [],
      "out": "     Datum Schicht Maschine  Stück\n02.12.2026    Früh       M3    583\n03.12.2026    Spät       M3    580\n01.12.2026    Früh       M3    578"
     }
    ],
    "need": [
     {
      "re": "sort_values\\(|nlargest\\(",
      "msg": "Sortiere mit sort_values()."
     }
    ],
    "hints": [
     "Absteigend sortieren: df.sort_values(\"Stück\", ascending=False)",
     "Die ersten 3: .head(3)",
     "Ausgabe: print(top[[\"Datum\", \"Schicht\", \"Maschine\", \"Stück\"]].to_string(index=False))"
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\ntop = df.sort_values(\"Stück\", ascending=False).head(3)\nprint(top[[\"Datum\", \"Schicht\", \"Maschine\", \"Stück\"]].to_string(index=False))",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Sortiert absteigend und nimmt die ersten 3 Zeilen.",
     "Vier Spalten, ohne Zeilennummern."
    ]
   },
   {
    "t": "code",
    "h": "Die schlechteste Schicht",
    "task": "<p>Berechne die Ausschussquote in Prozent (auf 2 Stellen) und finde die Schicht mit der höchsten Quote. Gib sie so aus:</p><pre class=\"out\">Schlechteste Schicht: 03.12.2026 Spät M2 (8.54 %)</pre>",
    "starter": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\ndf[\"Quote\"] = (df[\"Ausschuss\"] / df[\"Stück\"] * 100).round(2)\n# Schlechteste Schicht finden\n",
    "tests": [
     {
      "in": [],
      "out": "Schlechteste Schicht: 03.12.2026 Spät M2 (8.54 %)"
     }
    ],
    "need": [
     {
      "re": "\\.iloc\\[0\\]",
      "msg": "Hol die erste Zeile mit .iloc[0]."
     }
    ],
    "hints": [
     "Sortiere absteigend nach Quote: df.sort_values(\"Quote\", ascending=False)",
     "Die erste Zeile: schlecht = ....iloc[0]",
     "Werte lesen: schlecht[\"Datum\"], schlecht[\"Schicht\"], schlecht[\"Maschine\"], schlecht[\"Quote\"]"
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\ndf[\"Quote\"] = (df[\"Ausschuss\"] / df[\"Stück\"] * 100).round(2)\nschlecht = df.sort_values(\"Quote\", ascending=False).iloc[0]\nprint(f\"Schlechteste Schicht: {schlecht['Datum']} {schlecht['Schicht']} {schlecht['Maschine']} ({schlecht['Quote']} %)\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Quote je Schicht.",
     "Sortiert absteigend, iloc[0] nimmt die erste Zeile.",
     "Aus der Zeile liest du die Werte über die Spaltennamen."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zum Sortieren stimmen?",
    "opts": [
     [
      "sort_values(\"Stück\") sortiert ohne weitere Angabe aufsteigend.",
      true,
      "Kleinste zuerst. Absteigend geht mit ascending=False."
     ],
     [
      "head(3) liefert die 3 größten Werte, egal wie sortiert ist.",
      false,
      "head nimmt einfach die ersten 3 Zeilen. Darum vorher absteigend sortieren."
     ],
     [
      "iloc[0] liefert die erste Zeile nach Position.",
      true,
      "iloc zählt wie Listen ab 0."
     ],
     [
      "sort_values ändert df dauerhaft, auch ohne Zuweisung.",
      false,
      "Es liefert einen neuen DataFrame. Ohne Zuweisung bleibt df unverändert."
     ],
     [
      "Mit einer Liste von Spalten lässt sich nach mehreren Spalten sortieren.",
      true,
      "Zum Beispiel sort_values([\"Maschine\", \"Stück\"])."
     ]
    ]
   }
  ]
 },
 {
  "id": "s2-l6",
  "titel": "Gruppieren wie eine Pivot-Tabelle",
  "min": 35,
  "schritte": [
   {
    "t": "text",
    "h": "groupby",
    "html": "<p>Eine Pivot-Tabelle fasst zusammen, zum Beispiel Stück je Maschine. In pandas heißt das <code>groupby</code>, in SQL <code>GROUP BY</code>:</p>\n<pre><code>je_maschine = df.groupby(\"Maschine\")[\"Stück\"].sum()</code></pre>\n<p>Lies es so: Gruppiere nach Maschine, nimm die Spalte Stück und bilde die Summe. Das Ergebnis ist eine Series mit der Maschine als Index. Mit <code>.items()</code> gehst du sie wie ein Dictionary durch.</p>\n<table class=\"cmp\"><tr><th>Ziel</th><th>pandas</th></tr>\n<tr><td>mehrere Spalten summieren</td><td><code>df.groupby(\"Maschine\")[[\"Stück\", \"Ausschuss\"]].sum()</code></td></tr>\n<tr><td>nach zwei Merkmalen</td><td><code>df.groupby([\"Maschine\", \"Schicht\"])</code></td></tr>\n<tr><td>andere Kennzahl</td><td><code>.mean()</code>, <code>.max()</code>, <code>.count()</code></td></tr>\n<tr><td>klassische Pivot-Tabelle</td><td><code>df.pivot_table(index=\"Maschine\", columns=\"Schicht\", values=\"Stück\", aggfunc=\"sum\")</code></td></tr></table>"
   },
   {
    "t": "code",
    "h": "Stück je Maschine",
    "task": "<p>Berechne die Stückzahl je Maschine in der Variable <code>je_maschine</code> und gib sie zeilenweise aus:</p><pre class=\"out\">M1: 3218\nM2: 2426\nM3: 4478</pre>",
    "starter": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\n# Gruppieren und ausgeben\n",
    "tests": [
     {
      "in": [],
      "out": "M1: 3218\nM2: 2426\nM3: 4478"
     },
     {
      "in": [],
      "check": "je_maschine.to_dict() == pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\").groupby(\"Maschine\")[\"Stück\"].sum().to_dict()",
      "msg": "je_maschine sollte die Stückzahl je Maschine enthalten."
     }
    ],
    "need": [
     {
      "re": "groupby\\(",
      "msg": "Nutze groupby()."
     }
    ],
    "hints": [
     "je_maschine = df.groupby(\"Maschine\")[\"Stück\"].sum()",
     "Mit for m, wert in je_maschine.items(): gehst du jede Maschine durch.",
     "Im Block: print(f\"{m}: {wert}\")"
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nje_maschine = df.groupby(\"Maschine\")[\"Stück\"].sum()\nfor m, wert in je_maschine.items():\n    print(f\"{m}: {wert}\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Gruppiert nach Maschine und summiert die Spalte Stück.",
     "items() liefert Paare aus Index (Maschine) und Wert.",
     "Eine Zeile je Maschine."
    ]
   },
   {
    "t": "code",
    "h": "Wo entsteht der Ausschuss?",
    "task": "<p>Fasse Stück und Ausschuss je Maschine und Schicht zusammen und berechne daraus die Quote in Prozent (2 Stellen). Gib die Quote aus. Siehst du, wo das Problem liegt?</p><pre class=\"out\">Maschine  Schicht\nM1        Früh       2.79\n          Spät       2.41\nM2        Früh       2.33\n          Spät       6.94\nM3        Früh       1.17\n          Spät       1.33</pre>",
    "starter": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\n# Nach Maschine und Schicht gruppieren\n",
    "tests": [
     {
      "in": [],
      "out": "Maschine  Schicht\nM1        Früh       2.79\n          Spät       2.41\nM2        Früh       2.33\n          Spät       6.94\nM3        Früh       1.17\n          Spät       1.33"
     }
    ],
    "need": [
     {
      "re": "groupby\\(\\s*\\[",
      "msg": "Gruppiere nach einer Liste: groupby([\"Maschine\", \"Schicht\"])."
     }
    ],
    "hints": [
     "g = df.groupby([\"Maschine\", \"Schicht\"])[[\"Stück\", \"Ausschuss\"]].sum()",
     "Neue Spalte in g: g[\"Quote\"] = (g[\"Ausschuss\"] / g[\"Stück\"] * 100).round(2)",
     "Ausgabe: print(g[\"Quote\"].to_string())"
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\ng = df.groupby([\"Maschine\", \"Schicht\"])[[\"Stück\", \"Ausschuss\"]].sum()\ng[\"Quote\"] = (g[\"Ausschuss\"] / g[\"Stück\"] * 100).round(2)\nprint(g[\"Quote\"].to_string())",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Gruppiert nach zwei Merkmalen und summiert beide Spalten.",
     "Wichtig: erst summieren, dann die Quote berechnen. Ein Durchschnitt der Einzelquoten wäre ungenauer.",
     "Ausgabe als Text. M2 in der Spätschicht fällt deutlich auf."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zu groupby stimmen?",
    "opts": [
     [
      "df.groupby(\"Maschine\")[\"Stück\"].sum() entspricht GROUP BY Maschine mit SUM(Stück).",
      true,
      "Genau das macht die Zeile."
     ],
     [
      "Das Ergebnis von groupby hat die Gruppen als Index.",
      true,
      "Darum liefert items() Paare aus Gruppe und Wert."
     ],
     [
      "Eine Quote je Gruppe berechnet man am besten als Durchschnitt der Einzelquoten.",
      false,
      "Besser erst Stück und Ausschuss summieren und dann teilen, sonst zählen kleine Schichten zu stark."
     ],
     [
      "groupby funktioniert nur mit einer einzigen Spalte.",
      false,
      "Mit einer Liste geht es nach mehreren Spalten."
     ],
     [
      "pivot_table erzeugt eine Kreuztabelle wie in Excel.",
      true,
      "index für Zeilen, columns für Spalten, values und aggfunc für den Inhalt."
     ]
    ]
   }
  ]
 },
 {
  "id": "s2-l7",
  "titel": "Daten bereinigen",
  "min": 40,
  "schritte": [
   {
    "t": "text",
    "h": "Echte Daten sind unordentlich",
    "html": "<p>In der Praxis geht oft die meiste Zeit fürs Aufräumen drauf. <code>rohdaten.csv</code> zeigt typische Probleme: Leerzeichen, Kleinschreibung, „n/a“ statt Zahl, leere Felder, eine doppelte Zeile und eine negative Stückzahl.</p><pre class=\"out\">Datum;Maschine;Stück;Ausschuss\n01.12.2026;M1;412;6\n01.12.2026; m2 ;305;\n01.12.2026;M3;n/a;4\n02.12.2026;M1;398;5\n02.12.2026;M1;398;5\n02.12.2026;M2 ;-12;3\n02.12.2026;m3;571;9\n03.12.2026;M1;405;</pre>\n<table class=\"cmp\"><tr><th>Problem</th><th>Lösung</th></tr>\n<tr><td>Leerzeichen, Schreibweise</td><td><code>df[\"Maschine\"].str.strip().str.upper()</code></td></tr>\n<tr><td>Text statt Zahl</td><td><code>pd.to_numeric(df[\"Stück\"], errors=\"coerce\")</code> macht daraus eine leere Zelle (NaN)</td></tr>\n<tr><td>leere Zellen zählen</td><td><code>df[\"Ausschuss\"].isna().sum()</code></td></tr>\n<tr><td>leere Zellen füllen</td><td><code>df[\"Ausschuss\"].fillna(0)</code></td></tr>\n<tr><td>Zeilen mit Lücken entfernen</td><td><code>df.dropna(subset=[\"Stück\"])</code></td></tr>\n<tr><td>doppelte Zeilen</td><td><code>df.drop_duplicates()</code></td></tr></table>\n<p>Wichtige Regel: Die Rohdatei nie verändern. Das Skript dokumentiert jeden Schritt und lässt sich jederzeit wiederholen.</p>"
   },
   {
    "t": "code",
    "h": "Maschinennamen und Dubletten",
    "task": "<p>Lies <code>rohdaten.csv</code> ein. Vereinheitliche die Maschinennamen (ohne Leerzeichen, großgeschrieben) und entferne doppelte Zeilen. Gib dann die Anzahl je Maschine und die Zeilenzahl aus:</p><pre class=\"out\">Maschine\nM1    3\nM2    2\nM3    2\nZeilen: 7</pre>",
    "starter": "import pandas as pd\nr = pd.read_csv(\"rohdaten.csv\", sep=\";\")\n# Bereinigen\n\nprint(r[\"Maschine\"].value_counts().sort_index().to_string())\nprint(f\"Zeilen: {len(r)}\")\n",
    "tests": [
     {
      "in": [],
      "out": "Maschine\nM1    3\nM2    2\nM3    2\nZeilen: 7"
     },
     {
      "in": [],
      "check": "sorted(r[\"Maschine\"].unique()) == [\"M1\", \"M2\", \"M3\"]",
      "msg": "Nach dem Bereinigen sollte es nur noch M1, M2 und M3 geben."
     }
    ],
    "need": [
     {
      "re": "\\.str\\.strip\\(\\)",
      "msg": "Entferne die Leerzeichen mit .str.strip()."
     },
     {
      "re": "drop_duplicates\\(",
      "msg": "Entferne Dubletten mit drop_duplicates()."
     }
    ],
    "hints": [
     "Spalte überschreiben: r[\"Maschine\"] = r[\"Maschine\"].str.strip().str.upper()",
     "Doppelte Zeilen entfernen: r = r.drop_duplicates()",
     "Die Reihenfolge zählt: Erst die Namen vereinheitlichen, dann sind auch Dubletten mit verschiedener Schreibweise gleich."
    ],
    "solution": "import pandas as pd\nr = pd.read_csv(\"rohdaten.csv\", sep=\";\")\nr[\"Maschine\"] = r[\"Maschine\"].str.strip().str.upper()\nr = r.drop_duplicates()\nprint(r[\"Maschine\"].value_counts().sort_index().to_string())\nprint(f\"Zeilen: {len(r)}\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Die Rohdaten. Hier gibt es keine Kommazahlen, darum fehlt decimal.",
     ".str wendet Textmethoden auf jede Zeile an: Leerzeichen weg, dann großschreiben.",
     "Entfernt Zeilen, die in allen Spalten gleich sind. Die Zuweisung an r ist nötig.",
     "value_counts() zählt, wie oft jede Maschine vorkommt, sort_index() sortiert nach Name.",
     "Aus 8 Zeilen werden 7."
    ]
   },
   {
    "t": "code",
    "h": "Zahlen bereinigen",
    "task": "<p>Mach die Rohdaten auswertbar: Namen vereinheitlichen und Dubletten entfernen wie eben, dann „n/a“ in Stück zu einer Lücke machen, leeren Ausschuss mit 0 füllen und Zeilen ohne Stück oder mit negativem Stück entfernen.</p><pre class=\"out\">Gültige Zeilen: 5\nStück: 2091\nAusschuss: 20</pre>",
    "starter": "import pandas as pd\nr = pd.read_csv(\"rohdaten.csv\", sep=\";\")\nr[\"Maschine\"] = r[\"Maschine\"].str.strip().str.upper()\nr = r.drop_duplicates()\n# Zahlen bereinigen\n\nprint(f\"Gültige Zeilen: {len(r)}\")\nprint(f\"Stück: {int(r['Stück'].sum())}\")\nprint(f\"Ausschuss: {int(r['Ausschuss'].sum())}\")\n",
    "tests": [
     {
      "in": [],
      "out": "Gültige Zeilen: 5\nStück: 2091\nAusschuss: 20"
     },
     {
      "in": [],
      "check": "r[\"Stück\"].min() >= 0 and r[\"Ausschuss\"].isna().sum() == 0",
      "msg": "Am Ende darf es keine negativen Stückzahlen und keinen leeren Ausschuss mehr geben."
     }
    ],
    "need": [
     {
      "re": "to_numeric\\(",
      "msg": "Wandle Stück mit pd.to_numeric(..., errors=\"coerce\") um."
     },
     {
      "re": "fillna\\(",
      "msg": "Fülle leeren Ausschuss mit fillna(0)."
     }
    ],
    "hints": [
     "Text zu Zahl: r[\"Stück\"] = pd.to_numeric(r[\"Stück\"], errors=\"coerce\")",
     "Lücken füllen: r[\"Ausschuss\"] = r[\"Ausschuss\"].fillna(0)",
     "Filtern: r = r[r[\"Stück\"] >= 0]. Lücken (NaN) fallen dabei automatisch raus, weil NaN >= 0 falsch ist."
    ],
    "solution": "import pandas as pd\nr = pd.read_csv(\"rohdaten.csv\", sep=\";\")\nr[\"Maschine\"] = r[\"Maschine\"].str.strip().str.upper()\nr = r.drop_duplicates()\nr[\"Stück\"] = pd.to_numeric(r[\"Stück\"], errors=\"coerce\")\nr[\"Ausschuss\"] = r[\"Ausschuss\"].fillna(0)\nr = r[r[\"Stück\"] >= 0]\nprint(f\"Gültige Zeilen: {len(r)}\")\nprint(f\"Stück: {int(r['Stück'].sum())}\")\nprint(f\"Ausschuss: {int(r['Ausschuss'].sum())}\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Rohdaten lesen.",
     "Namen vereinheitlichen.",
     "Dubletten entfernen.",
     "errors=\"coerce\" macht aus „n/a“ eine Lücke (NaN) statt eines Fehlers.",
     "Leere Ausschuss-Felder werden 0.",
     "Behält nur Zeilen mit Stück ab 0. Die negative Zeile und die Lücke fallen raus.",
     "5 Zeilen bleiben übrig.",
     "int() zeigt die Summe ohne .0.",
     "Ebenso für den Ausschuss."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zum Bereinigen stimmen?",
    "opts": [
     [
      "pd.to_numeric(..., errors=\"coerce\") macht aus nicht lesbaren Werten Lücken.",
      true,
      "Statt abzubrechen wird der Wert NaN."
     ],
     [
      "Man sollte die Rohdatei direkt korrigieren, damit das Skript einfacher wird.",
      false,
      "Die Rohdatei bleibt unverändert. Das Skript dokumentiert die Schritte und ist wiederholbar."
     ],
     [
      "drop_duplicates() entfernt Zeilen, die in allen Spalten gleich sind.",
      true,
      "Das ist die Standardeinstellung."
     ],
     [
      "\" m2 \".strip().upper() und \"M2\" sind danach gleich.",
      true,
      "Leerzeichen weg, großgeschrieben: \"M2\"."
     ],
     [
      "fillna(0) löscht alle Zeilen mit leeren Zellen.",
      false,
      "fillna füllt Lücken mit einem Wert. Löschen geht mit dropna."
     ]
    ]
   }
  ]
 },
 {
  "id": "s2-l8",
  "titel": "Datum und Zeit",
  "min": 30,
  "schritte": [
   {
    "t": "text",
    "h": "Datumsspalten",
    "html": "<p>Nach dem Einlesen ist „01.12.2026“ nur ein Text. Erst als Datum kannst du nach Wochentag auswerten oder Zeiträume berechnen:</p>\n<pre><code>df[\"Datum\"] = pd.to_datetime(df[\"Datum\"], format=\"%d.%m.%Y\")</code></pre>\n<p>Die Platzhalter kennst du aus Stufe 1: <code>%d</code> Tag, <code>%m</code> Monat, <code>%Y</code> Jahr mit 4 Stellen. Über <code>.dt</code> kommst du an die Teile:</p>\n<table class=\"cmp\"><tr><th>Ausdruck</th><th>liefert</th></tr>\n<tr><td><code>df[\"Datum\"].dt.dayofweek</code></td><td>Wochentag als Zahl, Montag = 0</td></tr>\n<tr><td><code>df[\"Datum\"].dt.month</code></td><td>Monat</td></tr>\n<tr><td><code>df[\"Datum\"].dt.strftime(\"%d.%m.\")</code></td><td>wieder als Text, z. B. 01.12.</td></tr>\n<tr><td><code>df[\"Datum\"].max() - df[\"Datum\"].min()</code></td><td>Zeitspanne, <code>.days</code> gibt die Tage</td></tr></table>\n<p>Mit <code>.map(funktion)</code> wendest du eine eigene Funktion auf jeden Wert einer Spalte an.</p>"
   },
   {
    "t": "code",
    "h": "Stück je Wochentag",
    "task": "<p>Wandle das Datum um und lege die Spalte <code>Tag</code> mit dem Kürzel des Wochentags an (Mo, Di, …). Gib die Stückzahl je Tag in zeitlicher Reihenfolge aus:</p><pre class=\"out\">Di: 2580\nMi: 2529\nDo: 2484\nFr: 2529</pre>",
    "starter": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nKUERZEL = [\"Mo\", \"Di\", \"Mi\", \"Do\", \"Fr\", \"Sa\", \"So\"]\ndef kurz(nr):\n    return KUERZEL[nr]\n# Datum umwandeln, Tag anlegen, gruppieren\n",
    "tests": [
     {
      "in": [],
      "out": "Di: 2580\nMi: 2529\nDo: 2484\nFr: 2529"
     },
     {
      "in": [],
      "check": "str(df[\"Datum\"].dtype).startswith(\"datetime\")",
      "msg": "Wandle die Spalte Datum mit pd.to_datetime um."
     }
    ],
    "need": [
     {
      "re": "to_datetime\\(",
      "msg": "Wandle das Datum mit pd.to_datetime() um."
     },
     {
      "re": "\\.dt\\.",
      "msg": "Nutze .dt für den Wochentag."
     }
    ],
    "hints": [
     "Umwandeln: df[\"Datum\"] = pd.to_datetime(df[\"Datum\"], format=\"%d.%m.%Y\")",
     "Wochentag: df[\"Tag\"] = df[\"Datum\"].dt.dayofweek.map(kurz)",
     "Gruppieren ohne alphabetisch zu sortieren: df.groupby(\"Tag\", sort=False)[\"Stück\"].sum(), dann mit items() ausgeben."
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nKUERZEL = [\"Mo\", \"Di\", \"Mi\", \"Do\", \"Fr\", \"Sa\", \"So\"]\ndef kurz(nr):\n    return KUERZEL[nr]\ndf[\"Datum\"] = pd.to_datetime(df[\"Datum\"], format=\"%d.%m.%Y\")\ndf[\"Tag\"] = df[\"Datum\"].dt.dayofweek.map(kurz)\nfor tag, stueck in df.groupby(\"Tag\", sort=False)[\"Stück\"].sum().items():\n    print(f\"{tag}: {stueck}\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Die Kürzel, Montag steht an Position 0.",
     "Eine kleine Funktion aus Stufe 1.",
     "Gibt zur Zahl das Kürzel zurück.",
     "Aus Text wird ein echtes Datum.",
     "dayofweek liefert 0 bis 6, map wendet kurz auf jeden Wert an.",
     "sort=False behält die Reihenfolge, in der die Tage vorkommen, statt alphabetisch zu sortieren.",
     "Der 1.12.2026 ist ein Dienstag."
    ]
   },
   {
    "t": "code",
    "h": "Zeitraum der Daten",
    "task": "<p>Gib aus, von wann bis wann die Daten reichen und wie viele Kalendertage das sind (erster und letzter Tag zählen mit):</p><pre class=\"out\">Von 01.12.2026 bis 04.12.2026\nTage: 4</pre>",
    "starter": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\ndf[\"Datum\"] = pd.to_datetime(df[\"Datum\"], format=\"%d.%m.%Y\")\n# Zeitraum ausgeben\n",
    "tests": [
     {
      "in": [],
      "out": "Von 01.12.2026 bis 04.12.2026\nTage: 4"
     }
    ],
    "need": [
     {
      "re": "\\.days",
      "msg": "Berechne die Tage mit (letzter - erster).days."
     }
    ],
    "hints": [
     "Erster und letzter Tag: erster = df[\"Datum\"].min() und letzter = df[\"Datum\"].max()",
     "Als Text: erster.strftime(\"%d.%m.%Y\")",
     "Tage: (letzter - erster).days + 1"
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\ndf[\"Datum\"] = pd.to_datetime(df[\"Datum\"], format=\"%d.%m.%Y\")\nerster = df[\"Datum\"].min()\nletzter = df[\"Datum\"].max()\nprint(f\"Von {erster.strftime('%d.%m.%Y')} bis {letzter.strftime('%d.%m.%Y')}\")\nprint(f\"Tage: {(letzter - erster).days + 1}\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Text wird Datum.",
     "Frühestes Datum.",
     "Spätestes Datum.",
     "strftime macht aus dem Datum wieder einen Text im deutschen Format.",
     "Die Differenz ist eine Zeitspanne, .days die Tage. Plus 1, weil beide Ränder mitzählen."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zu Datumswerten stimmen?",
    "opts": [
     [
      "Nach read_csv ist eine Datumsspalte meist noch Text.",
      true,
      "Erst pd.to_datetime macht ein echtes Datum daraus."
     ],
     [
      "format=\"%d.%m.%Y\" passt zu 01.12.2026.",
      true,
      "Tag, Monat, vierstelliges Jahr, getrennt durch Punkte."
     ],
     [
      "dt.dayofweek liefert für Montag den Wert 1.",
      false,
      "Montag ist 0, Sonntag 6."
     ],
     [
      "Die Differenz zweier Datumswerte ist eine Zeitspanne mit .days.",
      true,
      "Zum Beispiel (letzter - erster).days."
     ],
     [
      "groupby sortiert die Gruppen standardmäßig nach zeitlicher Reihenfolge.",
      false,
      "Standard ist alphabetisch. Mit sort=False bleibt die Reihenfolge des Auftretens."
     ]
    ]
   }
  ]
 },
 {
  "id": "s2-l9",
  "titel": "Tabellen verbinden",
  "min": 30,
  "schritte": [
   {
    "t": "text",
    "h": "merge statt SVERWEIS",
    "html": "<p>Die Produktionsdaten kennen nur „M1“, die Halle steht in <code>maschinen.csv</code>. In Excel holst du sie mit SVERWEIS, in SQL mit JOIN, in pandas mit <code>merge</code>:</p>\n<pre><code>m = pd.read_csv(\"maschinen.csv\", sep=\";\")\nvoll = df.merge(m, on=\"Maschine\", how=\"left\")</code></pre>\n<table class=\"cmp\"><tr><th>how</th><th>SQL</th><th>behält</th></tr>\n<tr><td><code>\"left\"</code></td><td>LEFT JOIN</td><td>alle Zeilen von df</td></tr>\n<tr><td><code>\"inner\"</code> (Standard)</td><td>INNER JOIN</td><td>nur Zeilen mit Treffer in beiden</td></tr></table>\n<p>Das Gegenteil eines Filters: <code>~</code> dreht eine Bedingung um. <code>m[~m[\"Maschine\"].isin(df[\"Maschine\"])]</code> findet Maschinen, die in df nicht vorkommen.</p>"
   },
   {
    "t": "code",
    "h": "Stück je Halle",
    "task": "<p>Verbinde die Produktionsdaten mit <code>maschinen.csv</code> und gib die Stückzahl je Halle aus:</p><pre class=\"out\">Halle A: 5644\nHalle B: 4478</pre>",
    "starter": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nm = pd.read_csv(\"maschinen.csv\", sep=\";\")\n# Verbinden und nach Halle gruppieren\n",
    "tests": [
     {
      "in": [],
      "out": "Halle A: 5644\nHalle B: 4478"
     },
     {
      "in": [],
      "check": "\"Halle\" in voll.columns and len(voll) == 24",
      "msg": "voll sollte alle 24 Zeilen mit der Spalte Halle enthalten."
     }
    ],
    "need": [
     {
      "re": "\\.merge\\(|pd\\.merge\\(",
      "msg": "Verbinde die Tabellen mit merge()."
     }
    ],
    "hints": [
     "voll = df.merge(m, on=\"Maschine\", how=\"left\")",
     "Dann gruppieren: voll.groupby(\"Halle\")[\"Stück\"].sum()",
     "Ausgabe mit for halle, wert in ....items():"
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nm = pd.read_csv(\"maschinen.csv\", sep=\";\")\nvoll = df.merge(m, on=\"Maschine\", how=\"left\")\nfor halle, wert in voll.groupby(\"Halle\")[\"Stück\"].sum().items():\n    print(f\"{halle}: {wert}\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Die Stammdaten der Maschinen.",
     "Hängt an jede Produktionszeile die passenden Maschinendaten an, wie SVERWEIS.",
     "Gruppiert nach der neuen Spalte Halle.",
     "Halle A hat M1 und M2, Halle B nur M3."
    ]
   },
   {
    "t": "code",
    "h": "Maschinen ohne Produktion",
    "task": "<p>Finde alle Maschinen aus <code>maschinen.csv</code>, die in den Produktionsdaten nicht vorkommen, und gib sie aus:</p><pre class=\"out\">M4 Säge (Halle B)</pre>",
    "starter": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nm = pd.read_csv(\"maschinen.csv\", sep=\";\")\n# Maschinen ohne Produktion finden\n",
    "tests": [
     {
      "in": [],
      "out": "M4 Säge (Halle B)"
     }
    ],
    "need": [
     {
      "re": "~",
      "msg": "Dreh die Bedingung mit ~ um."
     }
    ],
    "hints": [
     "m[\"Maschine\"].isin(df[\"Maschine\"]) ist True für Maschinen mit Produktion.",
     "Mit ~ davor drehst du das um: ohne = m[~m[\"Maschine\"].isin(df[\"Maschine\"])]",
     "Zeilen durchgehen: for _, zeile in ohne.iterrows(): print(f\"{zeile['Maschine']} {zeile['Bezeichnung']} ({zeile['Halle']})\")"
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nm = pd.read_csv(\"maschinen.csv\", sep=\";\")\nohne = m[~m[\"Maschine\"].isin(df[\"Maschine\"])]\nfor _, zeile in ohne.iterrows():\n    print(f\"{zeile['Maschine']} {zeile['Bezeichnung']} ({zeile['Halle']})\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Die Stammdaten.",
     "isin prüft, ob die Maschine in den Produktionsdaten vorkommt, ~ dreht das Ergebnis um.",
     "iterrows() liefert Paare aus Index und Zeile. Der Index wird nicht gebraucht, dafür steht _.",
     "Die Säge M4 ist neu und hat noch nicht produziert."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zu merge stimmen?",
    "opts": [
     [
      "merge mit on=\"Maschine\" verbindet Zeilen mit gleicher Maschine.",
      true,
      "Wie ein JOIN über die Spalte Maschine."
     ],
     [
      "how=\"left\" behält alle Zeilen der linken Tabelle.",
      true,
      "Ohne Treffer bleiben die neuen Spalten leer."
     ],
     [
      "merge ändert die Datei maschinen.csv.",
      false,
      "Es entsteht nur ein neuer DataFrame."
     ],
     [
      "~ vor einer Bedingung dreht True und False um.",
      true,
      "Wie NOT in SQL."
     ],
     [
      "Ohne how-Angabe macht merge einen LEFT JOIN.",
      false,
      "Standard ist inner: Es bleiben nur Zeilen mit Treffer in beiden Tabellen."
     ]
    ]
   }
  ]
 },
 {
  "id": "s2-l10",
  "titel": "SQL mit Python",
  "min": 35,
  "schritte": [
   {
    "t": "text",
    "h": "Datenbanken abfragen",
    "html": "<p>Viele Firmendaten liegen in Datenbanken, zum Beispiel im ERP-System. Python fragt sie mit SQL ab und bekommt einen DataFrame zurück. Zum Üben nimmst du <b>SQLite</b>, eine Datenbank, die Python schon mitbringt:</p>\n<pre><code>import sqlite3\ncon = sqlite3.connect(\":memory:\")          # Datenbank im Speicher\ndf.to_sql(\"produktion\", con, index=False)  # Tabelle anlegen\nerg = pd.read_sql(\"SELECT * FROM produktion WHERE Stück &gt; 500\", con)</code></pre>\n<p>Für echte Firmendatenbanken (SQL Server, MySQL, PostgreSQL) brauchst du am PC einen passenden Treiber und Zugangsdaten. Der Ablauf bleibt gleich: verbinden, <code>pd.read_sql</code>, auswerten.</p>\n<p><b>Sicherheit:</b> Werte aus Eingaben nie in den SQL-Text einbauen. Nimm einen Platzhalter <code>?</code> und übergib den Wert mit <code>params</code>. Sonst kann jemand mit einer manipulierten Eingabe fremde Befehle ausführen (SQL-Injection).</p>"
   },
   {
    "t": "code",
    "h": "Auswertung per SQL",
    "task": "<p>Schreib die Produktionsdaten in eine SQLite-Tabelle <code>produktion</code> und frag die Stückzahl je Maschine ab, absteigend sortiert:</p><pre class=\"out\">Maschine  Stück\n      M3   4478\n      M1   3218\n      M2   2426</pre>",
    "starter": "import sqlite3\nimport pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\ncon = sqlite3.connect(\":memory:\")\n# Tabelle anlegen und abfragen\n",
    "tests": [
     {
      "in": [],
      "out": "Maschine  Stück\n      M3   4478\n      M1   3218\n      M2   2426"
     }
    ],
    "need": [
     {
      "re": "read_sql\\(",
      "msg": "Frag die Daten mit pd.read_sql() ab."
     },
     {
      "re": "GROUP\\s+BY",
      "msg": "Gruppiere in SQL mit GROUP BY."
     }
    ],
    "hints": [
     "Tabelle anlegen: df.to_sql(\"produktion\", con, index=False)",
     "Die Abfrage: SELECT Maschine, SUM(Stück) AS Stück FROM produktion GROUP BY Maschine ORDER BY Stück DESC",
     "erg = pd.read_sql(\"...\", con) und print(erg.to_string(index=False))"
    ],
    "solution": "import sqlite3\nimport pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\ncon = sqlite3.connect(\":memory:\")\ndf.to_sql(\"produktion\", con, index=False)\nerg = pd.read_sql(\"SELECT Maschine, SUM(Stück) AS Stück FROM produktion GROUP BY Maschine ORDER BY Stück DESC\", con)\nprint(erg.to_string(index=False))",
    "explain": [
     "sqlite3 gehört zur Standardbibliothek.",
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Eine leere Datenbank im Arbeitsspeicher.",
     "Legt die Tabelle produktion an und füllt sie mit allen Zeilen.",
     "Die SQL-Abfrage, das Ergebnis ist ein DataFrame.",
     "Ausgabe ohne Zeilennummern."
    ]
   },
   {
    "t": "code",
    "h": "Abfrage mit Platzhalter",
    "task": "<p>Lies eine Maschine ein (groß oder klein geschrieben) und frag per SQL mit Platzhalter deren Ausschuss ab. Bei M2:</p><pre class=\"out\">Ausschuss M2: 113</pre>",
    "starter": "import sqlite3\nimport pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\ncon = sqlite3.connect(\":memory:\")\ndf.to_sql(\"produktion\", con, index=False)\nmaschine = input(\"Maschine: \").strip().upper()\n# Abfrage mit ? und params\n",
    "inputs": "M2",
    "tests": [
     {
      "in": [
       "M2"
      ],
      "out": "Ausschuss M2: 113"
     },
     {
      "in": [
       "m1"
      ],
      "out": "Ausschuss M1: 84"
     },
     {
      "in": [
       " M3 "
      ],
      "out": "Ausschuss M3: 56"
     }
    ],
    "need": [
     {
      "re": "\\?",
      "msg": "Nutze in der Abfrage einen Platzhalter ?."
     },
     {
      "re": "params\\s*=",
      "msg": "Übergib den Wert mit params=."
     }
    ],
    "hints": [
     "Die Abfrage: SELECT SUM(Ausschuss) AS Ausschuss FROM produktion WHERE Maschine = ?",
     "Den Wert übergibst du mit params=(maschine,). Das Komma macht daraus ein Tupel.",
     "Das Ergebnis hat eine Zeile: erg[\"Ausschuss\"].iloc[0]"
    ],
    "solution": "import sqlite3\nimport pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\ncon = sqlite3.connect(\":memory:\")\ndf.to_sql(\"produktion\", con, index=False)\nmaschine = input(\"Maschine: \").strip().upper()\nerg = pd.read_sql(\"SELECT SUM(Ausschuss) AS Ausschuss FROM produktion WHERE Maschine = ?\", con, params=(maschine,))\nprint(f\"Ausschuss {maschine}: {erg['Ausschuss'].iloc[0]}\")",
    "explain": [
     "Standardbibliothek.",
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Datenbank im Speicher.",
     "Tabelle anlegen.",
     "Eingabe bereinigen wie in Stufe 1.",
     "Das ? ist der Platzhalter, params liefert den Wert sicher nach.",
     "Die Summe steht in der ersten und einzigen Zeile."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zu SQL in Python stimmen?",
    "opts": [
     [
      "pd.read_sql liefert das Ergebnis einer Abfrage als DataFrame.",
      true,
      "Danach kannst du mit pandas weiterarbeiten."
     ],
     [
      "SQLite muss man in Python erst mit pip installieren.",
      false,
      "sqlite3 gehört zur Standardbibliothek."
     ],
     [
      "Eingaben sollte man mit f-Strings direkt in den SQL-Text schreiben.",
      false,
      "Das öffnet die Tür für SQL-Injection. Besser Platzhalter und params."
     ],
     [
      "df.to_sql schreibt einen DataFrame als Tabelle in eine Datenbank.",
      true,
      "index=False lässt die Zeilennummern weg."
     ],
     [
      "Mit \":memory:\" liegt die Datenbank nur im Arbeitsspeicher.",
      true,
      "Nach Programmende ist sie weg. Ein Dateiname speichert sie dauerhaft."
     ]
    ]
   }
  ]
 },
 {
  "id": "s2-l11",
  "titel": "Diagramme mit matplotlib",
  "min": 35,
  "schritte": [
   {
    "t": "text",
    "h": "Diagramme zeichnen",
    "html": "<p><b>matplotlib</b> ist die bekannteste Diagramm-Bibliothek für Python. Beim ersten Import lädt die App sie einmalig nach (ca. 8 MB).</p>\n<pre><code>import matplotlib.pyplot as plt\nplt.bar([\"M1\", \"M2\", \"M3\"], [3218, 2426, 4478])\nplt.title(\"Stück je Maschine\")\nplt.ylabel(\"Stück\")\nplt.show()</code></pre>\n<table class=\"cmp\"><tr><th>Diagramm</th><th>Befehl</th></tr>\n<tr><td>Säulen</td><td><code>plt.bar(x, y)</code></td></tr>\n<tr><td>Linie</td><td><code>plt.plot(x, y, marker=\"o\")</code></td></tr>\n<tr><td>direkt aus pandas</td><td><code>serie.plot(kind=\"bar\")</code></td></tr></table>\n<p>In der App erscheint das Diagramm automatisch unter der Ausgabe. Auf dem PC öffnet <code>plt.show()</code> ein Fenster, <code>plt.savefig(\"diagramm.png\")</code> speichert es als Bild.</p>\n<p><b>Gute Diagramme:</b> immer ein Titel, Achsen mit Einheit, Säulen beginnen bei 0, kein 3D.</p>"
   },
   {
    "t": "code",
    "h": "Säulendiagramm",
    "task": "<p>Zeichne ein Säulendiagramm der Stückzahl je Maschine. Es braucht einen Titel und eine Beschriftung der y-Achse.</p>",
    "starter": "import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nje_maschine = df.groupby(\"Maschine\")[\"Stück\"].sum()\n# Diagramm zeichnen\n",
    "tests": [
     {
      "in": [],
      "check": "len(plt.gca().patches) == 3",
      "msg": "Das Diagramm sollte 3 Säulen haben, eine je Maschine."
     },
     {
      "in": [],
      "check": "plt.gca().get_title() != \"\"",
      "msg": "Gib dem Diagramm mit plt.title(...) einen Titel."
     },
     {
      "in": [],
      "check": "plt.gca().get_ylabel() != \"\"",
      "msg": "Beschrifte die y-Achse mit plt.ylabel(...)."
     }
    ],
    "hints": [
     "Säulen: plt.bar(je_maschine.index, je_maschine.values)",
     "Titel: plt.title(\"Stück je Maschine\")",
     "Achse: plt.ylabel(\"Stück\")"
    ],
    "solution": "import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nje_maschine = df.groupby(\"Maschine\")[\"Stück\"].sum()\nplt.bar(je_maschine.index, je_maschine.values)\nplt.title(\"Stück je Maschine\")\nplt.ylabel(\"Stück\")\nplt.show()",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "pyplot heißt üblicherweise plt.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Stück je Maschine aus Lektion 6.",
     "index sind die Maschinen (x-Achse), values die Summen (Säulenhöhe).",
     "Titel über dem Diagramm.",
     "Beschriftung der y-Achse.",
     "Zeigt das Diagramm. In der App passiert das automatisch, auf dem PC braucht es diese Zeile."
    ]
   },
   {
    "t": "code",
    "h": "Ausschussquote im Verlauf",
    "task": "<p>Zeichne ein Liniendiagramm der Ausschussquote (Prozent, 2 Stellen) je Tag mit Punkten an den Messwerten. Es braucht einen Titel.</p>",
    "starter": "import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nt = df.groupby(\"Datum\", sort=False)[[\"Stück\", \"Ausschuss\"]].sum()\n# Quote berechnen und als Linie zeichnen\n",
    "tests": [
     {
      "in": [],
      "check": "len(plt.gca().lines) == 1 and len(plt.gca().lines[0].get_xdata()) == 4",
      "msg": "Das Diagramm sollte eine Linie mit 4 Punkten haben, einen je Tag."
     },
     {
      "in": [],
      "check": "plt.gca().get_title() != \"\"",
      "msg": "Gib dem Diagramm einen Titel."
     },
     {
      "in": [],
      "check": "plt.gca().lines[0].get_marker() not in (None, \"None\", \"\")",
      "msg": "Markiere die Messwerte mit marker=\"o\"."
     }
    ],
    "hints": [
     "Quote: t[\"Quote\"] = (t[\"Ausschuss\"] / t[\"Stück\"] * 100).round(2)",
     "Linie: plt.plot(t.index, t[\"Quote\"], marker=\"o\")",
     "Titel und Achse: plt.title(\"Ausschussquote je Tag\") und plt.ylabel(\"Quote in %\")"
    ],
    "solution": "import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nt = df.groupby(\"Datum\", sort=False)[[\"Stück\", \"Ausschuss\"]].sum()\nt[\"Quote\"] = (t[\"Ausschuss\"] / t[\"Stück\"] * 100).round(2)\nplt.plot(t.index, t[\"Quote\"], marker=\"o\")\nplt.title(\"Ausschussquote je Tag\")\nplt.ylabel(\"Quote in %\")\nplt.show()",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "pyplot als plt.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Stück und Ausschuss je Tag, in zeitlicher Reihenfolge.",
     "Quote je Tag.",
     "Eine Linie, marker=\"o\" setzt einen Punkt auf jeden Wert.",
     "Titel.",
     "Achse mit Einheit.",
     "Anzeigen."
    ]
   },
   {
    "t": "quiz",
    "q": "Welche Aussagen zu Diagrammen stimmen?",
    "opts": [
     [
      "plt.bar zeichnet ein Säulendiagramm.",
      true,
      "x sind die Kategorien, y die Höhen."
     ],
     [
      "Bei Säulendiagrammen sollte die y-Achse bei 0 beginnen.",
      true,
      "Sonst wirken kleine Unterschiede riesig."
     ],
     [
      "3D-Effekte machen Diagramme leichter lesbar.",
      false,
      "3D verzerrt die Größen. Flache Diagramme sind ehrlicher."
     ],
     [
      "plt.savefig(\"bild.png\") speichert das Diagramm als Datei.",
      true,
      "So kommt es in Berichte oder Präsentationen."
     ],
     [
      "Ein Liniendiagramm passt gut zu Kategorien ohne Reihenfolge, z. B. Maschinen.",
      false,
      "Linien zeigen Verläufe, etwa über die Zeit. Für Kategorien nimmt man Säulen."
     ]
    ]
   }
  ]
 },
 {
  "id": "s2-l12",
  "titel": "Projekt: Produktionsbericht",
  "min": 50,
  "schritte": [
   {
    "t": "text",
    "h": "Dein zweites Portfolio-Projekt",
    "html": "<p>Du baust einen <b>Produktionsbericht</b>, wie ihn Schichtleiter und Werksleitung jede Woche brauchen: Kennzahlen, Problemstellen und ein Diagramm, automatisch aus der CSV erzeugt.</p>\n<ol><li>Hier in der App: die Funktion <code>kennzahlen</code> und den Export testen</li>\n<li>Auf dem PC: das Ganze als Skript in deinem Portfolio-Repo</li></ol>\n<p>Die Daten bekommst du als Datei: <a href=\"data/produktion.csv\" download>produktion.csv herunterladen</a>.</p>"
   },
   {
    "t": "code",
    "h": "Kennzahlen als Funktion",
    "task": "<p>Schreib die Funktion <code>kennzahlen(df)</code>. Sie gibt ein Dictionary zurück mit <code>\"Stück\"</code> (Summe), <code>\"Quote\"</code> (Ausschuss in Prozent vom Stück, 2 Stellen) und <code>\"Beste Maschine\"</code> (die Maschine mit den meisten Stück pro Stunde Laufzeit).</p><pre class=\"out\">{'Stück': 10122, 'Quote': 2.5, 'Beste Maschine': 'M3'}</pre>",
    "starter": "import pandas as pd\ndef kennzahlen(df):\n    pass\n\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nprint(kennzahlen(df))\n",
    "tests": [
     {
      "in": [],
      "check": "kennzahlen(pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\"))[\"Stück\"] == pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")[\"Stück\"].sum()",
      "msg": "kennzahlen(df)[\"Stück\"] sollte die Summe aller Stück sein."
     },
     {
      "in": [],
      "check": "kennzahlen(pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\"))[\"Quote\"] == round(pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")[\"Ausschuss\"].sum() / pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")[\"Stück\"].sum() * 100, 2)",
      "msg": "\"Quote\" sollte Ausschuss geteilt durch Stück mal 100 sein, auf 2 Stellen gerundet."
     },
     {
      "in": [],
      "check": "kennzahlen(pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\"))[\"Beste Maschine\"] == \"M3\"",
      "msg": "\"Beste Maschine\" sollte die Maschine mit den meisten Stück pro Stunde sein."
     },
     {
      "in": [],
      "check": "kennzahlen(pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")[pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")[\"Maschine\"] != \"M3\"])[\"Beste Maschine\"] == \"M1\"",
      "msg": "Die Funktion soll auch mit anderen Daten richtig rechnen, z. B. ohne M3."
     },
     {
      "in": [],
      "out": "{'Stück': 10122, 'Quote': 2.5, 'Beste Maschine': 'M3'}"
     }
    ],
    "need": [
     {
      "re": "return\\s*\\{",
      "msg": "Gib ein Dictionary mit return {...} zurück."
     }
    ],
    "hints": [
     "Stück: int(df[\"Stück\"].sum()). Die Quote: round(float(df[\"Ausschuss\"].sum()) / stueck * 100, 2)",
     "Stück pro Stunde je Maschine: df.groupby(\"Maschine\")[\"Stück\"].sum() / df.groupby(\"Maschine\")[\"Laufzeit\"].sum()",
     "Die Maschine mit dem größten Wert liefert .idxmax(). Zum Schluss return {\"Stück\": ..., \"Quote\": ..., \"Beste Maschine\": ...}"
    ],
    "solution": "import pandas as pd\ndef kennzahlen(df):\n    stueck = int(df[\"Stück\"].sum())\n    quote = round(float(df[\"Ausschuss\"].sum()) / stueck * 100, 2)\n    pro_h = (df.groupby(\"Maschine\")[\"Stück\"].sum() / df.groupby(\"Maschine\")[\"Laufzeit\"].sum()).round(1)\n    return {\"Stück\": stueck, \"Quote\": quote, \"Beste Maschine\": pro_h.idxmax()}\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nprint(kennzahlen(df))",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Die Funktion bekommt einen DataFrame und liefert ein Dictionary.",
     "Gesamtstückzahl als normale ganze Zahl.",
     "Gesamtquote: erst summieren, dann teilen. float() macht aus der pandas-Zahl eine normale Kommazahl, damit die Ausgabe lesbar bleibt.",
     "Stück je Stunde je Maschine: Summe Stück geteilt durch Summe Laufzeit.",
     "idxmax() liefert den Index (die Maschine) mit dem größten Wert.",
     "Daten lesen.",
     "Test mit den echten Daten."
    ]
   },
   {
    "t": "code",
    "h": "Bericht exportieren",
    "task": "<p>Erstelle die Tabelle je Maschine mit Stück, Ausschuss und Quote und speichere sie als <code>bericht.csv</code> für deutsches Excel (Semikolon, Dezimalkomma, ohne Zeilennummern). Die Datei soll so aussehen:</p><pre class=\"out\">Maschine;Stück;Ausschuss;Quote\nM1;3218;84;2,61\nM2;2426;113;4,66\nM3;4478;56;1,25</pre>",
    "starter": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\n# Tabelle je Maschine bauen und speichern\n\nprint(\"bericht.csv gespeichert\")\n",
    "tests": [
     {
      "in": [],
      "check": "open(\"bericht.csv\", encoding=\"utf-8\").read().splitlines() == [\"Maschine;Stück;Ausschuss;Quote\", \"M1;3218;84;2,61\", \"M2;2426;113;4,66\", \"M3;4478;56;1,25\"]",
      "msg": "bericht.csv sollte genau so aussehen wie in der Aufgabe."
     },
     {
      "in": [],
      "out": "bericht.csv gespeichert"
     }
    ],
    "need": [
     {
      "re": "to_csv\\(",
      "msg": "Speichere mit to_csv()."
     }
    ],
    "hints": [
     "Tabelle: b = df.groupby(\"Maschine\")[[\"Stück\", \"Ausschuss\"]].sum().reset_index(). reset_index() macht die Maschine wieder zu einer normalen Spalte.",
     "Quote wie gehabt: b[\"Quote\"] = (b[\"Ausschuss\"] / b[\"Stück\"] * 100).round(2)",
     "Speichern: b.to_csv(\"bericht.csv\", sep=\";\", decimal=\",\", index=False)"
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")\nb = df.groupby(\"Maschine\")[[\"Stück\", \"Ausschuss\"]].sum().reset_index()\nb[\"Quote\"] = (b[\"Ausschuss\"] / b[\"Stück\"] * 100).round(2)\nb.to_csv(\"bericht.csv\", sep=\";\", decimal=\",\", index=False)\nprint(\"bericht.csv gespeichert\")",
    "explain": [
     "Holt pandas unter dem üblichen Kurznamen pd.",
     "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen.",
     "Summen je Maschine. reset_index() holt die Maschine aus dem Index zurück in eine Spalte.",
     "Quote je Maschine.",
     "Schreibt die Datei im deutschen Excel-Format.",
     "Bestätigung."
    ]
   },
   {
    "t": "text",
    "h": "Auf dem PC bauen",
    "html": "<ol><li><b>Pakete installieren:</b> im Terminal <code>pip install pandas matplotlib openpyxl</code> (unter Windows bei Bedarf <code>py -m pip install …</code>).</li>\n<li><b>Ordner:</b> <code>python-projekte/produktionsbericht</code> mit <code>produktion.csv</code> und <code>bericht.py</code>.</li>\n<li><b>Skript:</b> Einlesen, <code>kennzahlen</code>, die Tabelle je Maschine und Schicht aus Lektion 6, ein Säulendiagramm aus Lektion 11.</li>\n<li><b>Ausgabe als Dateien:</b> <code>b.to_excel(\"bericht.xlsx\", index=False)</code> (braucht openpyxl) und <code>plt.savefig(\"diagramm.png\", dpi=150)</code>.</li>\n<li><b>README:</b> Was der Bericht zeigt, wie man ihn startet, und dein wichtigster Befund: Die Spätschicht an M2 hat eine fast dreimal so hohe Ausschussquote wie die Frühschicht.</li></ol>\n<p>Lade nur die erfundenen Daten hoch, keine echten Zahlen aus deinem Betrieb.</p>"
   },
   {
    "t": "quiz",
    "q": "Rückblick Stufe 2: Welche Aussagen stimmen?",
    "opts": [
     [
      "read_csv mit sep=\";\" und decimal=\",\" liest CSV aus deutschem Excel.",
      true,
      "Semikolon als Trenner, Komma als Dezimalzeichen."
     ],
     [
      "groupby entspricht GROUP BY, merge entspricht JOIN.",
      true,
      "Dein SQL-Wissen hilft dir in pandas direkt weiter."
     ],
     [
      "Eine Quote je Gruppe ist der Durchschnitt der Einzelquoten.",
      false,
      "Erst Zähler und Nenner summieren, dann teilen."
     ],
     [
      "Beim Bereinigen korrigiert man am besten direkt die Rohdatei.",
      false,
      "Die Rohdatei bleibt unverändert, das Skript dokumentiert die Schritte."
     ],
     [
      "to_csv(..., sep=\";\", decimal=\",\") erzeugt eine Datei für deutsches Excel.",
      true,
      "Mit index=False ohne Zeilennummern."
     ]
    ]
   }
  ]
 }
];

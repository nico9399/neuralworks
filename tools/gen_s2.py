#!/usr/bin/env python3
# Erzeugt data/s2.js (Stufe 2: Daten mit Python) und data/produktion.csv.
# Ausgaben mit "AUTO" werden berechnet, indem die Musterlösung mit pandas lokal läuft.
# Aufruf im Repo-Ordner: python3 gen_s2.py   (braucht pandas 3.0.2 und matplotlib lokal)
import json, sys, os, io, contextlib, tempfile, builtins
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_daten import DATEIEN

def T(h, html): return {"t": "text", "h": h, "html": html.strip()}
def C(h, task, starter, tests, hints, solution, explain, inputs=None, need=None):
    d = {"t": "code", "h": h, "task": task.strip(), "starter": starter.lstrip("\n")}
    if inputs is not None: d["inputs"] = inputs
    d["tests"] = tests
    if need: d["need"] = need
    d["hints"] = hints
    d["solution"] = solution.strip("\n")
    d["explain"] = explain
    return d
def Q(q, opts): return {"t": "quiz", "q": q, "opts": opts}
def O(*inp, out="AUTO"): return {"in": list(inp), "out": out}
def K(check, msg, *inp): return {"in": list(inp), "check": check, "msg": msg}
def N(re, msg): return {"re": re, "msg": msg}
def L(id, titel, mins, schritte): return {"id": id, "titel": titel, "min": mins, "schritte": schritte}

LESEN = 'df = pd.read_csv("produktion.csv", sep=";", decimal=",")'
LESEN_EXPL = "Liest die Produktionsdaten: Semikolon als Trenner, Komma als Dezimalzeichen."
IMPORT_EXPL = "Holt pandas unter dem üblichen Kurznamen pd."
REF = 'pd.read_csv("produktion.csv", sep=";", decimal=",")'
VORSCHAU = "<pre class=\"out\">" + "\n".join(DATEIEN["produktion.csv"].splitlines()[:4]) + "\n…</pre>"

LEK = []

# ---------------- 1 Tabellen mit pandas ----------------
LEK.append(L("s2-l1", "Tabellen mit pandas", 35, [
  T("Warum pandas?", """
<p><b>pandas</b> ist das Excel von Python. Fast jede Datenauswertung und fast jedes KI-Projekt beginnt damit, Tabellen einzulesen, zu bereinigen und zusammenzufassen. Der Vorteil gegenüber Excel: Ein Skript läuft morgen mit neuen Daten genauso, ohne dass du klicken musst, und es schafft auch Millionen Zeilen.</p>
<table class="cmp"><tr><th>Excel</th><th>pandas</th></tr>
<tr><td>Tabellenblatt</td><td><b>DataFrame</b></td></tr>
<tr><td>Spalte</td><td><b>Series</b>, z. B. <code>df["Stück"]</code></td></tr>
<tr><td><code>=SUMME(B:B)</code></td><td><code>df["Stück"].sum()</code></td></tr></table>
<pre><code>import pandas as pd
df = pd.DataFrame({"Maschine": ["M1", "M2"], "Stück": [412, 305]})
print(df)</code></pre>
<p>Beim ersten <code>import pandas</code> lädt die App das Paket einmalig nach (ca. 9 MB, am besten im WLAN).</p>"""),
  C("Erster DataFrame",
    """<p>Lege den DataFrame <code>df</code> mit den Spalten <code>Maschine</code> (M1, M2, M3) und <code>Stück</code> (412, 305, 571) an. Gib ihn aus und darunter die Gesamtstückzahl:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\n# Lege hier df an\n',
    [O(), K('list(df["Stück"]) == [412, 305, 571]', "df braucht die Spalte Stück mit 412, 305 und 571.")],
    ["Ein DataFrame entsteht aus einem Dictionary: Schlüssel sind die Spaltennamen, Werte sind Listen.",
     "df = pd.DataFrame({\"Maschine\": [\"M1\", \"M2\", \"M3\"], \"Stück\": [412, 305, 571]})",
     "Danach print(df) und print(f\"Gesamt: {df['Stück'].sum()}\")"],
    '''
import pandas as pd
df = pd.DataFrame({"Maschine": ["M1", "M2", "M3"], "Stück": [412, 305, 571]})
print(df)
print(f"Gesamt: {df['Stück'].sum()}")''',
    [IMPORT_EXPL,
     "Jeder Schlüssel wird eine Spalte, jede Liste liefert die Werte. Alle Listen müssen gleich lang sein.",
     "pandas gibt die Tabelle mit Zeilennummern (Index) ab 0 aus.",
     "df['Stück'] ist eine Spalte (Series), .sum() addiert sie. Im f-String innen einfache Anführungszeichen, weil außen doppelte stehen."],
    need=[N(r"pd\.DataFrame\(", "Lege den DataFrame mit pd.DataFrame(...) an.")]),
  T("Einen Überblick verschaffen", """
<table class="cmp"><tr><th>Befehl</th><th>liefert</th></tr>
<tr><td><code>df.head(3)</code></td><td>die ersten 3 Zeilen</td></tr>
<tr><td><code>df.shape</code></td><td>(Zeilen, Spalten)</td></tr>
<tr><td><code>len(df)</code></td><td>Anzahl Zeilen</td></tr>
<tr><td><code>df.columns</code></td><td>Spaltennamen</td></tr>
<tr><td><code>df.dtypes</code></td><td>Datentyp je Spalte</td></tr>
<tr><td><code>df["Stück"].mean()</code></td><td>Durchschnitt, ebenso <code>min()</code>, <code>max()</code>, <code>sum()</code></td></tr></table>
<p>Wichtig: Bei <code>head()</code> und <code>sum()</code> stehen Klammern, weil es Methoden sind. <code>shape</code> und <code>columns</code> sind Eigenschaften, da stehen keine.</p>"""),
  C("Kennzahlen einer Woche",
    """<p>Werte die Stückzahlen der Woche aus. Gib Anzahl der Tage, Summe, Durchschnitt mit 1 Nachkommastelle und den besten Tag aus:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\nwoche = pd.DataFrame({"Tag": ["Mo", "Di", "Mi", "Do", "Fr"], "Stück": [1210, 1185, 1302, 1150, 1248]})\n# Kennzahlen ausgeben\n',
    [O()],
    ["Die Anzahl liefert len(woche), die Summe woche[\"Stück\"].sum().",
     "Durchschnitt: woche[\"Stück\"].mean(), formatiert mit :.1f",
     "Bester Tag: woche[\"Stück\"].max()"],
    '''
import pandas as pd
woche = pd.DataFrame({"Tag": ["Mo", "Di", "Mi", "Do", "Fr"], "Stück": [1210, 1185, 1302, 1150, 1248]})
print(f"Tage: {len(woche)}")
print(f"Summe: {woche['Stück'].sum()}")
print(f"Schnitt: {woche['Stück'].mean():.1f}")
print(f"Bester Tag: {woche['Stück'].max()}")''',
    [IMPORT_EXPL, "Der DataFrame mit zwei Spalten.", "len() zählt die Zeilen.", "Summe der Spalte Stück.",
     "mean() ist der Durchschnitt, :.1f zeigt eine Nachkommastelle.", "max() liefert den größten Wert."],
    need=[N(r"\.mean\(\)", "Nutze .mean() für den Durchschnitt."), N(r"\.max\(\)", "Nutze .max() für den besten Tag.")]),
  Q("Welche Aussagen zu pandas stimmen?", [
    ["Ein DataFrame ist eine Tabelle, eine einzelne Spalte daraus ist eine Series.", True, "df[\"Stück\"] liefert eine Series."],
    ["df.shape liefert die Anzahl der Zeilen und Spalten.", True, "Zum Beispiel (24, 7)."],
    ["df[\"Stück\"].sum() addiert alle Werte der Spalte Stück.", True, "Wie =SUMME() in Excel."],
    ["Hinter df.shape müssen immer Klammern stehen: df.shape().", False, "shape ist eine Eigenschaft, keine Methode. df.shape() führt zu einem Fehler."],
    ["pandas ist schon in Python eingebaut, wie math und datetime.", False, "pandas ist ein Zusatzpaket. Auf dem PC installierst du es mit pip install pandas."]])
]))

# ---------------- 2 CSV einlesen ----------------
LEK.append(L("s2-l2", "CSV-Dateien einlesen", 30, [
  T("Daten aus Excel holen", f"""
<p>Im Übungsordner der App liegen ab jetzt drei erfundene Dateien: <code>produktion.csv</code> (24 Schichten an 3 Maschinen), <code>maschinen.csv</code> und <code>rohdaten.csv</code>. So beginnt <code>produktion.csv</code>:</p>{VORSCHAU}
<p>Deutsches Excel speichert CSV mit Semikolon und Dezimalkomma. Das sagst du pandas beim Einlesen:</p>
<pre><code>df = pd.read_csv("produktion.csv", sep=";", decimal=",")</code></pre>
<p>Ohne <code>sep=";"</code> landet jede Zeile in einer einzigen Spalte. Ohne <code>decimal=","</code> bleibt 7,5 ein Text, mit dem man nicht rechnen kann. Dateien mit Umlauten liest du am PC notfalls mit <code>encoding="utf-8"</code> oder <code>encoding="cp1252"</code> (ältere Windows-Exporte).</p>"""),
  C("Einlesen reparieren",
    """<p>Das Programm liest die Datei falsch ein. Klick auf <b>Ausführen</b> und schau dir die Spaltenzahl an. Repariere dann das Einlesen:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\ndf = pd.read_csv("produktion.csv")\nprint(f"Zeilen: {df.shape[0]}")\nprint(f"Spalten: {df.shape[1]}")\nprint(f"Laufzeit gesamt: {df[\'Laufzeit\'].sum()} h")\n',
    [O(), K(f'df["Laufzeit"].sum() == {REF}["Laufzeit"].sum()', "Die Laufzeit muss als Zahl eingelesen werden. Denk an decimal=\",\".")],
    ["Ohne Trennzeichen sieht pandas nur eine Spalte, deshalb gibt es auch die Spalte Laufzeit nicht.",
     "Ergänze sep=\";\" in read_csv.",
     "Damit 7,5 eine Zahl wird, brauchst du zusätzlich decimal=\",\"."],
    f'''
import pandas as pd
{LESEN}
print(f"Zeilen: {{df.shape[0]}}")
print(f"Spalten: {{df.shape[1]}}")
print(f"Laufzeit gesamt: {{df['Laufzeit'].sum()}} h")''',
    [IMPORT_EXPL, LESEN_EXPL, "shape[0] ist die Zeilenzahl.", "shape[1] ist die Spaltenzahl.",
     "Weil Laufzeit jetzt eine Kommazahl ist, kann sum() rechnen."],
    need=[N(r"sep\s*=\s*[\"'];[\"']", "Gib das Trennzeichen mit sep=\";\" an.")]),
  C("Erster Blick auf die Daten",
    """<p>Lies <code>produktion.csv</code> ein. Gib die Spaltennamen als Liste aus, dann die Gesamtstückzahl und den durchschnittlichen Ausschuss pro Schicht mit 1 Nachkommastelle:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\n# Einlesen und auswerten\n',
    [O()],
    ["Einlesen wie in der letzten Übung: pd.read_csv(\"produktion.csv\", sep=\";\", decimal=\",\")",
     "Die Spaltennamen als Liste: list(df.columns)",
     "Durchschnitt: df[\"Ausschuss\"].mean() mit :.1f"],
    f'''
import pandas as pd
{LESEN}
print(list(df.columns))
print(f"Stück gesamt: {{df['Stück'].sum()}}")
print(f"Ausschuss je Schicht: {{df['Ausschuss'].mean():.1f}}")''',
    [IMPORT_EXPL, LESEN_EXPL, "df.columns enthält die Spaltennamen, list() macht eine normale Liste daraus.",
     "Summe aller 24 Schichten.", "Mittelwert der Spalte Ausschuss."],
    need=[N(r"read_csv\(", "Lies die Datei mit pd.read_csv() ein.")]),
  Q("Welche Aussagen zum Einlesen stimmen?", [
    ["CSV aus deutschem Excel braucht beim Einlesen meist sep=\";\".", True, "Deutsches Excel trennt Spalten mit Semikolon."],
    ["Mit decimal=\",\" wird 7,5 als Zahl 7.5 eingelesen.", True, "Sonst bleibt der Wert ein Text."],
    ["read_csv verändert die CSV-Datei auf der Festplatte.", False, "Die Datei wird nur gelesen. Alle Änderungen passieren im DataFrame im Speicher."],
    ["df.shape[0] liefert die Anzahl der Zeilen.", True, "shape ist (Zeilen, Spalten), Index 0 sind die Zeilen."],
    ["Fehlt sep=\";\", meldet pandas immer einen Fehler.", False, "pandas liest dann ohne Fehler, aber alles landet in einer einzigen Spalte. Darum lohnt der Blick auf shape."]])
]))

# ---------------- 3 Filtern ----------------
LEK.append(L("s2-l3", "Spalten auswählen und filtern", 35, [
  T("Wie WHERE in SQL", """
<p>Du kennst SQL. pandas kann dasselbe, nur mit anderer Schreibweise:</p>
<table class="cmp"><tr><th>SQL</th><th>pandas</th></tr>
<tr><td><code>SELECT Datum, Stück</code></td><td><code>df[["Datum", "Stück"]]</code></td></tr>
<tr><td><code>WHERE Maschine = 'M2'</code></td><td><code>df[df["Maschine"] == "M2"]</code></td></tr>
<tr><td><code>WHERE a AND b</code></td><td><code>df[(a) &amp; (b)]</code></td></tr>
<tr><td><code>WHERE a OR b</code></td><td><code>df[(a) | (b)]</code></td></tr>
<tr><td><code>WHERE x IN ('M1','M3')</code></td><td><code>df[df["Maschine"].isin(["M1", "M3"])]</code></td></tr></table>
<p><code>df["Maschine"] == "M2"</code> liefert für jede Zeile True oder False. Steckt man das in <code>df[...]</code>, bleiben nur die Zeilen mit True übrig.</p>
<p>Wichtig: In pandas heißt es <code>&amp;</code> und <code>|</code> statt <code>and</code> und <code>or</code>, und jede Bedingung braucht eigene Klammern.</p>
<p><code>print(tabelle.to_string(index=False))</code> gibt eine Tabelle ohne Zeilennummern aus.</p>"""),
  C("Nur Maschine M2",
    """<p>Filtere alle Schichten der Maschine M2 in den DataFrame <code>m2</code>. Gib die Anzahl der Schichten und die Stückzahl aus:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\n' + LESEN + '\n# Filtere hier m2\n',
    [O(), K(f'len(m2) == 8 and set(m2["Maschine"]) == {{"M2"}}', "m2 sollte genau die 8 Zeilen der Maschine M2 enthalten.")],
    ["Die Bedingung lautet df[\"Maschine\"] == \"M2\".",
     "m2 = df[df[\"Maschine\"] == \"M2\"]",
     "Ausgabe: len(m2) und m2[\"Stück\"].sum()"],
    f'''
import pandas as pd
{LESEN}
m2 = df[df["Maschine"] == "M2"]
print(f"Schichten: {{len(m2)}}")
print(f"Stück: {{m2['Stück'].sum()}}")''',
    [IMPORT_EXPL, LESEN_EXPL, "Die Bedingung liefert True/False je Zeile, df[...] behält nur die True-Zeilen.",
     "len() zählt die gefilterten Zeilen.", "Summe nur über M2."],
    need=[N(r"==\s*[\"']M2[\"']", "Filtere mit == \"M2\".")]),
  C("Problemschichten finden",
    """<p>Finde alle <b>Spätschichten</b> mit <b>mehr als 15</b> Ausschussteilen. Gib nur Datum, Maschine und Ausschuss aus, ohne Zeilennummern:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\n' + LESEN + '\n# Filtere mit zwei Bedingungen\n',
    [O()],
    ["Zwei Bedingungen: df[\"Schicht\"] == \"Spät\" und df[\"Ausschuss\"] > 15",
     "Verknüpft mit &, jede Bedingung in eigenen Klammern: df[(...) & (...)]",
     "Spalten wählen und ausgeben: print(problem[[\"Datum\", \"Maschine\", \"Ausschuss\"]].to_string(index=False))"],
    f'''
import pandas as pd
{LESEN}
problem = df[(df["Schicht"] == "Spät") & (df["Ausschuss"] > 15)]
print(problem[["Datum", "Maschine", "Ausschuss"]].to_string(index=False))''',
    [IMPORT_EXPL, LESEN_EXPL, "Beide Bedingungen müssen stimmen, darum &. Die Klammern sind Pflicht.",
     "Doppelte eckige Klammern: außen die Auswahl, innen die Liste der Spalten. to_string(index=False) lässt die Zeilennummern weg."],
    need=[N(r"&", "Verknüpfe die beiden Bedingungen mit &.")]),
  Q("Welche Aussagen zum Filtern stimmen?", [
    ["df[df[\"Stück\"] > 400] behält nur Zeilen mit mehr als 400 Stück.", True, "Die Bedingung wählt die Zeilen aus."],
    ["Zwei Bedingungen verknüpft man in pandas mit and.", False, "In pandas nimmt man & (und) bzw. | (oder), jeweils mit Klammern um jede Bedingung."],
    ["df[[\"Datum\", \"Stück\"]] wählt zwei Spalten aus.", True, "Innen steht die Liste der Spalten, wie SELECT in SQL."],
    ["Nach dem Filtern ist die CSV-Datei kleiner geworden.", False, "Nur der neue DataFrame ist kleiner. Die Datei und auch df bleiben unverändert."],
    ["isin([\"M1\", \"M3\"]) entspricht IN ('M1', 'M3') in SQL.", True, "Es prüft, ob der Wert in der Liste vorkommt."]])
]))

# ---------------- 4 Rechnen ----------------
LEK.append(L("s2-l4", "Mit Spalten rechnen", 30, [
  T("Formeln ohne Schleife", """
<p>In Excel schreibst du eine Formel und ziehst sie nach unten. In pandas rechnest du mit ganzen Spalten auf einmal, eine Schleife ist nicht nötig:</p>
<pre><code>df["Gut"] = df["Stück"] - df["Ausschuss"]
df["Quote"] = (df["Ausschuss"] / df["Stück"] * 100).round(2)</code></pre>
<p>Die neue Spalte entsteht durch die Zuweisung. <code>.round(2)</code> rundet jede Zeile auf 2 Stellen.</p>
<p>Das ist nicht nur kürzer, sondern bei großen Tabellen auch viel schneller als eine for-Schleife.</p>"""),
  C("Gutteile und Quote",
    """<p>Lege die Spalten <code>Gut</code> (Stück minus Ausschuss) und <code>Quote</code> (Ausschuss in Prozent vom Stück, auf 2 Stellen gerundet) an. Gib aus:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\n' + LESEN + '\n# Neue Spalten anlegen\n\nprint(f"Gutteile: {df[\'Gut\'].sum()}")\nprint(f"Höchste Quote: {df[\'Quote\'].max()} %")\n',
    [O(), K(f'(df["Gut"] == df["Stück"] - df["Ausschuss"]).all()', "Die Spalte Gut sollte Stück minus Ausschuss sein.")],
    ["Neue Spalte: df[\"Gut\"] = df[\"Stück\"] - df[\"Ausschuss\"]",
     "Quote: Ausschuss geteilt durch Stück mal 100.",
     "df[\"Quote\"] = (df[\"Ausschuss\"] / df[\"Stück\"] * 100).round(2)"],
    f'''
import pandas as pd
{LESEN}
df["Gut"] = df["Stück"] - df["Ausschuss"]
df["Quote"] = (df["Ausschuss"] / df["Stück"] * 100).round(2)
print(f"Gutteile: {{df['Gut'].sum()}}")
print(f"Höchste Quote: {{df['Quote'].max()}} %")''',
    [IMPORT_EXPL, LESEN_EXPL, "Zieht in jeder Zeile den Ausschuss vom Stück ab und speichert das Ergebnis als neue Spalte.",
     "Die Klammer berechnet die Quote für alle Zeilen, round(2) rundet jede auf 2 Stellen.",
     "Summe der neuen Spalte.", "Größter Wert der Quote."]),
  C("Stück pro Stunde",
    """<p>Berechne für jede Schicht die Stück pro Stunde Laufzeit (auf 1 Stelle gerundet) in der Spalte <code>Pro_h</code>. Gib den Durchschnitt und die Anzahl der Schichten unter 45 Stück/h aus:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\n' + LESEN + '\n# Pro_h berechnen und auswerten\n',
    [O(), K(f'"Pro_h" in df.columns', "Lege die Spalte Pro_h an.")],
    ["df[\"Pro_h\"] = (df[\"Stück\"] / df[\"Laufzeit\"]).round(1)",
     "Durchschnitt mit df[\"Pro_h\"].mean() und :.1f",
     "Schichten unter 45: len(df[df[\"Pro_h\"] < 45])"],
    f'''
import pandas as pd
{LESEN}
df["Pro_h"] = (df["Stück"] / df["Laufzeit"]).round(1)
print(f"Schnitt: {{df['Pro_h'].mean():.1f}} Stück/h")
langsam = df[df["Pro_h"] < 45]
print(f"Unter 45 Stück/h: {{len(langsam)}}")''',
    [IMPORT_EXPL, LESEN_EXPL, "Teilt Stück durch Laufzeit, Zeile für Zeile.", "Mittelwert der neuen Spalte.",
     "Filter aus der letzten Lektion.", "Anzahl der langsamen Schichten. Das sind alle Schichten von M2, die Fräse ist einfach langsamer."]),
  Q("Welche Aussagen zum Rechnen mit Spalten stimmen?", [
    ["df[\"Gut\"] = df[\"Stück\"] - df[\"Ausschuss\"] rechnet für jede Zeile.", True, "pandas rechnet Spalte gegen Spalte, Zeile für Zeile."],
    ["Für eine neue Spalte braucht man eine for-Schleife über alle Zeilen.", False, "Die Zuweisung an df[\"Name\"] reicht. Das ist kürzer und schneller."],
    ["(df[\"Stück\"] / df[\"Laufzeit\"]).round(1) rundet jedes Ergebnis auf 1 Stelle.", True, "round wirkt auf jede Zeile."],
    ["Eine neue Spalte wird automatisch auch in die CSV-Datei geschrieben.", False, "Sie existiert nur im DataFrame. Speichern geht mit to_csv."],
    ["Mit df[\"Stück\"] * 2 entsteht eine Series mit den doppelten Werten.", True, "Eine Zahl wirkt auf jede Zeile der Spalte."]])
]))

# ---------------- 5 Sortieren ----------------
LEK.append(L("s2-l5", "Sortieren und Rangfolgen", 25, [
  T("ORDER BY in pandas", """
<pre><code>top = df.sort_values("Stück", ascending=False).head(3)</code></pre>
<p><code>sort_values</code> sortiert nach einer Spalte, <code>ascending=False</code> heißt absteigend (größte zuerst). <code>head(3)</code> nimmt die ersten 3, wie <code>LIMIT 3</code> in SQL.</p>
<p>Eine einzelne Zeile holst du mit <code>.iloc</code> über ihre Position: <code>top.iloc[0]</code> ist die erste Zeile. Daraus liest du Werte wie aus einem Dictionary: <code>top.iloc[0]["Maschine"]</code>.</p>
<p>Nach mehreren Spalten sortierst du mit einer Liste: <code>df.sort_values(["Maschine", "Stück"])</code>.</p>"""),
  C("Die 3 besten Schichten",
    """<p>Gib die 3 Schichten mit den meisten Stück aus, mit Datum, Schicht, Maschine und Stück, ohne Zeilennummern:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\n' + LESEN + '\n# Sortieren und die besten 3 ausgeben\n',
    [O()],
    ["Absteigend sortieren: df.sort_values(\"Stück\", ascending=False)",
     "Die ersten 3: .head(3)",
     "Ausgabe: print(top[[\"Datum\", \"Schicht\", \"Maschine\", \"Stück\"]].to_string(index=False))"],
    f'''
import pandas as pd
{LESEN}
top = df.sort_values("Stück", ascending=False).head(3)
print(top[["Datum", "Schicht", "Maschine", "Stück"]].to_string(index=False))''',
    [IMPORT_EXPL, LESEN_EXPL, "Sortiert absteigend und nimmt die ersten 3 Zeilen.", "Vier Spalten, ohne Zeilennummern."],
    need=[N(r"sort_values\(|nlargest\(", "Sortiere mit sort_values().")]),
  C("Die schlechteste Schicht",
    """<p>Berechne die Ausschussquote in Prozent (auf 2 Stellen) und finde die Schicht mit der höchsten Quote. Gib sie so aus:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\n' + LESEN + '\ndf["Quote"] = (df["Ausschuss"] / df["Stück"] * 100).round(2)\n# Schlechteste Schicht finden\n',
    [O()],
    ["Sortiere absteigend nach Quote: df.sort_values(\"Quote\", ascending=False)",
     "Die erste Zeile: schlecht = ....iloc[0]",
     "Werte lesen: schlecht[\"Datum\"], schlecht[\"Schicht\"], schlecht[\"Maschine\"], schlecht[\"Quote\"]"],
    f'''
import pandas as pd
{LESEN}
df["Quote"] = (df["Ausschuss"] / df["Stück"] * 100).round(2)
schlecht = df.sort_values("Quote", ascending=False).iloc[0]
print(f"Schlechteste Schicht: {{schlecht['Datum']}} {{schlecht['Schicht']}} {{schlecht['Maschine']}} ({{schlecht['Quote']}} %)")''',
    [IMPORT_EXPL, LESEN_EXPL, "Quote je Schicht.", "Sortiert absteigend, iloc[0] nimmt die erste Zeile.",
     "Aus der Zeile liest du die Werte über die Spaltennamen."],
    need=[N(r"\.iloc\[0\]", "Hol die erste Zeile mit .iloc[0].")]),
  Q("Welche Aussagen zum Sortieren stimmen?", [
    ["sort_values(\"Stück\") sortiert ohne weitere Angabe aufsteigend.", True, "Kleinste zuerst. Absteigend geht mit ascending=False."],
    ["head(3) liefert die 3 größten Werte, egal wie sortiert ist.", False, "head nimmt einfach die ersten 3 Zeilen. Darum vorher absteigend sortieren."],
    ["iloc[0] liefert die erste Zeile nach Position.", True, "iloc zählt wie Listen ab 0."],
    ["sort_values ändert df dauerhaft, auch ohne Zuweisung.", False, "Es liefert einen neuen DataFrame. Ohne Zuweisung bleibt df unverändert."],
    ["Mit einer Liste von Spalten lässt sich nach mehreren Spalten sortieren.", True, "Zum Beispiel sort_values([\"Maschine\", \"Stück\"])."]])
]))

# ---------------- 6 Gruppieren ----------------
LEK.append(L("s2-l6", "Gruppieren wie eine Pivot-Tabelle", 35, [
  T("groupby", """
<p>Eine Pivot-Tabelle fasst zusammen, zum Beispiel Stück je Maschine. In pandas heißt das <code>groupby</code>, in SQL <code>GROUP BY</code>:</p>
<pre><code>je_maschine = df.groupby("Maschine")["Stück"].sum()</code></pre>
<p>Lies es so: Gruppiere nach Maschine, nimm die Spalte Stück und bilde die Summe. Das Ergebnis ist eine Series mit der Maschine als Index. Mit <code>.items()</code> gehst du sie wie ein Dictionary durch.</p>
<table class="cmp"><tr><th>Ziel</th><th>pandas</th></tr>
<tr><td>mehrere Spalten summieren</td><td><code>df.groupby("Maschine")[["Stück", "Ausschuss"]].sum()</code></td></tr>
<tr><td>nach zwei Merkmalen</td><td><code>df.groupby(["Maschine", "Schicht"])</code></td></tr>
<tr><td>andere Kennzahl</td><td><code>.mean()</code>, <code>.max()</code>, <code>.count()</code></td></tr>
<tr><td>klassische Pivot-Tabelle</td><td><code>df.pivot_table(index="Maschine", columns="Schicht", values="Stück", aggfunc="sum")</code></td></tr></table>"""),
  C("Stück je Maschine",
    """<p>Berechne die Stückzahl je Maschine in der Variable <code>je_maschine</code> und gib sie zeilenweise aus:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\n' + LESEN + '\n# Gruppieren und ausgeben\n',
    [O(), K(f'je_maschine.to_dict() == {REF}.groupby("Maschine")["Stück"].sum().to_dict()', "je_maschine sollte die Stückzahl je Maschine enthalten.")],
    ["je_maschine = df.groupby(\"Maschine\")[\"Stück\"].sum()",
     "Mit for m, wert in je_maschine.items(): gehst du jede Maschine durch.",
     "Im Block: print(f\"{m}: {wert}\")"],
    f'''
import pandas as pd
{LESEN}
je_maschine = df.groupby("Maschine")["Stück"].sum()
for m, wert in je_maschine.items():
    print(f"{{m}}: {{wert}}")''',
    [IMPORT_EXPL, LESEN_EXPL, "Gruppiert nach Maschine und summiert die Spalte Stück.",
     "items() liefert Paare aus Index (Maschine) und Wert.", "Eine Zeile je Maschine."],
    need=[N(r"groupby\(", "Nutze groupby().")]),
  C("Wo entsteht der Ausschuss?",
    """<p>Fasse Stück und Ausschuss je Maschine und Schicht zusammen und berechne daraus die Quote in Prozent (2 Stellen). Gib die Quote aus. Siehst du, wo das Problem liegt?</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\n' + LESEN + '\n# Nach Maschine und Schicht gruppieren\n',
    [O()],
    ["g = df.groupby([\"Maschine\", \"Schicht\"])[[\"Stück\", \"Ausschuss\"]].sum()",
     "Neue Spalte in g: g[\"Quote\"] = (g[\"Ausschuss\"] / g[\"Stück\"] * 100).round(2)",
     "Ausgabe: print(g[\"Quote\"].to_string())"],
    f'''
import pandas as pd
{LESEN}
g = df.groupby(["Maschine", "Schicht"])[["Stück", "Ausschuss"]].sum()
g["Quote"] = (g["Ausschuss"] / g["Stück"] * 100).round(2)
print(g["Quote"].to_string())''',
    [IMPORT_EXPL, LESEN_EXPL, "Gruppiert nach zwei Merkmalen und summiert beide Spalten.",
     "Wichtig: erst summieren, dann die Quote berechnen. Ein Durchschnitt der Einzelquoten wäre ungenauer.",
     "Ausgabe als Text. M2 in der Spätschicht fällt deutlich auf."],
    need=[N(r"groupby\(\s*\[", "Gruppiere nach einer Liste: groupby([\"Maschine\", \"Schicht\"]).")]),
  Q("Welche Aussagen zu groupby stimmen?", [
    ["df.groupby(\"Maschine\")[\"Stück\"].sum() entspricht GROUP BY Maschine mit SUM(Stück).", True, "Genau das macht die Zeile."],
    ["Das Ergebnis von groupby hat die Gruppen als Index.", True, "Darum liefert items() Paare aus Gruppe und Wert."],
    ["Eine Quote je Gruppe berechnet man am besten als Durchschnitt der Einzelquoten.", False, "Besser erst Stück und Ausschuss summieren und dann teilen, sonst zählen kleine Schichten zu stark."],
    ["groupby funktioniert nur mit einer einzigen Spalte.", False, "Mit einer Liste geht es nach mehreren Spalten."],
    ["pivot_table erzeugt eine Kreuztabelle wie in Excel.", True, "index für Zeilen, columns für Spalten, values und aggfunc für den Inhalt."]])
]))

# ---------------- 7 Bereinigen ----------------
ROH_VORSCHAU = "<pre class=\"out\">" + DATEIEN["rohdaten.csv"].rstrip() + "</pre>"
LEK.append(L("s2-l7", "Daten bereinigen", 40, [
  T("Echte Daten sind unordentlich", f"""
<p>In der Praxis geht oft die meiste Zeit fürs Aufräumen drauf. <code>rohdaten.csv</code> zeigt typische Probleme: Leerzeichen, Kleinschreibung, „n/a“ statt Zahl, leere Felder, eine doppelte Zeile und eine negative Stückzahl.</p>{ROH_VORSCHAU}
<table class="cmp"><tr><th>Problem</th><th>Lösung</th></tr>
<tr><td>Leerzeichen, Schreibweise</td><td><code>df["Maschine"].str.strip().str.upper()</code></td></tr>
<tr><td>Text statt Zahl</td><td><code>pd.to_numeric(df["Stück"], errors="coerce")</code> macht daraus eine leere Zelle (NaN)</td></tr>
<tr><td>leere Zellen zählen</td><td><code>df["Ausschuss"].isna().sum()</code></td></tr>
<tr><td>leere Zellen füllen</td><td><code>df["Ausschuss"].fillna(0)</code></td></tr>
<tr><td>Zeilen mit Lücken entfernen</td><td><code>df.dropna(subset=["Stück"])</code></td></tr>
<tr><td>doppelte Zeilen</td><td><code>df.drop_duplicates()</code></td></tr></table>
<p>Wichtige Regel: Die Rohdatei nie verändern. Das Skript dokumentiert jeden Schritt und lässt sich jederzeit wiederholen.</p>"""),
  C("Maschinennamen und Dubletten",
    """<p>Lies <code>rohdaten.csv</code> ein. Vereinheitliche die Maschinennamen (ohne Leerzeichen, großgeschrieben) und entferne doppelte Zeilen. Gib dann die Anzahl je Maschine und die Zeilenzahl aus:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\nr = pd.read_csv("rohdaten.csv", sep=";")\n# Bereinigen\n\nprint(r["Maschine"].value_counts().sort_index().to_string())\nprint(f"Zeilen: {len(r)}")\n',
    [O(), K('sorted(r["Maschine"].unique()) == ["M1", "M2", "M3"]', "Nach dem Bereinigen sollte es nur noch M1, M2 und M3 geben.")],
    ["Spalte überschreiben: r[\"Maschine\"] = r[\"Maschine\"].str.strip().str.upper()",
     "Doppelte Zeilen entfernen: r = r.drop_duplicates()",
     "Die Reihenfolge zählt: Erst die Namen vereinheitlichen, dann sind auch Dubletten mit verschiedener Schreibweise gleich."],
    '''
import pandas as pd
r = pd.read_csv("rohdaten.csv", sep=";")
r["Maschine"] = r["Maschine"].str.strip().str.upper()
r = r.drop_duplicates()
print(r["Maschine"].value_counts().sort_index().to_string())
print(f"Zeilen: {len(r)}")''',
    [IMPORT_EXPL, "Die Rohdaten. Hier gibt es keine Kommazahlen, darum fehlt decimal.",
     ".str wendet Textmethoden auf jede Zeile an: Leerzeichen weg, dann großschreiben.",
     "Entfernt Zeilen, die in allen Spalten gleich sind. Die Zuweisung an r ist nötig.",
     "value_counts() zählt, wie oft jede Maschine vorkommt, sort_index() sortiert nach Name.",
     "Aus 8 Zeilen werden 7."],
    need=[N(r"\.str\.strip\(\)", "Entferne die Leerzeichen mit .str.strip()."), N(r"drop_duplicates\(", "Entferne Dubletten mit drop_duplicates().")]),
  C("Zahlen bereinigen",
    """<p>Mach die Rohdaten auswertbar: Namen vereinheitlichen und Dubletten entfernen wie eben, dann „n/a“ in Stück zu einer Lücke machen, leeren Ausschuss mit 0 füllen und Zeilen ohne Stück oder mit negativem Stück entfernen.</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\nr = pd.read_csv("rohdaten.csv", sep=";")\nr["Maschine"] = r["Maschine"].str.strip().str.upper()\nr = r.drop_duplicates()\n# Zahlen bereinigen\n\nprint(f"Gültige Zeilen: {len(r)}")\nprint(f"Stück: {int(r[\'Stück\'].sum())}")\nprint(f"Ausschuss: {int(r[\'Ausschuss\'].sum())}")\n',
    [O(), K('r["Stück"].min() >= 0 and r["Ausschuss"].isna().sum() == 0', "Am Ende darf es keine negativen Stückzahlen und keinen leeren Ausschuss mehr geben.")],
    ["Text zu Zahl: r[\"Stück\"] = pd.to_numeric(r[\"Stück\"], errors=\"coerce\")",
     "Lücken füllen: r[\"Ausschuss\"] = r[\"Ausschuss\"].fillna(0)",
     "Filtern: r = r[r[\"Stück\"] >= 0]. Lücken (NaN) fallen dabei automatisch raus, weil NaN >= 0 falsch ist."],
    '''
import pandas as pd
r = pd.read_csv("rohdaten.csv", sep=";")
r["Maschine"] = r["Maschine"].str.strip().str.upper()
r = r.drop_duplicates()
r["Stück"] = pd.to_numeric(r["Stück"], errors="coerce")
r["Ausschuss"] = r["Ausschuss"].fillna(0)
r = r[r["Stück"] >= 0]
print(f"Gültige Zeilen: {len(r)}")
print(f"Stück: {int(r['Stück'].sum())}")
print(f"Ausschuss: {int(r['Ausschuss'].sum())}")''',
    [IMPORT_EXPL, "Rohdaten lesen.", "Namen vereinheitlichen.", "Dubletten entfernen.",
     "errors=\"coerce\" macht aus „n/a“ eine Lücke (NaN) statt eines Fehlers.",
     "Leere Ausschuss-Felder werden 0.",
     "Behält nur Zeilen mit Stück ab 0. Die negative Zeile und die Lücke fallen raus.",
     "5 Zeilen bleiben übrig.", "int() zeigt die Summe ohne .0.", "Ebenso für den Ausschuss."],
    need=[N(r"to_numeric\(", "Wandle Stück mit pd.to_numeric(..., errors=\"coerce\") um."), N(r"fillna\(", "Fülle leeren Ausschuss mit fillna(0).")]),
  Q("Welche Aussagen zum Bereinigen stimmen?", [
    ["pd.to_numeric(..., errors=\"coerce\") macht aus nicht lesbaren Werten Lücken.", True, "Statt abzubrechen wird der Wert NaN."],
    ["Man sollte die Rohdatei direkt korrigieren, damit das Skript einfacher wird.", False, "Die Rohdatei bleibt unverändert. Das Skript dokumentiert die Schritte und ist wiederholbar."],
    ["drop_duplicates() entfernt Zeilen, die in allen Spalten gleich sind.", True, "Das ist die Standardeinstellung."],
    ["\" m2 \".strip().upper() und \"M2\" sind danach gleich.", True, "Leerzeichen weg, großgeschrieben: \"M2\"."],
    ["fillna(0) löscht alle Zeilen mit leeren Zellen.", False, "fillna füllt Lücken mit einem Wert. Löschen geht mit dropna."]])
]))

# ---------------- 8 Datum ----------------
LEK.append(L("s2-l8", "Datum und Zeit", 30, [
  T("Datumsspalten", """
<p>Nach dem Einlesen ist „01.12.2026“ nur ein Text. Erst als Datum kannst du nach Wochentag auswerten oder Zeiträume berechnen:</p>
<pre><code>df["Datum"] = pd.to_datetime(df["Datum"], format="%d.%m.%Y")</code></pre>
<p>Die Platzhalter kennst du aus Stufe 1: <code>%d</code> Tag, <code>%m</code> Monat, <code>%Y</code> Jahr mit 4 Stellen. Über <code>.dt</code> kommst du an die Teile:</p>
<table class="cmp"><tr><th>Ausdruck</th><th>liefert</th></tr>
<tr><td><code>df["Datum"].dt.dayofweek</code></td><td>Wochentag als Zahl, Montag = 0</td></tr>
<tr><td><code>df["Datum"].dt.month</code></td><td>Monat</td></tr>
<tr><td><code>df["Datum"].dt.strftime("%d.%m.")</code></td><td>wieder als Text, z. B. 01.12.</td></tr>
<tr><td><code>df["Datum"].max() - df["Datum"].min()</code></td><td>Zeitspanne, <code>.days</code> gibt die Tage</td></tr></table>
<p>Mit <code>.map(funktion)</code> wendest du eine eigene Funktion auf jeden Wert einer Spalte an.</p>"""),
  C("Stück je Wochentag",
    """<p>Wandle das Datum um und lege die Spalte <code>Tag</code> mit dem Kürzel des Wochentags an (Mo, Di, …). Gib die Stückzahl je Tag in zeitlicher Reihenfolge aus:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\n' + LESEN + '\nKUERZEL = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]\ndef kurz(nr):\n    return KUERZEL[nr]\n# Datum umwandeln, Tag anlegen, gruppieren\n',
    [O(), K('str(df["Datum"].dtype).startswith("datetime")', "Wandle die Spalte Datum mit pd.to_datetime um.")],
    ["Umwandeln: df[\"Datum\"] = pd.to_datetime(df[\"Datum\"], format=\"%d.%m.%Y\")",
     "Wochentag: df[\"Tag\"] = df[\"Datum\"].dt.dayofweek.map(kurz)",
     "Gruppieren ohne alphabetisch zu sortieren: df.groupby(\"Tag\", sort=False)[\"Stück\"].sum(), dann mit items() ausgeben."],
    f'''
import pandas as pd
{LESEN}
KUERZEL = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]
def kurz(nr):
    return KUERZEL[nr]
df["Datum"] = pd.to_datetime(df["Datum"], format="%d.%m.%Y")
df["Tag"] = df["Datum"].dt.dayofweek.map(kurz)
for tag, stueck in df.groupby("Tag", sort=False)["Stück"].sum().items():
    print(f"{{tag}}: {{stueck}}")''',
    [IMPORT_EXPL, LESEN_EXPL, "Die Kürzel, Montag steht an Position 0.", "Eine kleine Funktion aus Stufe 1.",
     "Gibt zur Zahl das Kürzel zurück.", "Aus Text wird ein echtes Datum.",
     "dayofweek liefert 0 bis 6, map wendet kurz auf jeden Wert an.",
     "sort=False behält die Reihenfolge, in der die Tage vorkommen, statt alphabetisch zu sortieren.",
     "Der 1.12.2026 ist ein Dienstag."],
    need=[N(r"to_datetime\(", "Wandle das Datum mit pd.to_datetime() um."), N(r"\.dt\.", "Nutze .dt für den Wochentag.")]),
  C("Zeitraum der Daten",
    """<p>Gib aus, von wann bis wann die Daten reichen und wie viele Kalendertage das sind (erster und letzter Tag zählen mit):</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\n' + LESEN + '\ndf["Datum"] = pd.to_datetime(df["Datum"], format="%d.%m.%Y")\n# Zeitraum ausgeben\n',
    [O()],
    ["Erster und letzter Tag: erster = df[\"Datum\"].min() und letzter = df[\"Datum\"].max()",
     "Als Text: erster.strftime(\"%d.%m.%Y\")",
     "Tage: (letzter - erster).days + 1"],
    f'''
import pandas as pd
{LESEN}
df["Datum"] = pd.to_datetime(df["Datum"], format="%d.%m.%Y")
erster = df["Datum"].min()
letzter = df["Datum"].max()
print(f"Von {{erster.strftime('%d.%m.%Y')}} bis {{letzter.strftime('%d.%m.%Y')}}")
print(f"Tage: {{(letzter - erster).days + 1}}")''',
    [IMPORT_EXPL, LESEN_EXPL, "Text wird Datum.", "Frühestes Datum.", "Spätestes Datum.",
     "strftime macht aus dem Datum wieder einen Text im deutschen Format.",
     "Die Differenz ist eine Zeitspanne, .days die Tage. Plus 1, weil beide Ränder mitzählen."],
    need=[N(r"\.days", "Berechne die Tage mit (letzter - erster).days.")]),
  Q("Welche Aussagen zu Datumswerten stimmen?", [
    ["Nach read_csv ist eine Datumsspalte meist noch Text.", True, "Erst pd.to_datetime macht ein echtes Datum daraus."],
    ["format=\"%d.%m.%Y\" passt zu 01.12.2026.", True, "Tag, Monat, vierstelliges Jahr, getrennt durch Punkte."],
    ["dt.dayofweek liefert für Montag den Wert 1.", False, "Montag ist 0, Sonntag 6."],
    ["Die Differenz zweier Datumswerte ist eine Zeitspanne mit .days.", True, "Zum Beispiel (letzter - erster).days."],
    ["groupby sortiert die Gruppen standardmäßig nach zeitlicher Reihenfolge.", False, "Standard ist alphabetisch. Mit sort=False bleibt die Reihenfolge des Auftretens."]])
]))

# ---------------- 9 Verbinden ----------------
LEK.append(L("s2-l9", "Tabellen verbinden", 30, [
  T("merge statt SVERWEIS", """
<p>Die Produktionsdaten kennen nur „M1“, die Halle steht in <code>maschinen.csv</code>. In Excel holst du sie mit SVERWEIS, in SQL mit JOIN, in pandas mit <code>merge</code>:</p>
<pre><code>m = pd.read_csv("maschinen.csv", sep=";")
voll = df.merge(m, on="Maschine", how="left")</code></pre>
<table class="cmp"><tr><th>how</th><th>SQL</th><th>behält</th></tr>
<tr><td><code>"left"</code></td><td>LEFT JOIN</td><td>alle Zeilen von df</td></tr>
<tr><td><code>"inner"</code> (Standard)</td><td>INNER JOIN</td><td>nur Zeilen mit Treffer in beiden</td></tr></table>
<p>Das Gegenteil eines Filters: <code>~</code> dreht eine Bedingung um. <code>m[~m["Maschine"].isin(df["Maschine"])]</code> findet Maschinen, die in df nicht vorkommen.</p>"""),
  C("Stück je Halle",
    """<p>Verbinde die Produktionsdaten mit <code>maschinen.csv</code> und gib die Stückzahl je Halle aus:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\n' + LESEN + '\nm = pd.read_csv("maschinen.csv", sep=";")\n# Verbinden und nach Halle gruppieren\n',
    [O(), K('"Halle" in voll.columns and len(voll) == 24', "voll sollte alle 24 Zeilen mit der Spalte Halle enthalten.")],
    ["voll = df.merge(m, on=\"Maschine\", how=\"left\")",
     "Dann gruppieren: voll.groupby(\"Halle\")[\"Stück\"].sum()",
     "Ausgabe mit for halle, wert in ....items():"],
    f'''
import pandas as pd
{LESEN}
m = pd.read_csv("maschinen.csv", sep=";")
voll = df.merge(m, on="Maschine", how="left")
for halle, wert in voll.groupby("Halle")["Stück"].sum().items():
    print(f"{{halle}}: {{wert}}")''',
    [IMPORT_EXPL, LESEN_EXPL, "Die Stammdaten der Maschinen.",
     "Hängt an jede Produktionszeile die passenden Maschinendaten an, wie SVERWEIS.",
     "Gruppiert nach der neuen Spalte Halle.", "Halle A hat M1 und M2, Halle B nur M3."],
    need=[N(r"\.merge\(|pd\.merge\(", "Verbinde die Tabellen mit merge().")]),
  C("Maschinen ohne Produktion",
    """<p>Finde alle Maschinen aus <code>maschinen.csv</code>, die in den Produktionsdaten nicht vorkommen, und gib sie aus:</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\n' + LESEN + '\nm = pd.read_csv("maschinen.csv", sep=";")\n# Maschinen ohne Produktion finden\n',
    [O()],
    ["m[\"Maschine\"].isin(df[\"Maschine\"]) ist True für Maschinen mit Produktion.",
     "Mit ~ davor drehst du das um: ohne = m[~m[\"Maschine\"].isin(df[\"Maschine\"])]",
     "Zeilen durchgehen: for _, zeile in ohne.iterrows(): print(f\"{zeile['Maschine']} {zeile['Bezeichnung']} ({zeile['Halle']})\")"],
    f'''
import pandas as pd
{LESEN}
m = pd.read_csv("maschinen.csv", sep=";")
ohne = m[~m["Maschine"].isin(df["Maschine"])]
for _, zeile in ohne.iterrows():
    print(f"{{zeile['Maschine']}} {{zeile['Bezeichnung']}} ({{zeile['Halle']}})")''',
    [IMPORT_EXPL, LESEN_EXPL, "Die Stammdaten.", "isin prüft, ob die Maschine in den Produktionsdaten vorkommt, ~ dreht das Ergebnis um.",
     "iterrows() liefert Paare aus Index und Zeile. Der Index wird nicht gebraucht, dafür steht _.", "Die Säge M4 ist neu und hat noch nicht produziert."],
    need=[N(r"~", "Dreh die Bedingung mit ~ um.")]),
  Q("Welche Aussagen zu merge stimmen?", [
    ["merge mit on=\"Maschine\" verbindet Zeilen mit gleicher Maschine.", True, "Wie ein JOIN über die Spalte Maschine."],
    ["how=\"left\" behält alle Zeilen der linken Tabelle.", True, "Ohne Treffer bleiben die neuen Spalten leer."],
    ["merge ändert die Datei maschinen.csv.", False, "Es entsteht nur ein neuer DataFrame."],
    ["~ vor einer Bedingung dreht True und False um.", True, "Wie NOT in SQL."],
    ["Ohne how-Angabe macht merge einen LEFT JOIN.", False, "Standard ist inner: Es bleiben nur Zeilen mit Treffer in beiden Tabellen."]])
]))

# ---------------- 10 SQL ----------------
LEK.append(L("s2-l10", "SQL mit Python", 35, [
  T("Datenbanken abfragen", """
<p>Viele Firmendaten liegen in Datenbanken, zum Beispiel im ERP-System. Python fragt sie mit SQL ab und bekommt einen DataFrame zurück. Zum Üben nimmst du <b>SQLite</b>, eine Datenbank, die Python schon mitbringt:</p>
<pre><code>import sqlite3
con = sqlite3.connect(":memory:")          # Datenbank im Speicher
df.to_sql("produktion", con, index=False)  # Tabelle anlegen
erg = pd.read_sql("SELECT * FROM produktion WHERE Stück &gt; 500", con)</code></pre>
<p>Für echte Firmendatenbanken (SQL Server, MySQL, PostgreSQL) brauchst du am PC einen passenden Treiber und Zugangsdaten. Der Ablauf bleibt gleich: verbinden, <code>pd.read_sql</code>, auswerten.</p>
<p><b>Sicherheit:</b> Werte aus Eingaben nie in den SQL-Text einbauen. Nimm einen Platzhalter <code>?</code> und übergib den Wert mit <code>params</code>. Sonst kann jemand mit einer manipulierten Eingabe fremde Befehle ausführen (SQL-Injection).</p>"""),
  C("Auswertung per SQL",
    """<p>Schreib die Produktionsdaten in eine SQLite-Tabelle <code>produktion</code> und frag die Stückzahl je Maschine ab, absteigend sortiert:</p><pre class="out">AUTO</pre>""",
    'import sqlite3\nimport pandas as pd\n' + LESEN + '\ncon = sqlite3.connect(":memory:")\n# Tabelle anlegen und abfragen\n',
    [O()],
    ["Tabelle anlegen: df.to_sql(\"produktion\", con, index=False)",
     "Die Abfrage: SELECT Maschine, SUM(Stück) AS Stück FROM produktion GROUP BY Maschine ORDER BY Stück DESC",
     "erg = pd.read_sql(\"...\", con) und print(erg.to_string(index=False))"],
    f'''
import sqlite3
import pandas as pd
{LESEN}
con = sqlite3.connect(":memory:")
df.to_sql("produktion", con, index=False)
erg = pd.read_sql("SELECT Maschine, SUM(Stück) AS Stück FROM produktion GROUP BY Maschine ORDER BY Stück DESC", con)
print(erg.to_string(index=False))''',
    ["sqlite3 gehört zur Standardbibliothek.", IMPORT_EXPL, LESEN_EXPL, "Eine leere Datenbank im Arbeitsspeicher.",
     "Legt die Tabelle produktion an und füllt sie mit allen Zeilen.", "Die SQL-Abfrage, das Ergebnis ist ein DataFrame.",
     "Ausgabe ohne Zeilennummern."],
    need=[N(r"read_sql\(", "Frag die Daten mit pd.read_sql() ab."), N(r"GROUP\s+BY", "Gruppiere in SQL mit GROUP BY.")]),
  C("Abfrage mit Platzhalter",
    """<p>Lies eine Maschine ein (groß oder klein geschrieben) und frag per SQL mit Platzhalter deren Ausschuss ab. Bei M2:</p><pre class="out">AUTO</pre>""",
    'import sqlite3\nimport pandas as pd\n' + LESEN + '\ncon = sqlite3.connect(":memory:")\ndf.to_sql("produktion", con, index=False)\nmaschine = input("Maschine: ").strip().upper()\n# Abfrage mit ? und params\n',
    [O("M2"), O("m1"), O(" M3 ")],
    ["Die Abfrage: SELECT SUM(Ausschuss) AS Ausschuss FROM produktion WHERE Maschine = ?",
     "Den Wert übergibst du mit params=(maschine,). Das Komma macht daraus ein Tupel.",
     "Das Ergebnis hat eine Zeile: erg[\"Ausschuss\"].iloc[0]"],
    f'''
import sqlite3
import pandas as pd
{LESEN}
con = sqlite3.connect(":memory:")
df.to_sql("produktion", con, index=False)
maschine = input("Maschine: ").strip().upper()
erg = pd.read_sql("SELECT SUM(Ausschuss) AS Ausschuss FROM produktion WHERE Maschine = ?", con, params=(maschine,))
print(f"Ausschuss {{maschine}}: {{erg['Ausschuss'].iloc[0]}}")''',
    ["Standardbibliothek.", IMPORT_EXPL, LESEN_EXPL, "Datenbank im Speicher.", "Tabelle anlegen.",
     "Eingabe bereinigen wie in Stufe 1.", "Das ? ist der Platzhalter, params liefert den Wert sicher nach.",
     "Die Summe steht in der ersten und einzigen Zeile."],
    inputs="M2", need=[N(r"\?", "Nutze in der Abfrage einen Platzhalter ?."), N(r"params\s*=", "Übergib den Wert mit params=.")]),
  Q("Welche Aussagen zu SQL in Python stimmen?", [
    ["pd.read_sql liefert das Ergebnis einer Abfrage als DataFrame.", True, "Danach kannst du mit pandas weiterarbeiten."],
    ["SQLite muss man in Python erst mit pip installieren.", False, "sqlite3 gehört zur Standardbibliothek."],
    ["Eingaben sollte man mit f-Strings direkt in den SQL-Text schreiben.", False, "Das öffnet die Tür für SQL-Injection. Besser Platzhalter und params."],
    ["df.to_sql schreibt einen DataFrame als Tabelle in eine Datenbank.", True, "index=False lässt die Zeilennummern weg."],
    ["Mit \":memory:\" liegt die Datenbank nur im Arbeitsspeicher.", True, "Nach Programmende ist sie weg. Ein Dateiname speichert sie dauerhaft."]])
]))

# ---------------- 11 Diagramme ----------------
LEK.append(L("s2-l11", "Diagramme mit matplotlib", 35, [
  T("Diagramme zeichnen", """
<p><b>matplotlib</b> ist die bekannteste Diagramm-Bibliothek für Python. Beim ersten Import lädt die App sie einmalig nach (ca. 8 MB).</p>
<pre><code>import matplotlib.pyplot as plt
plt.bar(["M1", "M2", "M3"], [3218, 2426, 4478])
plt.title("Stück je Maschine")
plt.ylabel("Stück")
plt.show()</code></pre>
<table class="cmp"><tr><th>Diagramm</th><th>Befehl</th></tr>
<tr><td>Säulen</td><td><code>plt.bar(x, y)</code></td></tr>
<tr><td>Linie</td><td><code>plt.plot(x, y, marker="o")</code></td></tr>
<tr><td>direkt aus pandas</td><td><code>serie.plot(kind="bar")</code></td></tr></table>
<p>In der App erscheint das Diagramm automatisch unter der Ausgabe. Auf dem PC öffnet <code>plt.show()</code> ein Fenster, <code>plt.savefig("diagramm.png")</code> speichert es als Bild.</p>
<p><b>Gute Diagramme:</b> immer ein Titel, Achsen mit Einheit, Säulen beginnen bei 0, kein 3D.</p>"""),
  C("Säulendiagramm",
    """<p>Zeichne ein Säulendiagramm der Stückzahl je Maschine. Es braucht einen Titel und eine Beschriftung der y-Achse.</p>""",
    'import pandas as pd\nimport matplotlib.pyplot as plt\n' + LESEN + '\nje_maschine = df.groupby("Maschine")["Stück"].sum()\n# Diagramm zeichnen\n',
    [K('len(plt.gca().patches) == 3', "Das Diagramm sollte 3 Säulen haben, eine je Maschine."),
     K('plt.gca().get_title() != ""', "Gib dem Diagramm mit plt.title(...) einen Titel."),
     K('plt.gca().get_ylabel() != ""', "Beschrifte die y-Achse mit plt.ylabel(...).")],
    ["Säulen: plt.bar(je_maschine.index, je_maschine.values)",
     "Titel: plt.title(\"Stück je Maschine\")",
     "Achse: plt.ylabel(\"Stück\")"],
    f'''
import pandas as pd
import matplotlib.pyplot as plt
{LESEN}
je_maschine = df.groupby("Maschine")["Stück"].sum()
plt.bar(je_maschine.index, je_maschine.values)
plt.title("Stück je Maschine")
plt.ylabel("Stück")
plt.show()''',
    [IMPORT_EXPL, "pyplot heißt üblicherweise plt.", LESEN_EXPL, "Stück je Maschine aus Lektion 6.",
     "index sind die Maschinen (x-Achse), values die Summen (Säulenhöhe).", "Titel über dem Diagramm.",
     "Beschriftung der y-Achse.", "Zeigt das Diagramm. In der App passiert das automatisch, auf dem PC braucht es diese Zeile."]),
  C("Ausschussquote im Verlauf",
    """<p>Zeichne ein Liniendiagramm der Ausschussquote (Prozent, 2 Stellen) je Tag mit Punkten an den Messwerten. Es braucht einen Titel.</p>""",
    'import pandas as pd\nimport matplotlib.pyplot as plt\n' + LESEN + '\nt = df.groupby("Datum", sort=False)[["Stück", "Ausschuss"]].sum()\n# Quote berechnen und als Linie zeichnen\n',
    [K('len(plt.gca().lines) == 1 and len(plt.gca().lines[0].get_xdata()) == 4', "Das Diagramm sollte eine Linie mit 4 Punkten haben, einen je Tag."),
     K('plt.gca().get_title() != ""', "Gib dem Diagramm einen Titel."),
     K('plt.gca().lines[0].get_marker() not in (None, "None", "")', "Markiere die Messwerte mit marker=\"o\".")],
    ["Quote: t[\"Quote\"] = (t[\"Ausschuss\"] / t[\"Stück\"] * 100).round(2)",
     "Linie: plt.plot(t.index, t[\"Quote\"], marker=\"o\")",
     "Titel und Achse: plt.title(\"Ausschussquote je Tag\") und plt.ylabel(\"Quote in %\")"],
    f'''
import pandas as pd
import matplotlib.pyplot as plt
{LESEN}
t = df.groupby("Datum", sort=False)[["Stück", "Ausschuss"]].sum()
t["Quote"] = (t["Ausschuss"] / t["Stück"] * 100).round(2)
plt.plot(t.index, t["Quote"], marker="o")
plt.title("Ausschussquote je Tag")
plt.ylabel("Quote in %")
plt.show()''',
    [IMPORT_EXPL, "pyplot als plt.", LESEN_EXPL, "Stück und Ausschuss je Tag, in zeitlicher Reihenfolge.",
     "Quote je Tag.", "Eine Linie, marker=\"o\" setzt einen Punkt auf jeden Wert.", "Titel.", "Achse mit Einheit.", "Anzeigen."]),
  Q("Welche Aussagen zu Diagrammen stimmen?", [
    ["plt.bar zeichnet ein Säulendiagramm.", True, "x sind die Kategorien, y die Höhen."],
    ["Bei Säulendiagrammen sollte die y-Achse bei 0 beginnen.", True, "Sonst wirken kleine Unterschiede riesig."],
    ["3D-Effekte machen Diagramme leichter lesbar.", False, "3D verzerrt die Größen. Flache Diagramme sind ehrlicher."],
    ["plt.savefig(\"bild.png\") speichert das Diagramm als Datei.", True, "So kommt es in Berichte oder Präsentationen."],
    ["Ein Liniendiagramm passt gut zu Kategorien ohne Reihenfolge, z. B. Maschinen.", False, "Linien zeigen Verläufe, etwa über die Zeit. Für Kategorien nimmt man Säulen."]])
]))

# ---------------- 12 Projekt ----------------
KPI = f'''import pandas as pd
def kennzahlen(df):
    stueck = int(df["Stück"].sum())
    quote = round(float(df["Ausschuss"].sum()) / stueck * 100, 2)
    pro_h = (df.groupby("Maschine")["Stück"].sum() / df.groupby("Maschine")["Laufzeit"].sum()).round(1)
    return {{"Stück": stueck, "Quote": quote, "Beste Maschine": pro_h.idxmax()}}
'''
KPI_EXPL = [IMPORT_EXPL, "Die Funktion bekommt einen DataFrame und liefert ein Dictionary.",
  "Gesamtstückzahl als normale ganze Zahl.", "Gesamtquote: erst summieren, dann teilen. float() macht aus der pandas-Zahl eine normale Kommazahl, damit die Ausgabe lesbar bleibt.",
  "Stück je Stunde je Maschine: Summe Stück geteilt durch Summe Laufzeit.",
  "idxmax() liefert den Index (die Maschine) mit dem größten Wert."]
LEK.append(L("s2-l12", "Projekt: Produktionsbericht", 50, [
  T("Dein zweites Portfolio-Projekt", """
<p>Du baust einen <b>Produktionsbericht</b>, wie ihn Schichtleiter und Werksleitung jede Woche brauchen: Kennzahlen, Problemstellen und ein Diagramm, automatisch aus der CSV erzeugt.</p>
<ol><li>Hier in der App: die Funktion <code>kennzahlen</code> und den Export testen</li>
<li>Auf dem PC: das Ganze als Skript in deinem Portfolio-Repo</li></ol>
<p>Die Daten bekommst du als Datei: <a href="data/produktion.csv" download>produktion.csv herunterladen</a>.</p>"""),
  C("Kennzahlen als Funktion",
    """<p>Schreib die Funktion <code>kennzahlen(df)</code>. Sie gibt ein Dictionary zurück mit <code>"Stück"</code> (Summe), <code>"Quote"</code> (Ausschuss in Prozent vom Stück, 2 Stellen) und <code>"Beste Maschine"</code> (die Maschine mit den meisten Stück pro Stunde Laufzeit).</p><pre class="out">AUTO</pre>""",
    'import pandas as pd\ndef kennzahlen(df):\n    pass\n\n' + LESEN + '\nprint(kennzahlen(df))\n',
    [K(f'kennzahlen({REF})["Stück"] == {REF}["Stück"].sum()', 'kennzahlen(df)["Stück"] sollte die Summe aller Stück sein.'),
     K(f'kennzahlen({REF})["Quote"] == round({REF}["Ausschuss"].sum() / {REF}["Stück"].sum() * 100, 2)', '"Quote" sollte Ausschuss geteilt durch Stück mal 100 sein, auf 2 Stellen gerundet.'),
     K(f'kennzahlen({REF})["Beste Maschine"] == "M3"', '"Beste Maschine" sollte die Maschine mit den meisten Stück pro Stunde sein.'),
     K(f'kennzahlen({REF}[{REF}["Maschine"] != "M3"])["Beste Maschine"] == "M1"', "Die Funktion soll auch mit anderen Daten richtig rechnen, z. B. ohne M3."),
     O()],
    ["Stück: int(df[\"Stück\"].sum()). Die Quote: round(float(df[\"Ausschuss\"].sum()) / stueck * 100, 2)",
     "Stück pro Stunde je Maschine: df.groupby(\"Maschine\")[\"Stück\"].sum() / df.groupby(\"Maschine\")[\"Laufzeit\"].sum()",
     "Die Maschine mit dem größten Wert liefert .idxmax(). Zum Schluss return {\"Stück\": ..., \"Quote\": ..., \"Beste Maschine\": ...}"],
    KPI + LESEN + '\nprint(kennzahlen(df))',
    KPI_EXPL + ["Daten lesen.", "Test mit den echten Daten."],
    need=[N(r"return\s*\{", "Gib ein Dictionary mit return {...} zurück.")]),
  C("Bericht exportieren",
    """<p>Erstelle die Tabelle je Maschine mit Stück, Ausschuss und Quote und speichere sie als <code>bericht.csv</code> für deutsches Excel (Semikolon, Dezimalkomma, ohne Zeilennummern). Die Datei soll so aussehen:</p><pre class="out">AUTO_DATEI</pre>""",
    'import pandas as pd\n' + LESEN + '\n# Tabelle je Maschine bauen und speichern\n\nprint("bericht.csv gespeichert")\n',
    [K('open("bericht.csv", encoding="utf-8").read().splitlines() == AUTO_ZEILEN', "bericht.csv sollte genau so aussehen wie in der Aufgabe."),
     O()],
    ["Tabelle: b = df.groupby(\"Maschine\")[[\"Stück\", \"Ausschuss\"]].sum().reset_index(). reset_index() macht die Maschine wieder zu einer normalen Spalte.",
     "Quote wie gehabt: b[\"Quote\"] = (b[\"Ausschuss\"] / b[\"Stück\"] * 100).round(2)",
     "Speichern: b.to_csv(\"bericht.csv\", sep=\";\", decimal=\",\", index=False)"],
    f'''
import pandas as pd
{LESEN}
b = df.groupby("Maschine")[["Stück", "Ausschuss"]].sum().reset_index()
b["Quote"] = (b["Ausschuss"] / b["Stück"] * 100).round(2)
b.to_csv("bericht.csv", sep=";", decimal=",", index=False)
print("bericht.csv gespeichert")''',
    [IMPORT_EXPL, LESEN_EXPL, "Summen je Maschine. reset_index() holt die Maschine aus dem Index zurück in eine Spalte.",
     "Quote je Maschine.", "Schreibt die Datei im deutschen Excel-Format.", "Bestätigung."],
    need=[N(r"to_csv\(", "Speichere mit to_csv().")]),
  T("Auf dem PC bauen", """
<ol><li><b>Pakete installieren:</b> im Terminal <code>pip install pandas matplotlib openpyxl</code> (unter Windows bei Bedarf <code>py -m pip install …</code>).</li>
<li><b>Ordner:</b> <code>python-projekte/produktionsbericht</code> mit <code>produktion.csv</code> und <code>bericht.py</code>.</li>
<li><b>Skript:</b> Einlesen, <code>kennzahlen</code>, die Tabelle je Maschine und Schicht aus Lektion 6, ein Säulendiagramm aus Lektion 11.</li>
<li><b>Ausgabe als Dateien:</b> <code>b.to_excel("bericht.xlsx", index=False)</code> (braucht openpyxl) und <code>plt.savefig("diagramm.png", dpi=150)</code>.</li>
<li><b>README:</b> Was der Bericht zeigt, wie man ihn startet, und dein wichtigster Befund: Die Spätschicht an M2 hat eine fast dreimal so hohe Ausschussquote wie die Frühschicht.</li></ol>
<p>Lade nur die erfundenen Daten hoch, keine echten Zahlen aus deinem Betrieb.</p>"""),
  Q("Rückblick Stufe 2: Welche Aussagen stimmen?", [
    ["read_csv mit sep=\";\" und decimal=\",\" liest CSV aus deutschem Excel.", True, "Semikolon als Trenner, Komma als Dezimalzeichen."],
    ["groupby entspricht GROUP BY, merge entspricht JOIN.", True, "Dein SQL-Wissen hilft dir in pandas direkt weiter."],
    ["Eine Quote je Gruppe ist der Durchschnitt der Einzelquoten.", False, "Erst Zähler und Nenner summieren, dann teilen."],
    ["Beim Bereinigen korrigiert man am besten direkt die Rohdatei.", False, "Die Rohdatei bleibt unverändert, das Skript dokumentiert die Schritte."],
    ["to_csv(..., sep=\";\", decimal=\",\") erzeugt eine Datei für deutsches Excel.", True, "Mit index=False ohne Zeilennummern."]])
]))

# ---------------- Ausgaben berechnen ----------------
def run(code, inputs, check=None):
    d = tempfile.mkdtemp()
    old = os.getcwd(); os.chdir(d)
    for n, t in DATEIEN.items():
        open(n, "w", encoding="utf-8").write(t)
    q = list(inputs)
    real_input = builtins.input
    builtins.input = lambda p="": q.pop(0)
    buf = io.StringIO()
    g = {"__name__": "__main__"}
    import matplotlib; matplotlib.use("Agg")
    import matplotlib.pyplot as plt; plt.close("all")
    try:
        with contextlib.redirect_stdout(buf):
            exec(compile(code, "<code>", "exec"), g)
        files = {n: open(n, encoding="utf-8").read() for n in os.listdir(".")}
        chk = None
        if check:
            c = check
            if "AUTO_ZEILEN" in c:
                c = c.replace("AUTO_ZEILEN", json.dumps(files["bericht.csv"].splitlines(), ensure_ascii=False))
            try:
                chk = eval(c, g)
            except Exception as e:
                chk = f"Fehler {e}"
        g["__chk"] = chk
    finally:
        builtins.input = real_input; os.chdir(old)
    return buf.getvalue(), g, files

def esc(s): return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

errs = []
for l in LEK:
    for i, s in enumerate(l["schritte"]):
        tag = f'{l["id"]}:{i}'
        if s["t"] == "code":
            if len(s["solution"].split("\n")) != len(s["explain"]): errs.append(f"{tag} explain {len(s['explain'])} != {len(s['solution'].splitlines())}")
            if len(s["hints"]) != 3: errs.append(f"{tag} hints")
            first_out = None
            for t in s["tests"]:
                out, g, files = run(s["solution"], t["in"], t.get("check"))
                out = "\n".join(x.rstrip() for x in out.replace("\r", "").split("\n")).rstrip("\n")
                if t.get("out") == "AUTO":
                    t["out"] = out
                if first_out is None: first_out = out
                if "check" in t:
                    if "AUTO_ZEILEN" in t["check"]:
                        t["check"] = t["check"].replace("AUTO_ZEILEN", json.dumps(files["bericht.csv"].splitlines(), ensure_ascii=False))
                        s["task"] = s["task"].replace("AUTO_DATEI", esc(files["bericht.csv"].rstrip()))
                    ok = g["__chk"]
                    if ok is not True and ok != True: errs.append(f"{tag} check scheitert: {t['check'][:60]} -> {ok}")
            s["task"] = s["task"].replace("AUTO", esc(first_out or ""))
        if s["t"] == "quiz":
            r = sum(1 for o in s["opts"] if o[1])
            if len(s["opts"]) != 5 or not 1 <= r <= 4: errs.append(f"{tag} quiz")

js = ("// Neuralworks – Stufe 2: Daten mit Python (pandas, SQL, Diagramme)\n"
      "// Erzeugt mit gen_s2.py, Ausgaben aus den Musterlösungen berechnet.\n"
      "window.NW = window.NW || {};\nNW.LEKTIONEN = NW.LEKTIONEN || {};\nNW.LEKTIONEN.s2 = ")
js += json.dumps(LEK, ensure_ascii=False, indent=1) + ";\n"
open("data/s2.js", "w", encoding="utf-8").write(js)
open("data/produktion.csv", "w", encoding="utf-8").write(DATEIEN["produktion.csv"])
print("Lektionen:", len(LEK), "Fehler:", errs or "keine")
if "-v" in sys.argv:
    for l in LEK:
        for i, s in enumerate(l["schritte"]):
            if s["t"] == "code":
                print(f"--- {l['id']}:{i} {s['h']}")
                for t in s["tests"]:
                    if "out" in t: print(f"[{','.join(t['in'])}]\n{t['out']}")

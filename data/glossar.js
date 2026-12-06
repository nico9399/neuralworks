// Neuralworks – Wörterbuch: Fachwörter einfach erklärt
// In Lektionstexten: <button class="gl" data-g="schluessel">Wort</button>
window.NW = window.NW || {};
NW.GLOSSAR = {
  programm: { wort: "Programm", text: "Eine Liste von Anweisungen für den Computer. Wie eine Arbeitsanweisung an der Maschine: Der Computer macht Schritt für Schritt genau das, was dasteht, von oben nach unten." },
  anweisung: { wort: "Anweisung", text: "Ein einzelner Schritt in einem Programm. Meistens steht eine Anweisung in einer eigenen Zeile.", bsp: "print(\"Hallo\")" },
  ausgabe: { wort: "Ausgabe", text: "Das, was der Computer am Ende anzeigt. In der App steht sie im Kasten unter „Ausgabe“." },
  python: { wort: "Python", text: "Eine Programmiersprache: eine Sprache, die Menschen schreiben und der Computer versteht. Sie gilt als besonders leicht lesbar und wird für fast alles rund um KI benutzt." },
  print: { wort: "print", text: "Englisch für „drucken“. In Python heißt es: Zeig das an, was in den Klammern steht.", bsp: "print(\"Guten Morgen\")" },
  text: { wort: "Text (String)", text: "Wörter, Zeichen oder Sätze. In Python steht Text immer zwischen zwei Anführungszeichen. Programmierer sagen dazu „String“, das musst du dir aber noch nicht merken.", bsp: "\"Schicht 1\"" },
  anfuehrungszeichen: { wort: "Anführungszeichen", text: "Die Zeichen \" am Anfang und am Ende eines Textes. Sie zeigen dem Computer, wo der Text beginnt und wo er aufhört. Angezeigt werden sie nicht." },
  klammern: { wort: "Klammern", text: "Die Zeichen ( und ). Bei print stehen sie direkt hinter dem Wort und umschließen das, was angezeigt werden soll." },
  fehlermeldung: { wort: "Fehlermeldung", text: "Ein roter Hinweis, wenn der Computer eine Zeile nicht versteht. Sie sagt dir, in welcher Zeile das Problem ist. Fehler sind normal, auch Profis bekommen sie ständig." },
  editor: { wort: "Editor", text: "Das Feld, in das du deinen Code tippst. Links stehen die Zeilennummern." },
  syntaxerror: { wort: "SyntaxError", text: "Englisch für „Fehler in der Schreibweise“. Python versteht die Zeile nicht, meist fehlt eine Klammer, ein Anführungszeichen oder ein Doppelpunkt.", bsp: "print(\"Pause\"" },
  nameerror: { wort: "NameError", text: "Englisch für „Fehler beim Namen“. Python kennt ein Wort nicht. Meist ein Tippfehler, ein großer Anfangsbuchstabe oder ein Text ohne Anführungszeichen.", bsp: "Print(\"Pause\")" },
  typeerror: { wort: "TypeError", text: "Englisch für „Fehler bei der Sorte“. Zwei Dinge passen nicht zusammen, zum Beispiel Text + Zahl.", bsp: "\"Teile: \" + 350" },
  zahl: { wort: "Zahl", text: "Ein Wert, mit dem der Computer rechnen kann. Zahlen stehen ohne Anführungszeichen. Kommazahlen schreibt man mit Punkt.", bsp: "350 oder 7.5" },
  rechenzeichen: { wort: "Rechenzeichen", text: "+ plus, - minus, * mal, / geteilt. Wie in der Schule gilt Punkt vor Strich.", bsp: "print(12 * 25)" },
  variable: { wort: "Variable", text: "Eine Kiste mit Namen. Du legst einen Wert hinein und findest ihn später über den Namen wieder. Ein neuer Wert ersetzt den alten.", bsp: "teile = 350" },
  zuweisung: { wort: "Zuweisung", text: "Das Hineinlegen eines Werts in eine Variable mit =. Links steht der Name, rechts der Wert. Das = heißt hier „leg hinein“, nicht „ist gleich“.", bsp: "soll = 450" },
  int: { wort: "int", text: "Kurz für „integer“, englisch für ganze Zahl. Macht aus einem Text wie \"40\" die Zahl 40, damit man rechnen kann.", bsp: "int(\"40\") + 2" },
  input: { wort: "input", text: "Englisch für „Eingabe“. Zeigt eine Frage an, wartet auf eine Eingabe und gibt sie als Text zurück.", bsp: "name = input(\"Wie heißt du? \")" },
  eingabe: { wort: "Eingabe", text: "Was man bei input eintippt. In der App trägt man Eingaben vorher im Feld unter dem Editor ein, eine pro Zeile." },
  if: { wort: "if", text: "Englisch für „wenn“. Die eingerückten Zeilen darunter laufen nur, wenn die Bedingung stimmt. Die if-Zeile endet mit einem Doppelpunkt.", bsp: "if teile >= 450:" },
  else: { wort: "else", text: "Englisch für „sonst“. Die eingerückten Zeilen darunter laufen, wenn die Bedingung bei if nicht stimmt. Steht genau unter if.", bsp: "else:" },
  bedingung: { wort: "Bedingung", text: "Eine Frage, die mit Ja oder Nein beantwortet wird, zum Beispiel „Ist laenge größer als 100?“", bsp: "laenge > 100" },
  vergleich: { wort: "Vergleich", text: "> größer, < kleiner, >= größer oder gleich, <= kleiner oder gleich, == gleich. Zum Vergleichen immer zwei Gleichheitszeichen." },
  einrueckung: { wort: "Einrückung", text: "Leerzeichen am Anfang einer Zeile, in Python immer 4. Sie zeigen, welche Zeilen zu einem if oder else gehören."}
};

// Neuralworks – Spickzettel je Lektion: das Wichtigste auf einer Karte zum Nachschlagen.
// Erscheint am Ende der Lektion und gesammelt unter Mehr → Spickzettel.
// Aufbau je Lektion (Schlüssel = Lektions-ID):
//   merke:  kurze Sätze; Text in `Backticks` wird als Code angezeigt
//   code:   ein kleines Beispiel (optional), out: was der Computer dazu anzeigt (optional)
//   fehler: der häufigste Stolperstein (optional)
window.NW = window.NW || {};
NW.SPICK = {
  "s0-l1": {
    merke: [
      "Ein Programm ist eine Liste von Schritten, wie eine Arbeitsanweisung an der Maschine.",
      "Der Computer macht genau, was dasteht. Immer von oben nach unten.",
      "`print(\"…\")` zeigt den Text zwischen den Anführungszeichen an.",
      "Jedes print beginnt eine neue Zeile."
    ],
    code: 'print("Schicht beginnt")\nprint("Pause")',
    out: "Schicht beginnt\nPause",
    fehler: "Der Computer denkt nicht mit: Ein Tippfehler im Text wird genau so angezeigt."
  },
  "s0-l2": {
    merke: [
      "`print` immer klein schreiben.",
      "Dahinter kommen Klammern: `( )`",
      "Text steht in Anführungszeichen: `\"Text\"`. Angezeigt werden sie nicht.",
      "Ein Text in Anführungszeichen heißt bei Programmierern String."
    ],
    code: 'print("Guten Morgen")',
    out: "Guten Morgen",
    fehler: "Klammer oder Anführungszeichen vergessen: Dann gibt es eine Fehlermeldung."
  },
  "s0-l3": {
    merke: [
      "Eine Fehlermeldung sagt dir, was los ist und in welcher Zeile.",
      "SyntaxError: Die Schreibweise stimmt nicht. Oft fehlt eine Klammer oder ein Anführungszeichen.",
      "NameError: Ein Wort ist unbekannt. Oft ein Tippfehler oder `Print` mit großem P.",
      "So gehst du vor: Ausführen, Meldung lesen, Zeile anschauen, reparieren, noch mal ausführen."
    ],
    code: 'Print("Hallo")',
    out: "NameError in Zeile 1: Print ist unbekannt",
    fehler: "Manchmal liegt der Fehler auch eine Zeile über der genannten Zeile."
  },
  "s0-l4": {
    merke: [
      "Zahlen ohne Anführungszeichen. Dann rechnet der Computer.",
      "Rechenzeichen: `+` plus, `-` minus, `*` mal, `/` geteilt.",
      "Kommazahlen mit Punkt: `7.5` statt 7,5.",
      "Punkt vor Strich gilt. Klammern ändern die Reihenfolge.",
      "Geteilt durch `/` ergibt immer eine Kommazahl: `480 / 8` ist `60.0`."
    ],
    code: "print(5 * 4)\nprint((2 + 3) * 4)",
    out: "20\n20",
    fehler: "`print(\"5 * 4\")` rechnet nicht. In Anführungszeichen ist es ein Text."
  },
  "s0-l5": {
    merke: [
      "Eine Variable ist eine Kiste mit Namen. `teile = 350` legt 350 hinein.",
      "`print(teile)` ohne Anführungszeichen zeigt den Inhalt.",
      "Ein neuer Wert ersetzt den alten.",
      "Mit Variablen kann man rechnen: `gesamt = frueh + spaet`",
      "Namen: klein, ohne Leerzeichen (lieber `_`), nicht mit einer Ziffer am Anfang."
    ],
    code: "frueh = 350\nspaet = 320\ngesamt = frueh + spaet\nprint(gesamt)",
    out: "670",
    fehler: "`print(\"teile\")` zeigt das Wort teile an, nicht den Inhalt der Kiste."
  },
  "s0-l6": {
    merke: [
      "`5` ist eine Zahl, `\"5\"` ist ein Text.",
      "`+` rechnet bei Zahlen und klebt bei Texten: `\"2\" + \"2\"` ergibt `22`.",
      "Text und Zahl zusammen anzeigen: mit Komma in print.",
      "`int(\"40\")` macht aus einem Text eine Zahl."
    ],
    code: 'print("Teile:", 350)\nprint(int("40") + 2)',
    out: "Teile: 350\n42",
    fehler: "Text + Zahl mit `+` gibt einen TypeError. Nimm ein Komma."
  },
  "s0-l7": {
    merke: [
      "`input(\"Frage\")` zeigt eine Frage und wartet auf eine Eingabe.",
      "Die Eingabe kommt in eine Variable: `name = input(\"Name? \")`",
      "input gibt immer Text zurück.",
      "Für Zahlen: `int(input(\"Menge? \"))`",
      "In der App: Eingaben ins Feld unter dem Editor, eine pro Zeile."
    ],
    code: 'menge = int(input("Menge? "))\nprint("Doppelt:", menge * 2)',
    out: "Menge? 25\nDoppelt: 50",
    fehler: "Ohne int ist die Eingabe ein Text. Dann wird geklebt statt gerechnet."
  },
  "s0-l8": {
    merke: [
      "`if bedingung:` heißt: Wenn das stimmt, dann …",
      "Die Zeilen für „dann“ sind 4 Leerzeichen eingerückt.",
      "`else:` heißt „sonst“ und steht genau unter if.",
      "Vergleiche: `>` `<` `>=` `<=` und `==` für „gleich“.",
      "Es läuft immer genau ein Weg: if oder else."
    ],
    code: 'ist = 430\nif ist >= 450:\n    print("Soll erreicht")\nelse:\n    print("Soll verfehlt")',
    out: "Soll verfehlt",
    fehler: "Doppelpunkt am Zeilenende vergessen, oder `=` statt `==` beim Vergleichen."
  },
  "s0-l9": {
    merke: [
      "Erst planen: fragen, rechnen, entscheiden. Dann Zeile für Zeile bauen.",
      "Nach Zahlen fragen: `soll = int(input(\"Soll? \"))`",
      "Differenz: `ist - soll`. Negativ heißt: Es fehlen Teile.",
      "`>=` zählt Gleichstand als erreicht.",
      "Nach jedem Schritt ausführen und prüfen."
    ],
    code: 'soll = int(input("Soll? "))\nist = int(input("Ist? "))\nif ist >= soll:\n    print("Soll erreicht")\nelse:\n    print("Es fehlen", soll - ist, "Teile")',
    out: "Soll? 450\nIst? 430\nEs fehlen 20 Teile",
    fehler: "Zeilen in falscher Reihenfolge: Erst fragen, dann rechnen. Der Computer liest von oben nach unten."
  }
};

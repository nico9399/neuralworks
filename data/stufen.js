// Neuralworks – Stufe 0 (Einstieg) und die 8 Stufen des Lernpfads
// Lektionen der einzelnen Stufen stehen in data/s1.js, data/s2.js, ...
window.NW = window.NW || {};
NW.STUFEN = [
  { id: "s0", nr: 0, titel: "Erste Schritte", kurz: "Ganz ohne Vorwissen, eine neue Sache pro Lektion",
    ziel: "Du verstehst, wie ein Programm arbeitet, und schreibst deine ersten Zeilen selbst.",
    projekt: "Soll/Ist-Rechner für deine Schicht", zeit: "Dez 2026",
    hinweis: "Probelektionen: Lektion 1 und 2 sind fertig. Die übrigen 7 folgen, wenn das Tempo für dich passt." },
  { id: "s1", nr: 1, titel: "Python-Start", kurz: "Variablen, Entscheidungen, Schleifen, Funktionen",
    ziel: "Du schreibst kleine Python-Programme selbst und verstehst jede Zeile.",
    projekt: "Schicht- und Überstunden-Rechner", zeit: "Dez 2026 bis Mrz 2027" },
  { id: "s2", nr: 2, titel: "Daten mit Python", kurz: "pandas, Excel/CSV, SQL, Diagramme",
    ziel: "Du wertest Tabellen mit Python aus, schneller als mit Excel.",
    projekt: "Auswertung erfundener Produktionsdaten", zeit: "Apr bis Sep 2027" },
  { id: "s3", nr: 3, titel: "KI-Modelle per Schnittstelle", kurz: "LLM-API, Prompts im Code, Kosten",
    ziel: "Dein Programm stellt einer KI Fragen und verarbeitet die Antworten.",
    projekt: "Reklamations-Mails automatisch einordnen", zeit: "Okt 2027 bis Mrz 2028" },
  { id: "s4", nr: 4, titel: "KI-Anwendungen bauen", kurz: "RAG, Agenten, Automatisierung",
    ziel: "Du baust KI-Helfer, die mit eigenen Dokumenten und Werkzeugen arbeiten.",
    projekt: "Wissens-Bot für Arbeitsanweisungen", zeit: "Apr bis Dez 2028" },
  { id: "s5", nr: 5, titel: "Machine Learning verstehen", kurz: "Statistik, lineare Algebra, scikit-learn",
    ziel: "Du trainierst einfache Modelle und kannst ihre Qualität beurteilen.",
    projekt: "Prognose von Ausschuss oder Absatz", zeit: "2029, 1. Halbjahr" },
  { id: "s6", nr: 6, titel: "KI im Unternehmen einführen", kurz: "Einsatzfälle, Business Case, EU AI Act",
    ziel: "Du planst eine KI-Einführung von der Idee bis zur Schulung.",
    projekt: "KI-Strategie für einen Mittelständler", zeit: "2029, 2. Halbjahr" },
  { id: "s7", nr: 7, titel: "Schwerpunkt wählen", kurz: "Berater, Entwickler oder Data/ML",
    ziel: "Du vertiefst die Richtung, die am besten zu dir passt.",
    projekt: "2 Vertiefungsprojekte", zeit: "2030" },
  { id: "s8", nr: 8, titel: "Meisterstück und Bewerbung", kurz: "Abschlussprojekt, Portfolio",
    ziel: "Du zeigst mit einem großen Projekt, was du kannst.",
    projekt: "KI-Assistent für ERP-Exportdaten", zeit: "bis Studienende" }
];
NW.LEKTIONEN = NW.LEKTIONEN || {};

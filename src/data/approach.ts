/**
 * Vorgehensmodell (Delivery Framework) für Marketing- und Technology-Projekte. Keine Leistung und kein eigener Menüpunkt.
 * Studios und Media haben eigene Abläufe (src/data/divisions.ts `method`), die vier Phasen gelten dort nicht.
 * Modular: Kunden steigen in der Phase ein, die zu ihrer Ausgangslage passt; 03 und 04 wiederholen sich laufend.
 * Seiten: /ansatz (ausführlich), Startseite (kompakt), Hubs (bereichsspezifisch über `phaseExamples`).
 */

export interface Phase {
  /** Framework-Name (englisch, wie im Claim). */
  label: string;
  /** Deutscher Titel für Geschäftsleitungen. */
  title: string;
  desc: string;
  result: string;
  /** Wann dieser Einstieg passt. */
  entry: string;
}

export const PHASES: Phase[] = [
  {
    label: 'Architecture & Setup',
    title: 'Zielbild und Systemarchitektur festlegen',
    desc: 'Wir analysieren Zahlen, Abläufe und Systeme und sprechen mit den Personen, die täglich damit arbeiten. Wir prüfen, welche Daten verlässlich sind, und entwerfen den Ablauf mit Automatisierung und KI von Anfang an. Pro Schritt legen wir fest, ob eine Regel, ein Modell oder ein Agent ihn übernimmt, welche Rechte nötig sind und wo ein Mensch freigibt. Dazu kommen der Kontext, den Agenten brauchen (Angebote, Kriterien, Markenregeln), Kennzahlen und Abbruchkriterien.',
    result: 'Ein Zielbild mit Prioritäten, Systemarchitektur, Freigaberegeln und wenigen klaren Kennzahlen.',
    entry: 'Sie wissen noch nicht, wo es sich am meisten lohnt.',
  },
  {
    label: 'Roll-out & Hypercare',
    title: 'Umsetzen und stabil in Betrieb nehmen',
    desc: 'Wir verbinden die Systeme, übernehmen bestehende Daten und bauen Workflows und Agenten. Vor dem Start prüfen wir sie mit echten Fällen, deren richtiges Ergebnis bekannt ist. Danach schlägt ein Agent im laufenden Betrieb zuerst nur vor, und ein Mensch entscheidet wie bisher. Protokolle, Fehlermeldungen und die Übergabe unklarer Fälle an eine Person sind eingerichtet. Anhand der vorher festgelegten Kriterien entscheiden wir gemeinsam, ob es weitergeht. Danach begleiten wir den Betrieb eng (Hypercare).',
    result: 'Die Lösung läuft produktiv, ist dokumentiert und wird überwacht.',
    entry: 'Das Ziel ist klar, es fehlt die Umsetzung.',
  },
  {
    label: 'Enablement',
    title: 'Ihr Team befähigen',
    desc: 'Ihr Team lernt mit eigenen Fällen, was automatisch passiert, wie Vorschläge von KI und Agenten zu prüfen sind und wie Freigaben funktionieren. Dazu gehören freigegebene Werkzeuge statt privater KI-Konten, schriftliche Regeln für Daten und eine klare Zuständigkeit, wer bei Fehlern was tut und wer einen Agenten abstellen kann.',
    result: 'Ihr Team arbeitet selbständig mit der Lösung und behält die Kontrolle.',
    entry: 'Systeme sind vorhanden, werden aber kaum oder uneinheitlich genutzt.',
  },
  {
    label: 'Iteration & Optimization',
    title: 'Laufend verbessern',
    desc: 'Einmal im Monat schauen wir auf die vereinbarten Kennzahlen, die Qualität der Vorschläge, die Korrekturen Ihres Teams und die Kosten pro Fall. Wir passen Regeln, Anweisungen und Datenquellen an. Mehr Spielraum erhält ein Agent erst, wenn er über längere Zeit zuverlässig ist. Gezählt wird gemessener Nutzen, nicht geschätzter. Was nicht wirkt, ändern oder stoppen wir.',
    result: 'Workflows und Agenten werden Schritt für Schritt besser, gemessen an Ihren Zahlen.',
    entry: 'Es läuft, soll aber messbar besser werden.',
  },
];

/** Arbeitsformen (vertragliche Ebene, unabhängig von den Phasen). Preise werden nicht öffentlich genannt. */
export const WORK_MODES = [
  {
    title: 'Performance-Analyse',
    forWhom: 'Wenn Sie wissen möchten, wo es sich am meisten lohnt',
    desc: 'Wir prüfen Marketing, Vertrieb, Daten und Abläufe und zeigen, wo Wachstum heute an Handarbeit hängt und welche Teile sich als System auf KI-Basis bauen lassen. Sie erhalten eine schriftliche Auswertung mit Prioritäten und einem Plan für die nächsten 90 Tage. Die Analyse dauert drei Wochen und ist ein eigener Auftrag mit Festpreis.',
  },
  {
    title: 'Umsetzungsprojekt',
    forWhom: 'Für ein klar umrissenes Vorhaben',
    desc: 'Zum Beispiel ein Lead-System von der Landingpage bis ins CRM, ein aufgeräumter MarTech-Stack oder ein KI-Agent für einen definierten Ablauf, inklusive Tests, Rechten und Freigaben. Umfang, Termin, Festpreis und das Ergebnis, an dem wir die Arbeit abnehmen, stehen vor dem Start fest.',
  },
  {
    title: 'Betrieb und Weiterentwicklung',
    forWhom: 'Wenn das System mit Ihrem Unternehmen wachsen soll',
    desc: 'Wir betreiben und verbessern das System mit Ihrem Team und übernehmen die Verantwortung für eine vereinbarte Kennzahl, etwa qualifizierte Anfragen pro Monat. Jeden Monat legen wir anhand der Zahlen fest, was als Nächstes ausgebaut wird. Sie haben einen festen Ansprechpartner und einen festen Monatspreis.',
  },
];

/** Grundsätze, die in jeder Phase gelten (Seite /ansatz). */
export const PRINCIPLES = [
  { title: 'Zuerst der Engpass', desc: 'Wir beginnen dort, wo heute am meisten verloren geht, nicht dort, wo das nächste Tool lockt.' },
  { title: 'Gemessen an Geschäftszahlen', desc: 'Fortschritt messen wir an Anfragen, Aufträgen, Reaktionszeiten oder eingesparten Stunden, die zu Beginn vereinbart sind. Bei Agenten zählen zusätzlich die Kosten pro korrekt erledigtem Fall.' },
  { title: 'Die einfachste verlässliche Lösung', desc: 'Daten und Ablauf klären wir vor dem Agenten. Oft genügt danach eine Regel. KI setzen wir ein, wo sie mehr leistet als eine Regel.' },
  { title: 'Ihr Team behält die Kontrolle', desc: 'Was nach aussen geht, Geld kostet oder Daten löscht, gibt ein Mensch frei. Jede Aktion eines Agenten ist protokolliert.' },
];

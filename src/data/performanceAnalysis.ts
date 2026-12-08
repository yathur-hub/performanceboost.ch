/**
 * /performance-analyse: Haupteinstieg in die Zusammenarbeit (Marketing und Technology).
 * Bezahltes Paket mit Festpreis, kein Gratis-Audit; der Preis steht nicht auf der Website.
 * Leitidee: Wachstum planbar machen statt zufällig (Claim «Engineering business growth.»).
 * Texte freigegeben vom Inhaber (Seitentext-Entwurf 12/2026). Formularstrecke: LEAD_FLOWS.analyse (src/data/leadFlows.ts).
 */

export const ANALYSIS_PATH = '/performance-analyse';

export const ANALYSIS_HERO = {
  title: 'Wachstum, das man planen kann.',
  intro: 'Die Performance-Analyse zeigt in drei Wochen, wo Ihr Wachstum hängen bleibt, was es Sie kostet und was zuerst zu tun ist.',
  cta: 'Performance-Analyse starten',
  ctaNote: 'Festpreis · Ergebnis in drei Wochen',
};

export const ANALYSIS_PROBLEM = {
  title: 'Wachstum darf kein Zufall sein.',
  paragraphs: [
    'Viele Unternehmen wachsen. Aber kaum eines weiss genau, warum. Ein guter Monat, ein grosser Auftrag, eine Kampagne, die zufällig funktioniert hat.',
    'Wachstum, das zufällig kommt, kann auch zufällig wieder gehen. Und wenn es stockt, weiss niemand, wo anzusetzen ist.',
    'Der Grund liegt selten in einem einzelnen Kanal. Er liegt an den Übergängen: zwischen Kundendaten und Vertrieb, zwischen Marketing und Sales, zwischen Werbung und Erkenntnis. Genau dort setzt die Performance-Analyse an.',
  ],
};

export interface Blocker {
  title: string;
  symptom: string;
  desc: string;
}

export const BLOCKERS: Blocker[] = [
  {
    title: 'Bestandeskunden bringen zu wenig',
    symptom: '«Unsere Kunden kaufen einmal – und dann nicht mehr.»',
    desc: 'Kundendaten sind unvollständig, doppelt oder veraltet. Niemand sieht, wer wann wieder kaufen könnte. So bleibt Umsatz liegen, der bereits in Reichweite wäre – und der günstiger zu gewinnen ist als jeder Neukunde.',
  },
  {
    title: 'Marketing und Sales arbeiten aneinander vorbei',
    symptom: '«Marketing meldet Erfolg, Sales sieht keine Abschlüsse.»',
    desc: 'Beide Teams messen mit eigenen Zahlen. Es fehlt eine klare Übergabe, und Anfragen bleiben liegen. Statt gemeinsam auf Umsatz hinzuarbeiten, arbeitet jedes Team für sich.',
  },
  {
    title: 'Werbung läuft, aber niemand lernt daraus',
    symptom: '«Wir schalten Werbung, wissen aber nicht, welche Botschaft verkauft.»',
    desc: 'Die meisten Unternehmen machen Ads. Wenige lernen daraus. Es fehlt ein System, das zeigt, welche Botschaft, welches Problem und welcher Vorteil Ihnen wirklich Kunden bringt. Dieses Wissen wirkt weit über die Werbung hinaus: im Verkaufsgespräch, auf der Website, im Angebot.',
  },
];

export const BLOCKERS_FOOTNOTE = 'Allen drei Blockaden liegt dasselbe zugrunde: Es wird nicht gemessen, was wirklich zu Umsatz führt.';

export const SCOPE = {
  title: 'Den ganzen Weg – vom ersten Kontakt bis zum Wiederkauf.',
  intro: 'Wir schauen nicht nur auf einen Kanal, sondern auf das Zusammenspiel. Wo Spezialisten nur ihren Teil sehen, sehen wir die Übergänge.',
  items: [
    { title: 'Gespräche', desc: 'mit Geschäftsleitung, Marketing und Sales' },
    { title: 'Kundendaten und CRM', desc: 'Vollständigkeit, Aktualität, Nutzung im Alltag' },
    { title: 'Kennzahlen', desc: 'Was wird gemessen, wer schaut darauf, wer entscheidet damit?' },
    { title: 'Anfragen und Übergabe', desc: 'vom Formular bis zum Angebot, inklusive Reaktionszeiten' },
    { title: 'Messung', desc: 'Website-Analyse, Tracking und Zuordnung zu Umsatz' },
    { title: 'Kampagnen und Botschaften', desc: 'Was läuft, was wirkt, was wird daraus gelernt?' },
  ],
  tools: 'Zum Beispiel Google Analytics 4, Google Tag Manager, Search Console, HubSpot oder Ihr bestehendes CRM.',
};

export const STEPS = [
  { week: 'Woche 1', title: 'Bestandsaufnahme', desc: 'Gespräche mit Geschäftsleitung, Marketing und Sales. Sie geben uns Lesezugang zu den relevanten Systemen.' },
  { week: 'Woche 2', title: 'Auswertung', desc: 'Wir werten Daten und Prozesse aus, erkennen Muster und schätzen, was jede Blockade Sie kostet.' },
  { week: 'Woche 3', title: 'Ergebnis', desc: 'In einem Workshop mit der Geschäftsleitung legen wir die Ergebnisse vor und klären die Reihenfolge.' },
];

export const STEPS_EFFORT = 'Ihr interner Aufwand: rund 4 bis 6 Stunden, verteilt auf die drei Wochen.';

export const DELIVERABLES = {
  title: 'Eine Entscheidungsgrundlage, keinen 60-seitigen Bericht.',
  items: [
    { title: 'Die drei grössten Blockaden', desc: 'in Ihrem Unternehmen, mit geschätzter Auswirkung in Franken' },
    { title: 'Eine klare Reihenfolge', desc: 'was zuerst, was später, was gar nicht' },
    { title: 'Ein 90-Tage-Plan', desc: 'mit konkreten Massnahmen und Verantwortlichkeiten' },
    { title: 'Gemeinsame Kennzahlen', desc: 'mit denen Marketing und Sales Wachstum künftig steuern' },
    { title: 'Ein Ergebnis-Workshop', desc: 'mit der Geschäftsleitung' },
  ],
  outro: 'Danach wissen Sie, wo Ihr Wachstum hängen bleibt – und wie Sie es planbar machen.',
};

export const NOT_FREE = {
  title: 'Warum wir die Analyse nicht verschenken',
  lead: 'Eine gute Diagnose ist Arbeit.',
  paragraphs: [
    'Kostenlose Analysen enden meist mit einer Empfehlung für genau das, was der Anbieter verkauft. Wir gehen den anderen Weg.',
    'Die Performance-Analyse ist ein eigenständiges, bezahltes Paket mit festem Umfang und festem Preis, vereinbart vor dem Start. Dafür erhalten Sie eine unabhängige Diagnose, die sich an Ihrem Unternehmen orientiert und nicht an unserem Angebot.',
    'Das Ergebnis gehört Ihnen. Sie entscheiden danach frei, ob Sie selbst umsetzen, mit uns oder mit einem anderen Partner.',
  ],
};

export const FIT = {
  yes: [
    'ein bestehendes Marketing und einen Vertrieb haben, aber nicht das erwartete Wachstum',
    'wachsen, aber nicht genau wissen, warum, und es planbarer machen wollen',
    'bereits Kunden und Daten haben, die mehr hergeben könnten',
    'als B2B-Dienstleister, Onlinehändler oder Industriebetrieb tätig sind',
  ],
  no: ['noch keine Kunden oder Daten haben, die sich auswerten lassen', 'nur eine neue Kampagne oder eine neue Website suchen'],
};

export const WHY_US = {
  title: 'Wir finden Blockaden schnell, weil wir sie schon oft gesehen haben.',
  paragraphs: [
    'Seit über acht Jahren arbeiten wir im Projektgeschäft: mit B2B- und B2C-Unternehmen, Stiftungen und international tätigen Gruppen. Die Ausgangslagen sind verschieden, die Blockaden ähneln sich. Deshalb erkennen wir sie schneller und wissen aus Erfahrung, welche Schritte nötig sind.',
    'Und wir bleiben nicht bei der Diagnose stehen. Wir können umsetzen, was wir empfehlen: Daten, Prozesse, Messung und Kampagnen. Darum sind unsere Empfehlungen umsetzbar und keine Theorie.',
  ],
};

export const NEXT_OPTIONS = {
  title: 'Sie entscheiden, wie es weitergeht.',
  items: [
    { title: 'Selbst umsetzen', desc: 'Sie erhalten einen Plan, mit dem Ihr Team direkt arbeiten kann.' },
    { title: 'Umsetzungsprojekt', desc: 'Wir lösen die wichtigste Blockade gemeinsam mit Ihnen, zum Festpreis.' },
    { title: 'Laufende Betreuung', desc: 'Wir betreiben das System mit Ihnen weiter, als Monatsmandat.' },
  ],
  outro:
    'Ein System, das laufend lernt, welche Botschaft verkauft und wo Anfragen verloren gehen, braucht Betrieb. Das macht Wachstum nicht einmalig besser, sondern dauerhaft planbar.',
};

export const ANALYSIS_FAQ = [
  {
    q: 'Was kostet die Performance-Analyse?',
    a: 'Sie hat einen Festpreis. Wir offerieren ihn nach einem ersten Gespräch, abhängig von Grösse und Ausgangslage Ihres Unternehmens. Es gibt keine Nachforderungen.',
  },
  { q: 'Wie viel Zeit braucht es von unserer Seite?', a: 'Rund 4 bis 6 Stunden über drei Wochen: Gespräche, Zugänge und der Ergebnis-Workshop.' },
  {
    q: 'Wie gehen Sie mit unseren Daten und Zugängen um?',
    a: 'Wir arbeiten mit Lesezugriff, nur so lange wie nötig und vertraulich. Auf Wunsch unterzeichnen wir eine Geheimhaltungsvereinbarung.',
  },
  { q: 'Müssen wir danach mit Ihnen umsetzen?', a: 'Nein. Das Ergebnis gehört Ihnen, und Sie entscheiden frei, wer umsetzt.' },
  {
    q: 'Was, wenn Sie keine Blockade finden?',
    a: 'Dann wissen Sie, dass Ihr Wachstum auf einer soliden Basis steht, und erhalten die Kennzahlen, mit denen Sie es weiter steuern.',
  },
  {
    q: 'Worin unterscheidet sich das von einem Marketing-Audit?',
    a: 'Ein Audit prüft meist einen Kanal. Wir schauen auf das Zusammenspiel von Daten, Marketing und Vertrieb und darauf, was das in Franken bedeutet.',
  },
];

export const ANALYSIS_CLOSING = {
  title: 'Machen Sie Ihr Wachstum planbar.',
  intro: 'In einem ersten Gespräch klären wir Ihre Ausgangslage und ob die Performance-Analyse für Sie passt.',
  points: [
    'Wir klären Ihre Ausgangslage und welche Blockade Sie vermuten.',
    'Sie erfahren, wie die Analyse bei Ihnen abläuft und was sie kostet.',
    'Vor dem Start erhalten Sie eine Offerte mit Festpreis. Sie entscheiden danach.',
  ],
  pointsTitle: 'So geht es weiter',
  stepsTitle: 'In drei Schritten zum Start',
};

/**
 * Positionierung «Externe Wachstumsabteilung» (docs/wachstumsabteilung/01-strategie.md).
 *
 * Zentrale Quelle für: Weg zum Wachstum (Hero), Growth Operating Model, Wachstumsfelder, Zusammenarbeitsmodelle,
 * Verantwortlichkeiten und Abgrenzung. Verwendet auf Startseite, /wachstumsabteilung, /wachstumsfelder, /ansatz,
 * /performance-analyse, /referenzen, Leistungsseiten, Mega-Menü und Footer.
 *
 * Regeln: keine Preise, Laufzeiten, Kapazitäten, Reaktionszeiten oder Ergebnisgarantien. Beispiele sind als Beispiel
 * gekennzeichnet. Eigene redaktionelle Formate von Media gehören nicht zu den Wachstumsfeldern.
 */
import type { DivisionId } from './divisions';

export const GROWTH_PATH = '/wachstumsabteilung';
export const FIELDS_PATH = '/wachstumsfelder';

/* ------------------------------------------------------------------ Weg zum Wachstum (Hero-Grafik der Startseite) */

export const GROWTH_PATH_STATIONS: { field: GrowthFieldId; name: string; effect: string }[] = [
  { field: 'strategie', name: 'Strategie', effect: 'Klar, wen Sie gewinnen wollen' },
  { field: 'nachfrage', name: 'Nachfrage', effect: 'Die Richtigen melden sich' },
  { field: 'vertrieb', name: 'Vertrieb', effect: 'Anfragen werden Aufträge' },
];

/* ------------------------------------------------------------------ Geschäftliche Ausgangslage */

export const SITUATION = {
  statement:
    'Viele Unternehmen haben Marketing, einen Vertrieb und gute Software. Was fehlt, ist jemand, der daraus ein System macht und dafür die Verantwortung trägt.',
  title: 'Woran Wachstum in etablierten Unternehmen hängen bleibt',
  intro: 'Selten fehlt es an Ideen oder Einsatz. Häufiger fehlt eine Stelle, bei der alles zusammenläuft.',
  items: [
    { title: 'Niemand koordiniert das Ganze', desc: 'Es gibt Massnahmen, aber keine gemeinsame Reihenfolge. Entschieden wird nach Dringlichkeit, und am Ende landet die Koordination bei der Geschäftsleitung.' },
    { title: 'Marketing und Vertrieb arbeiten getrennt', desc: 'Das Marketing zählt Anfragen, der Vertrieb zählt Abschlüsse. Welche Anfragen zu guten Kunden wurden, erfährt niemand.' },
    { title: 'Mehrere Dienstleister, kein Gesamtbild', desc: 'Werbung, Website, Film und CRM liegen bei verschiedenen Anbietern. Jeder erledigt seinen Teil, für das Zusammenspiel ist keiner zuständig.' },
    { title: 'Abläufe hängen an einzelnen Personen', desc: 'Offerten, Nachfassen und Auswertungen brauchen viel Handarbeit. Mit jedem zusätzlichen Auftrag wächst der Aufwand mit.' },
    { title: 'Entscheide ohne verlässliche Zahlen', desc: 'Kundendaten liegen in mehreren Systemen und widersprechen sich. Wohin der nächste Franken gehört, bleibt eine Frage des Gefühls.' },
    { title: 'Die Fachleute fehlen im eigenen Haus', desc: 'Strategie, Kampagnen, Inhalte, CRM und Daten verlangen verschiedene Berufe. Für ein KMU lohnt es sich selten, alle davon fest anzustellen.' },
  ],
};

/* ------------------------------------------------------------------ Growth Operating Model */

export interface ModelStep {
  id: string;
  title: string;
  question: string;
  desc: string;
  /** Was danach vorliegt. */
  result: string;
  /** Wer entscheidet. */
  decision: string;
  /** Durchgehendes, illustratives Beispiel. */
  example: string;
}

export const OPERATING_MODEL = {
  title: 'Wie aus einem Unternehmensziel messbare Arbeit wird',
  intro:
    'Unser Growth Operating Model ist der Ablauf, nach dem wir planen, umsetzen und verbessern. Es beginnt bei Ihren Zielen und kommt nach jeder Runde dorthin zurück.',
  exampleGoal: 'Ein Industriebetrieb will im Servicegeschäft wachsen, weil es besser planbar ist als das Projektgeschäft.',
  exampleNote: 'Beispiel zur Veranschaulichung, kein Kundenprojekt',
  steps: [
    {
      id: 'analyse',
      title: 'Analyse',
      question: 'Wo stehen wir, und was bremst?',
      desc: 'Wir klären mit der Geschäftsleitung das Ziel und schauen uns Markt, Angebot, Marketing, Vertrieb, Systeme und Daten an. Daraus wird sichtbar, wo heute Anfragen, Zeit oder Umsatz verloren gehen.',
      result: 'Ein gemeinsames Bild der Ausgangslage und die Kennzahlen, an denen wir uns messen',
      decision: 'Sie legen die Geschäftsziele fest.',
      example: 'Viele Bestandskunden haben eine Anlage, aber keinen Servicevertrag. Im CRM ist das nicht ersichtlich.',
    },
    {
      id: 'priorisierung',
      title: 'Priorisierung',
      question: 'Was bringt am meisten, und was muss zuerst kommen?',
      desc: 'Jede Initiative wird nach Wirkung, Aufwand und Abhängigkeiten beurteilt und kommt in den Growth Backlog, die gemeinsame Liste aller Vorhaben. Was zuoberst steht, wird zur Roadmap.',
      result: 'Eine Roadmap mit begründeter Reihenfolge, auch mit dem, was wir vorerst weglassen',
      decision: 'Wir schlagen vor, Sie entscheiden über Reihenfolge und Budget.',
      example: 'Zuerst die Anlagedaten bereinigen, dann Bestandskunden ansprechen. Eine Kampagne für Neukunden kommt später.',
    },
    {
      id: 'umsetzung',
      title: 'Umsetzung',
      question: 'Wer macht was bis wann?',
      desc: 'Wir setzen die Initiativen selbst um und koordinieren Ihr Team und bestehende Partner. Marketing, Vertrieb und Technik arbeiten dabei am selben Vorhaben statt an drei getrennten.',
      result: 'Kampagnen, Inhalte, Abläufe und Systeme, die im Betrieb funktionieren',
      decision: 'Wir führen die Umsetzung, Sie geben frei, was nach aussen geht oder Geld kostet.',
      example: 'Das CRM zeigt Anlagen ohne Vertrag, der Innendienst erhält eine Anrufliste, Kunden erhalten ein klares Serviceangebot.',
    },
    {
      id: 'messung',
      title: 'Messung',
      question: 'Was ist tatsächlich passiert?',
      desc: 'Wir verfolgen den Weg von der ersten Anfrage bis zum Auftrag, soweit Ihre Systeme es zulassen. Die Zahlen kommen laufend aus den Systemen und werden nicht einmal im Jahr zusammengesucht.',
      result: 'Eine Auswertung, die Marketing, Vertrieb und Geschäftsleitung gleich lesen',
      decision: 'Wir verantworten die Messung und benennen, wo sie Lücken hat.',
      example: 'Gezählt werden Gespräche, Offerten und neue Verträge pro Anlagentyp.',
    },
    {
      id: 'bewertung',
      title: 'Bewertung',
      question: 'Hat es dem Geschäftsziel geholfen?',
      desc: 'Im Business Review besprechen wir die Ergebnisse mit der Geschäftsleitung. Es geht um Aufträge, Kosten und Aufwand und darum, was wir über Ihren Markt gelernt haben.',
      result: 'Ein Entscheid pro Initiative, ob sie ausgebaut, angepasst oder beendet wird',
      decision: 'Wir beurteilen und empfehlen, entschieden wird gemeinsam.',
      example: 'Kunden mit älteren Anlagen schliessen eher ab. Bei neuen Anlagen lohnt sich der Anruf noch nicht.',
    },
    {
      id: 'optimierung',
      title: 'Optimierung',
      question: 'Was verbessern wir als Nächstes?',
      desc: 'Was wirkt, wird ausgebaut und wo möglich automatisiert. Was nicht wirkt, stoppen wir. Neue Erkenntnisse gehen zurück in den Backlog, und die nächste Runde beginnt.',
      result: 'Aktualisierte Prioritäten und Abläufe, die mit jeder Runde weniger Handarbeit brauchen',
      decision: 'Wir passen laufend an, grössere Richtungswechsel entscheiden Sie.',
      example: 'Das CRM meldet künftig selbst, wenn eine Anlage das Alter erreicht, in dem ein Vertrag sinnvoll wird.',
    },
  ] as ModelStep[],
  relation: 'Das Modell steuert die Zusammenarbeit als Ganzes. Einzelne Projekte aus der Roadmap laufen in vier Phasen ab, die wir unter Arbeitsweise beschreiben.',
};

/* ------------------------------------------------------------------ Wachstumsfelder */

export type GrowthFieldId = 'strategie' | 'nachfrage' | 'vertrieb' | 'marke' | 'infrastruktur';

export interface GrowthField {
  id: GrowthFieldId;
  title: string;
  /** Kurzform für Menü und Marken. */
  short: string;
  /** Das Problem in einem Satz, aus Sicht der Geschäftsleitung. */
  problem: string;
  problemText: string;
  lever: string;
  /** Was wir tun, als Fliesstext. */
  approach: string;
  /** Kurzname sowie Verlust und Gewinn für die Hero-Grafik. */
  name: string;
  loss: string;
  gain: string;
  /** Bildtexte der Grafik im Abschnitt (Heute, Danach). */
  visual: { before: string; after: string };
  outcome: string;
  divisions: DivisionId[];
  links: { label: string; href: string }[];
  /** Abgrenzung oder Hinweis. */
  note?: string;
}

export const GROWTH_FIELDS: GrowthField[] = [
  {
    id: 'strategie',
    name: 'Strategie',
    loss: 'Geld geht an Kunden, die nicht passen',
    gain: 'Alle arbeiten für dieselben Zielkunden',
    title: 'Wachstumsstrategie und Positionierung',
    short: 'Strategie und Positionierung',
    problem: 'Wir machen vieles, aber ohne gemeinsame Richtung.',
    problemText:
      'Wenn nicht geklärt ist, welche Kunden ein Unternehmen gewinnen will und warum sie sich für dieses Angebot entscheiden sollen, konkurrieren alle Massnahmen um dasselbe Budget. Das Marketing spricht dann alle an, und der Vertrieb erklärt jedes Mal von vorne.',
    lever: 'Eine klare Wahl von Zielkunden, Angebot und Reihenfolge. Sie gibt vor, was sich lohnt und was Sie weglassen können.',
    approach:
      'Wir untersuchen Ihren Markt, den Wettbewerb und Ihre besten Kunden. Daraus erarbeiten wir mit der Geschäftsleitung, für wen Ihr Angebot gemacht ist und was Sie künftig weglassen. Das Ergebnis halten wir als Plan mit Zielen, Kennzahlen und Reihenfolge fest. Ändert sich der Markt, führen wir den Plan nach.',
    visual: { before: 'Jede Massnahme verfolgt ihr eigenes Ziel.', after: 'Alle Massnahmen richten sich auf dieselben Zielkunden.' },
    outcome: 'Eine Wachstumsplanung, nach der Geschäftsleitung, Marketing und Vertrieb gemeinsam entscheiden.',
    divisions: ['marketing'],
    links: [
      { label: 'Marketing- und Wachstumsstrategie', href: '/leistungen/growth-strategy' },
      { label: 'Performance-Analyse', href: '/performance-analyse' },
    ],
  },
  {
    id: 'nachfrage',
    name: 'Nachfrage',
    loss: 'Gute Kunden kennen Sie nicht',
    gain: 'Kunden finden Sie auf mehreren Wegen',
    title: 'Nachfrage und Kundengewinnung',
    short: 'Nachfrage und Kundengewinnung',
    problem: 'Neue Kunden kommen vor allem über Empfehlungen.',
    problemText:
      'Empfehlungen sind wertvoll, aber sie lassen sich nicht steuern. Wer zusätzlich Werbung schaltet, sieht oft Klicks und Kosten, jedoch nicht, welche davon zu Aufträgen führten. So lässt sich Wachstum kaum planen.',
    lever: 'Ein Weg zu neuen Kunden, dessen Kosten Sie kennen, vom ersten Kontakt bis zur Anfrage.',
    approach:
      'Wir bauen mehrere Wege zu neuen Kunden auf. Kampagnen auf Google, Meta und LinkedIn erreichen Menschen, die einen Anbieter suchen oder bald einen brauchen. Gute Inhalte sorgen dafür, dass Sie bei Google und in KI-Antworten gefunden werden. Ihre Landingpage oder Ihr Onlineshop führt dann zur Anfrage oder zum Kauf, und Sie sehen, was jeder Weg kostet.',
    visual: { before: 'Neue Anfragen hängen von Empfehlungen ab.', after: 'Empfehlungen bleiben wichtig, sind aber nur noch einer von mehreren Wegen.' },
    outcome: 'Anfragen aus mehreren Quellen und eine Budgetverteilung, die sich nach Aufträgen richtet.',
    divisions: ['marketing', 'studios'],
    links: [
      { label: 'Performance Marketing und Google Ads', href: '/leistungen/demand-generation' },
      { label: 'Leadgenerierung, SEO und GEO', href: '/leistungen/lead-generation' },
      { label: 'E-Commerce Performance', href: '/leistungen/ecommerce-performance' },
    ],
  },
  {
    id: 'vertrieb',
    name: 'Vertrieb',
    loss: 'Anfragen bleiben liegen',
    gain: 'Jede Anfrage hat jemanden, der sie führt',
    title: 'Vertrieb und Revenue Operations',
    short: 'Vertrieb und Revenue Operations',
    problem: 'Anfragen sind da, aber zu wenige werden zu Aufträgen.',
    problemText:
      'Zwischen Anfrage und Auftrag geht viel verloren, weil Antworten zu lange dauern, das Nachfassen an einzelnen Personen hängt und Bestandskunden niemandem gehören. Mehr Werbung verstärkt dieses Problem nur.',
    lever: 'Ein Verkaufsprozess mit klaren Übergaben, in dem Marketing, Vertrieb und Kundenbetreuung dieselben Daten nutzen. In der Fachsprache heisst das Revenue Operations.',
    approach:
      'Wir legen mit Ihrem Team fest, wer eine Anfrage übernimmt und was danach passiert. Dieser Ablauf kommt ins CRM, damit Marketing, Vertrieb und Kundenbetreuung dieselben Daten sehen. Erinnerungen ans Nachfassen und Vorlagen für Offerten nehmen dem Vertrieb Arbeit ab. In der Fachsprache heisst das Revenue Operations.',
    visual: { before: 'Nach der Anfrage reisst der Ablauf ab, und jede Stelle führt ihre eigene Liste.', after: 'Eine Anfrage läuft ohne Unterbruch bis zum Auftrag, und alle sehen denselben Stand.' },
    outcome: 'Eine Übersicht über alle Verkaufschancen und ein Vertrieb, der mehr Zeit für Gespräche hat.',
    divisions: ['technology', 'marketing'],
    links: [
      { label: 'Revenue Operations und CRM', href: '/leistungen/revenue-operations' },
      { label: 'Sales Enablement', href: '/leistungen/sales-enablement' },
      { label: 'Marketing Automation', href: '/leistungen/marketing-automation' },
      { label: 'Kundenbindung und Wiederkäufe', href: '/leistungen/customer-retention' },
    ],
  },
  {
    id: 'marke',
    name: 'Marke',
    loss: 'Ihr Auftritt wirkt austauschbar',
    gain: 'Man erkennt, wofür Sie stehen',
    title: 'Marke und Kommunikation',
    short: 'Marke und Kommunikation',
    problem: 'Man sieht von aussen nicht, wie gut wir sind.',
    problemText:
      'Viele etablierte Unternehmen leisten mehr, als ihr Auftritt zeigt. Kunden und Fachkräfte vergleichen heute online, lange bevor sie sich melden. Wer dort austauschbar wirkt, kommt gar nicht erst in die Auswahl.',
    lever: 'Filme, Bilder und Botschaften, die zeigen, wie Sie arbeiten und wofür Sie stehen, und die in Kampagnen, Verkauf und Rekrutierung verwendet werden.',
    approach:
      'Aus der Positionierung leiten wir ab, was Kunden und Fachkräfte über Sie wissen sollen. Das zeigen wir mit Filmen, Produktvideos und Fotos aus Ihrem Betrieb. Führungspersonen bauen wir als Fachstimme auf. Das Material planen wir so, dass Kampagnen, Verkauf und Rekrutierung es gemeinsam nutzen können.',
    visual: { before: 'Von aussen sehen alle Anbieter ähnlich aus.', after: 'Ihr Unternehmen ist auf den ersten Blick erkennbar.' },
    outcome: 'Ein Auftritt, der dem Vertrieb Türen öffnet und Bewerbenden ein ehrliches Bild gibt.',
    divisions: ['studios', 'media'],
    links: [
      { label: 'Unternehmens- und Markenfilme', href: '/studios/corporate-brand-films' },
      { label: 'Commercials und Produktvideos', href: '/studios/commercials-produktvideos' },
      { label: 'Employer Branding und Recruiting', href: '/studios/employer-branding-recruiting' },
      { label: 'Personal Branding', href: '/media/personal-branding' },
    ],
    note: 'Eigene redaktionelle Formate von Media gehören nicht dazu. Sie entstehen unabhängig von Kundenaufträgen.',
  },
  {
    id: 'infrastruktur',
    name: 'Technologie',
    loss: 'Zeit geht in Handarbeit verloren',
    gain: 'Daten fliessen, Routine läuft automatisch',
    title: 'Technologie, Daten und Prozesse',
    short: 'Technologie, Daten und Prozesse',
    problem: 'Mit jedem Auftrag wächst die Handarbeit.',
    problemText:
      'Daten werden abgetippt, Berichte von Hand zusammengestellt, und jedes Programm kennt nur einen Teil der Wahrheit. Solange das so bleibt, braucht mehr Umsatz immer auch mehr Verwaltung.',
    lever: 'Verbundene Systeme mit einer verlässlichen Datenbasis. Darauf laufen wiederkehrende Schritte automatisch, zum Beispiel das Einordnen neuer Anfragen oder die Vorbereitung eines Kundengesprächs.',
    approach:
      'Wir verbinden CRM, Website, Buchhaltung und weitere Programme, damit Angaben nicht mehrfach erfasst werden. Auswertungen zeigen danach den Weg vom ersten Kontakt bis zum Auftrag. Wiederkehrende Schritte laufen automatisch, etwa das Einordnen neuer Anfragen. Wo KI-Agenten mitarbeiten, gibt Ihr Team frei, was nach aussen geht.',
    visual: { before: 'Jedes Programm steht für sich. Dazwischen wird abgetippt.', after: 'Alle Programme greifen auf dieselben Daten zu.' },
    outcome: 'Weniger Handarbeit, aktuelle Zahlen und Abläufe, die auch bei mehr Volumen funktionieren.',
    divisions: ['technology'],
    links: [
      { label: 'MarTech-Stack und Integration', href: '/leistungen/martech-stack' },
      { label: 'Tracking, Attribution und Reporting', href: '/leistungen/data-analytics' },
      { label: 'Prozessautomatisierung', href: '/loesungen/prozessautomatisierung' },
      { label: 'KI-Agenten und Workflows', href: '/leistungen/ki-agenten' },
      { label: 'Governance für KI', href: '/leistungen/ki-im-unternehmen' },
    ],
  },
];

export const getField = (id: GrowthFieldId) => GROWTH_FIELDS.find((f) => f.id === id)!;

/** Wachstumsfeld einer bestehenden Leistungsseite (/leistungen/<slug>), für den Rückverweis auf das Gesamtbild. */
export const SERVICE_FIELD: Record<string, GrowthFieldId> = {
  'growth-strategy': 'strategie',
  'demand-generation': 'nachfrage',
  'lead-generation': 'nachfrage',
  'ecommerce-performance': 'nachfrage',
  'dtc-growth-acquisition': 'nachfrage',
  'paid-social-ecommerce': 'nachfrage',
  'customer-retention': 'vertrieb',
  'sales-enablement': 'vertrieb',
  'revenue-operations': 'vertrieb',
  'marketing-automation': 'vertrieb',
  'data-analytics': 'infrastruktur',
  'martech-stack': 'infrastruktur',
  'ai-automation': 'infrastruktur',
  'ki-agenten': 'infrastruktur',
};

/* ------------------------------------------------------------------ Zusammenarbeitsmodelle */

export interface CollaborationModel {
  id: 'assessment' | 'enablement' | 'department';
  name: string;
  /** Deutsche Bezeichnung. */
  german: string;
  forWhom: string;
  desc: string;
  scope: string[];
  result: string;
  /** Art der Zusammenarbeit (ohne Preise, Laufzeiten oder Kapazitäten). */
  form: string;
  link: { label: string; href: string };
  core?: boolean;
}

export const MODELS: CollaborationModel[] = [
  {
    id: 'assessment',
    name: 'Growth Assessment',
    german: 'Analysieren und priorisieren',
    forWhom: 'Sie möchten wissen, wo Ihr Wachstum hängen bleibt und was zuerst zu tun ist.',
    desc: 'Wir untersuchen Geschäftsmodell, Marktbearbeitung, Vertrieb, Systeme und Daten im Zusammenhang. Durchgeführt wird das Growth Assessment als Performance-Analyse.',
    scope: ['Geschäftsmodell, Marktbearbeitung und Positionierung', 'Marketing, Vertrieb und Customer Journey', 'Systeme, Datenqualität und Messbarkeit', 'Organisatorische Engpässe und Prioritäten'],
    result: 'Eine priorisierte Wachstumsroadmap, mit der Sie auch ohne uns weiterarbeiten können.',
    form: 'Eigenständiger, abgeschlossener Auftrag',
    link: { label: 'Zur Performance-Analyse', href: '/performance-analyse' },
  },
  {
    id: 'enablement',
    name: 'Growth Enablement',
    german: 'Strukturen aufbauen',
    forWhom: 'Sie wissen, was fehlt, und möchten es sauber aufbauen lassen.',
    desc: 'Wir bauen die Teile auf, die Ihr Unternehmen für Wachstum braucht, stimmen sie aufeinander ab und übergeben sie an Ihr Team.',
    scope: ['Marketingstrategie und digitale Kundengewinnung', 'CRM, Vertriebssysteme und Websites', 'Tracking, Reporting und Attribution', 'Filme, Fotos und Inhalte', 'Automatisierung und KI-gestützte Abläufe', 'Schulung Ihrer Mitarbeitenden'],
    result: 'Funktionierende, aufeinander abgestimmte Wachstumsstrukturen, die Ihr Team selbst bedienen kann.',
    form: 'Projekt mit vereinbartem Umfang und Ergebnis',
    link: { label: 'So laufen Projekte ab', href: '/ansatz' },
  },
  {
    id: 'department',
    name: 'External Growth Department',
    german: 'Externe Wachstumsabteilung, laufend geführt',
    forWhom: 'Sie möchten die Wachstumsfunktion laufend geführt haben, ohne sie intern vollständig aufzubauen.',
    desc: 'Wir übernehmen Planung, Koordination und Umsetzung Ihrer Wachstumsaktivitäten als fester Teil Ihrer Organisation, in enger Abstimmung mit der Geschäftsleitung.',
    scope: ['Wachstumsplanung mit gemeinsamen Zielen und Kennzahlen', 'Führung des Growth Backlogs und der Prioritäten', 'Operative Umsetzung der vereinbarten Initiativen', 'Koordination von Marketing, Vertrieb und Technologie', 'Business Reviews und laufende Optimierung'],
    result: 'Eine Wachstumsfunktion, die plant, umsetzt und dazulernt, mit einer verantwortlichen Ansprechperson.',
    form: 'Langfristige, integrierte Zusammenarbeit',
    link: { label: 'So funktioniert die Zusammenarbeit', href: GROWTH_PATH },
    core: true,
  },
];

export const MODELS_NOTE =
  'Die Modelle bauen aufeinander auf, sind aber einzeln buchbar. Umfang und Preis jeder Zusammenarbeit halten wir vor dem Start schriftlich fest.';

/* ------------------------------------------------------------------ Seite /wachstumsabteilung */

export const DEPARTMENT_PAGE = {
  hero: {
    title: 'Ihre externe Wachstumsabteilung.',
    intro:
      'Wir übernehmen Aufbau, Führung und Weiterentwicklung Ihrer Wachstumsaktivitäten. Strategie, Marketing, Vertrieb und Technologie laufen an einer Stelle zusammen und richten sich nach den Zielen Ihres Unternehmens.',
  },
  definition: {
    title: 'Was eine externe Wachstumsabteilung ist',
    paragraphs: [
      'Eine externe Wachstumsabteilung übernimmt die Aufgaben, die in grossen Unternehmen eine eigene Abteilung für Marketing, Vertriebsentwicklung und digitale Systeme erledigt. Sie plant, wie das Unternehmen wachsen soll, setzt die Massnahmen um und misst, was sie bewirken.',
      'Für viele Unternehmen lohnt es sich nicht, alle diese Kompetenzen fest anzustellen. Sie einzeln einzukaufen, löst das Problem nur zur Hälfte, weil dann jemand im Haus die Anbieter koordinieren muss. Wir übernehmen beides, die Führung und die Arbeit.',
    ],
  },
  responsibilities: {
    title: 'Wer wofür verantwortlich ist',
    intro: 'Sie behalten die unternehmerischen Entscheide. Wir sorgen dafür, dass daraus koordinierte Arbeit wird. Den genauen Umfang vereinbaren wir vor dem Start.',
    columns: [
      { title: 'Sie entscheiden', items: ['Unternehmensziele und Budget', 'Angebot, Preise und Märkte', 'Freigabe von allem, was in Ihrem Namen nach aussen geht'] },
      { title: 'Gemeinsam festgelegt', items: ['Wachstumsziele und Kennzahlen', 'Prioritäten und Roadmap', 'Aufgabenteilung mit Ihrem Team', 'Beurteilung der Ergebnisse im Business Review'] },
      { title: 'Wir verantworten', items: ['Wachstumsplanung und Growth Backlog', 'Koordination aller Beteiligten', 'Umsetzung der vereinbarten Initiativen', 'Messung, Auswertung und Dokumentation'] },
    ],
  },
  integration: {
    title: 'So arbeiten wir in Ihrem Unternehmen mit',
    intro: 'Extern heisst für uns, dass Sie die Stellen nicht selbst aufbauen müssen. Im Alltag arbeiten wir so nah an Ihrem Betrieb wie eine interne Abteilung.',
    items: [
      { title: 'Direkter Draht zur Geschäftsleitung', desc: 'Wachstum betrifft Angebot, Preise und Prioritäten. Deshalb besprechen wir Ziele und Ergebnisse mit den Personen, die darüber entscheiden.' },
      { title: 'Ihr Team bleibt beteiligt', desc: 'Marketing, Vertrieb und Innendienst kennen Ihre Kunden am besten. Wir klären mit ihnen, wer was übernimmt, und entlasten dort, wo Zeit oder Fachwissen fehlt.' },
      { title: 'Bestehende Partner werden eingebunden', desc: 'Arbeiten Sie gut mit einer Agentur oder einem IT-Dienstleister zusammen, kann das so bleiben. Wir koordinieren, damit alle auf dasselbe Ziel hinarbeiten.' },
      { title: 'Alles bleibt nachvollziehbar', desc: 'Werbekonten, Daten, Auswertungen und Dokumentation sind für Sie einsehbar. Ihr Team kann damit weiterarbeiten, wenn Sie Aufgaben später selbst übernehmen.' },
    ],
  },
  steering: {
    title: 'Strategische und operative Steuerung',
    intro: 'Damit Planung und Tagesgeschäft nicht auseinanderlaufen, steuern wir auf drei Ebenen.',
    levels: [
      { label: 'Richtung', title: 'Wachstumsplanung', desc: 'Mit der Geschäftsleitung legen wir Ziele, Schwerpunkte und Kennzahlen fest und überprüfen, ob sie noch stimmen.' },
      { label: 'Reihenfolge', title: 'Growth Backlog und Roadmap', desc: 'Alle Vorhaben stehen in einer gemeinsamen Liste, beurteilt nach Wirkung, Aufwand und Abhängigkeiten. Sie sehen jederzeit, woran gearbeitet wird und warum.' },
      { label: 'Ergebnis', title: 'Business Review', desc: 'Jeden Monat schauen wir auf die vereinbarten Zahlen und entscheiden, was ausgebaut, angepasst oder beendet wird.' },
    ],
  },
  comparison: {
    title: 'Was anders ist als bei einem Agenturmandat',
    intro: 'Eine gute Agentur erledigt vereinbarte Leistungen in ihrem Fachgebiet. Das ist richtig, wenn Sie genau wissen, was Sie brauchen. Eine Wachstumsabteilung beginnt eine Stufe früher.',
    classic: 'Klassisches Agenturmandat',
    ours: 'Externe Wachstumsabteilung',
    rows: [
      { topic: 'Ausgangspunkt', classic: 'Ein Briefing für einen Kanal oder ein Projekt.', next: 'Ihr Geschäftsziel. Welche Massnahme dafür richtig ist, klären wir gemeinsam.' },
      { topic: 'Umfang', classic: 'Ein vereinbartes Paket an Leistungen, zum Beispiel Kampagnen oder Inhalte.', next: 'Die Initiativen mit der höchsten Priorität, ob im Marketing, im Vertrieb oder in den Systemen.' },
      { topic: 'Koordination', classic: 'Liegt bei Ihnen, vor allem wenn mehrere Anbieter beteiligt sind.', next: 'Liegt bei uns. Sie haben eine Ansprechperson für das Ganze.' },
      { topic: 'Messgrösse', classic: 'Kennzahlen des Kanals wie Reichweite, Klicks oder Anfragen.', next: 'Kennzahlen Ihres Geschäfts wie Aufträge, Kosten pro Neukunde oder eingesparte Zeit.' },
      { topic: 'Was bleibt', classic: 'Die gelieferten Arbeiten.', next: 'Prozesse, Daten und Systeme, mit denen Ihr Unternehmen auch selbst weiterarbeiten kann.' },
    ],
  },
  fit: {
    title: 'Für wen das Modell passt',
    yes: [
      'Ihr Unternehmen ist etabliert und soll planbarer wachsen.',
      'Marketing, Vertrieb und Systeme sind vorhanden, greifen aber nicht ineinander.',
      'Die Koordination bleibt heute an der Geschäftsleitung hängen.',
      'Sie suchen eine längerfristige Zusammenarbeit und sind bereit, Zahlen offenzulegen.',
    ],
    no: [
      'Sie brauchen eine einzelne Leistung wie einen Film, eine Kampagne oder ein CRM. Das können Sie direkt beauftragen.',
      'Sie suchen die günstigste Lösung für eine klar umrissene Aufgabe.',
      'Angebot oder Geschäftsmodell sind noch nicht am Markt erprobt.',
    ],
  },
  faq: [
    { q: 'Wer arbeitet konkret für uns?', a: 'Yathur Nathan führt das Mandat und arbeitet selbst mit, von der Planung bis zur Umsetzung. Eine externe Wachstumsabteilung ist eine Funktion und kein Versprechen auf eine bestimmte Zahl von Köpfen. Umfang und Schwerpunkte vereinbaren wir vor dem Start, und wenn wir etwas nicht selbst abdecken, sagen wir es Ihnen offen.' },
    { q: 'Ersetzt eine externe Wachstumsabteilung unser Marketingteam?', a: 'Nein. Wenn Sie ein Team haben, arbeiten wir mit ihm zusammen und übernehmen, wofür Zeit oder Fachwissen fehlt. Wenn Sie keines haben, führen wir die Funktion, bis Sie Aufgaben selbst übernehmen möchten.' },
    { q: 'Müssen wir alles an Sie auslagern?', a: 'Nein. Viele Aufgaben sind bei Ihrem Team oder bestehenden Partnern gut aufgehoben. Wichtig ist, dass jemand die Prioritäten setzt und den Überblick behält.' },
    { q: 'Womit beginnt die Zusammenarbeit?', a: 'Mit einem kostenlosen Erstgespräch von 30 Minuten. Danach ist die Performance-Analyse der übliche erste Schritt, weil sie zeigt, wo es sich am meisten lohnt. Ob daraus eine laufende Zusammenarbeit wird, entscheiden Sie auf Basis der Ergebnisse.' },
    { q: 'Garantieren Sie ein bestimmtes Wachstum?', a: 'Nein. Wachstum hängt auch von Angebot, Markt und Ihren eigenen Entscheiden ab. Wir vereinbaren zu Beginn Kennzahlen, zeigen offen, wie sie sich entwickeln, und ändern den Plan, wenn etwas nicht wirkt.' },
    { q: 'Was kostet eine externe Wachstumsabteilung?', a: 'Das hängt vom vereinbarten Umfang ab. Nach dem Erstgespräch oder der Performance-Analyse erhalten Sie eine schriftliche Offerte, in der Umfang und Preis festgehalten sind.' },
    { q: 'Können wir auch nur ein einzelnes Projekt beauftragen?', a: 'Ja. Ein Film, eine Google-Ads-Kampagne oder die Einrichtung eines CRM lassen sich weiterhin einzeln beauftragen, ohne längere Zusammenarbeit.' },
    { q: 'Welche Rolle spielt KI?', a: 'KI nimmt Vorarbeit ab, etwa beim Einordnen von Anfragen, bei der Recherche vor einem Gespräch oder beim Auswerten von Zahlen. Wir setzen sie ein, wo sie verlässlich Zeit spart. Was nach aussen geht, Geld kostet oder Daten löscht, gibt ein Mensch frei.' },
  ],
  closing: {
    title: 'Was soll Ihr Unternehmen als Nächstes erreichen?',
    intro: 'Erzählen Sie uns, wo Sie stehen und wohin Sie wollen. Im Erstgespräch klären wir, ob eine externe Wachstumsabteilung zu Ihrem Unternehmen passt und womit Sie beginnen sollten.',
    cta: 'Zusammenarbeit besprechen',
  },
  seo: {
    title: 'Externe Wachstumsabteilung für KMU | performanceboost',
    description:
      'Eine externe Wachstumsabteilung plant, koordiniert und setzt Marketing, Vertrieb und Technologie um. Aufgabenteilung, Ablauf und Unterschied zur Agentur.',
  },
};

export const FIELDS_PAGE = {
  hero: {
    title: 'Fünf Felder, in denen Wachstum entsteht oder verloren geht.',
    intro: 'Wir ordnen unsere Arbeit nach den Aufgaben Ihres Unternehmens und nicht nach Kanälen oder Werkzeugen. Oft bremst ein einziges Feld alle anderen.',
  },
  link: {
    title: 'Der Engpass liegt oft in einem anderen Feld als vermutet',
    text: 'Zu wenig Umsatz sieht nach einem Marketingproblem aus, und oft bleiben die Anfragen im Vertrieb liegen. Eine neue Kampagne hilft wenig, wenn niemand sieht, welche Kunden sie bringt. Deshalb betrachten wir die Felder zusammen und beginnen dort, wo es am meisten bewirkt.',
  },
  seo: {
    title: 'Wachstumsfelder: wo der Hebel liegt | performanceboost',
    description:
      'Strategie, Kundengewinnung, Vertrieb, Marke und Technologie: Was Wachstum in KMU bremst, wo der Hebel liegt und was wir übernehmen.',
  },
};

/* ------------------------------------------------------------------ Referenzen */

/**
 * Einordnung der Kundenstimmen (Aufgabe, Beitrag, Ergebnis) mit wörtlichen Auszügen aus der jeweiligen Kundenstimme,
 * geprüft in src/lib/__tests__/growth.test.ts. Fehlende Angaben sind bewusst nicht ergänzt, siehe
 * docs/wachstumsabteilung/04-fehlende-fallstudien-angaben.md.
 */
export const REFERENCE_FACTS: Record<string, { fields: GrowthFieldId[]; task: string; contribution: string; outcome: string }> = {
  'simon-karrica': {
    fields: ['nachfrage', 'infrastruktur'],
    task: 'Aufbau unserer digitalen Kundengewinnung',
    contribution: 'Performance Marketing, Technologie und Webentwicklung mit einem klaren Verständnis für unser Geschäftsmodell',
    outcome: 'Strukturen und Prozesse auf, mit denen wir qualifizierte Anfragen planbarer generieren',
  },
  'janis-bloechliger': {
    fields: ['nachfrage', 'marke'],
    task: 'unseren E-Commerce gezielt weiterzuentwickeln',
    contribution: 'Performance Marketing, strategischem Sparring und der Entwicklung passender Ad-Visuals',
    outcome: 'Kampagnen, bei denen Strategie, Umsetzung und kreative Assets aus einer Hand zusammenspielen',
  },
  'tiago-garcia': {
    fields: ['strategie', 'nachfrage', 'infrastruktur'],
    task: 'unsere gesamte digitale Kundengewinnung',
    contribution: 'Von der Strategie über Performance Marketing und Leadgenerierung bis hin zu den technischen Grundlagen',
    outcome: 'konkrete Massnahmen',
  },
  'kathirsan-kathirgamanathan': {
    fields: ['nachfrage', 'marke', 'infrastruktur'],
    task: 'unsere Sichtbarkeit zu erhöhen und kontinuierlich neue Kundenanfragen zu generieren',
    contribution: 'Performance Marketing, MarTech und Webentwicklung bis hin zur Produktion von Videos und Fotos',
    outcome: 'Dadurch greifen Strategie, Kampagnen, Technologie und Content sauber ineinander',
  },
  'sirac-akyol': {
    fields: ['nachfrage'],
    task: 'unser Online-Geschäft strukturiert weiterzuentwickeln',
    contribution: 'auch den Shop, die Customer Journey und die Vermarktung als Ganzes im Blick',
    outcome: 'konkreten Empfehlungen, die wir direkt umsetzen können',
  },
  'ibrahim-akyol': {
    fields: ['nachfrage'],
    task: 'die Performance unseres Onlineshops kontinuierlich weiter',
    contribution: 'Performance Marketing mit einer sehr datengetriebenen Herangehensweise',
    outcome: 'konkrete nächste Schritte für Marketing und Shop',
  },
  'carla-carcaiso': {
    fields: ['marke', 'infrastruktur'],
    task: 'unsere internen Abläufe und unseren digitalen Auftritt',
    contribution: 'ein auf unsere Bedürfnisse zugeschnittenes ERP-System',
    outcome: 'professionelle digitale Strukturen, die unsere Prozesse vereinfachen',
  },
};

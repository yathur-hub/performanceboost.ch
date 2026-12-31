/**
 * Qualifizierende Formularstrecken pro Unterseite (Overlay «Gespräch anfragen»).
 * Ablauf: 2–3 themenspezifische Auswahlfragen → Unternehmensgrösse → Zeitpunkt → Kontaktangaben.
 * Die Strecke wird über den aktuellen Pfad bestimmt (resolveFlow). Antworten gehen lesbar in `message`
 * und strukturiert in `qualification` an n8n (formId `qualifier`, ohne Jahresumsatz).
 *
 * Dachmarke (12/2026): Die allgemeine Strecke fragt zuerst nach dem Anliegen und verzweigt per `routes` in die Strecke
 * des Geschäftsbereichs. Redaktionelle Anliegen (Media) führen auf `EDITORIAL_ROUTE`: Hinweis mit E-Mail-Adresse statt
 * Formular, damit sie nicht als Verkaufs-Lead im CRM landen. Bestehende `title`-Werte bleiben unverändert (GA4 form_name,
 * Cockpit formName).
 */

export interface FlowQuestion {
  id: string;
  label: string;
  hint?: string;
  options: string[];
  /** Mehrfachauswahl erlaubt (mit «Weiter»-Button statt Auto-Weiter). */
  multi?: boolean;
  /**
   * Weiche: Antwort → ID der Strecke, mit der es weitergeht (deren Fragen ersetzen die restlichen Fragen),
   * oder EDITORIAL_ROUTE für redaktionelle Anliegen ohne CRM-Lead.
   */
  routes?: Record<string, string>;
  /** Kurze Begründung unter der Frage («Wozu wir fragen»), damit die Frage nicht wie Datensammeln wirkt. */
  why?: string;
  /** Freitextfrage statt Auswahl (freiwillig, mit «Überspringen»). `options` bleibt leer. */
  freeText?: { placeholder: string };
  /** Viele kurze Antworten (z. B. Branchen): dreispaltig und kompakter. */
  compact?: boolean;
}

/** Ziel der Weiche für redaktionelle Anliegen (Media): kein Formularversand, Hinweis auf die E-Mail-Adresse. */
export const EDITORIAL_ROUTE = 'editorial';

export interface LeadFlow {
  id: string;
  /** Kurztitel im Overlay. */
  title: string;
  questions: FlowQuestion[];
  /** Angabe zur Dauer im Overlay-Titel, Standard «ca. 1 Minute». */
  duration?: string;
  /** Einleitung über der ersten Frage. */
  intro?: { title: string; text: string };
  /** Abweichende Texte im Kontaktschritt. */
  contact?: { title: string; text: string; submitLabel: string; note: string };
  /** Bestätigung gibt die Antworten dieser Fragen wörtlich zurück (Spiegel statt Standardtext). */
  mirror?: { questionIds: string[]; text: string };
  /** Zusagen in der Seitenspalte des Overlays (höchstens drei; Standard: Antwortzeit, Erstgespräch, kostenlos). */
  promises?: string[];
}

const SIZE: FlowQuestion = {
  id: 'size',
  label: 'Wie viele Mitarbeitende hat Ihr Unternehmen?',
  options: ['1–9', '10–49', '50–249', '250 oder mehr'],
};

const TIMING: FlowQuestion = {
  id: 'timing',
  label: 'Wann möchten Sie starten?',
  options: ['So bald wie möglich', 'In den nächsten 3 Monaten', 'In 3–6 Monaten', 'Ich informiere mich erst'],
};

const flow = (id: string, title: string, questions: FlowQuestion[]): LeadFlow => ({
  id,
  title,
  questions: [...questions, SIZE, TIMING],
});

/** Anliegen nach Geschäftsbereich (erste Frage der allgemeinen Strecke und der Media-Strecke). */
const CONCERN_OPTIONS = {
  growth: 'Wachstum insgesamt oder laufende Zusammenarbeit',
  marketing: 'Marketing und Kundengewinnung',
  studios: 'Film, Video oder Fotografie',
  technology: 'CRM, Automatisierung, Web oder KI',
  combined: 'Ein Projekt über mehrere Bereiche',
  editorial: 'Redaktion, Interview oder Medienanfrage',
  other: 'Etwas anderes',
} as const;

const CONCERN: FlowQuestion = {
  id: 'concern',
  label: 'Worum geht es bei Ihrem Anliegen?',
  options: Object.values(CONCERN_OPTIONS),
  routes: {
    [CONCERN_OPTIONS.growth]: 'growth',
    [CONCERN_OPTIONS.marketing]: 'marketing',
    [CONCERN_OPTIONS.studios]: 'studios',
    [CONCERN_OPTIONS.technology]: 'technology',
    [CONCERN_OPTIONS.combined]: 'combined',
    [CONCERN_OPTIONS.editorial]: EDITORIAL_ROUTE,
    [CONCERN_OPTIONS.other]: 'other',
  },
};

export const LEAD_FLOWS: Record<string, LeadFlow> = {
  // Allgemeine Strecke (Startseite, Kontakt, Übersichten): zuerst das Anliegen, dann die Strecke des Bereichs.
  general: { id: 'general', title: 'Gespräch anfragen', questions: [CONCERN] },
  // Externe Wachstumsabteilung (/wachstumsabteilung, /wachstumsfelder und erste Option der allgemeinen Strecke).
  growth: flow('growth', 'Zusammenarbeit besprechen', [
    {
      id: 'focus',
      label: 'Wo sehen Sie heute den grössten Engpass?',
      hint: 'Mehrfachauswahl möglich',
      multi: true,
      options: ['Strategie und Positionierung', 'Kundengewinnung', 'Vertrieb und Nachfassen', 'Marke und Auftritt', 'Systeme, Daten und Abläufe', 'Noch unklar'],
      why: 'So wissen wir, wo wir im Gespräch ansetzen.',
    },
    {
      id: 'setup',
      label: 'Wer kümmert sich heute um Ihr Wachstum?',
      options: ['Die Geschäftsleitung, nebenbei', 'Eigene Mitarbeitende', 'Eine oder mehrere Agenturen', 'Eine Mischung davon', 'Niemand fest'],
      why: 'So sehen wir, mit wem wir zusammenarbeiten würden.',
    },
    {
      id: 'model',
      label: 'Welche Form der Zusammenarbeit können Sie sich vorstellen?',
      options: ['Zuerst eine Analyse', 'Ein Aufbauprojekt', 'Eine laufende Zusammenarbeit', 'Noch offen'],
    },
  ]),
  combined: flow('combined', 'Projekt besprechen', [
    {
      id: 'divisions',
      label: 'Welche Bereiche betrifft Ihr Projekt?',
      hint: 'Mehrfachauswahl möglich',
      multi: true,
      options: ['Marketing und Kampagnen', 'Film, Video oder Fotos', 'Website und Technik', 'CRM und Vertrieb', 'Automatisierung und KI', 'Noch offen'],
    },
    {
      id: 'stage',
      label: 'Wie weit ist Ihr Vorhaben?',
      options: ['Erste Idee', 'Ziel klar, Umsetzung offen', 'Konzept vorhanden', 'Läuft, soll besser werden'],
    },
  ]),
  other: flow('other', 'Anliegen besprechen', [
    {
      id: 'topic',
      label: 'Was beschreibt Ihr Anliegen am besten?',
      options: ['Strategie und Prioritäten', 'Zusammenarbeit oder Partnerschaft', 'Frage zu einem bestehenden Projekt', 'Etwas ganz anderes'],
    },
  ]),
  studios: flow('studios', 'Produktion besprechen', [
    {
      id: 'format',
      label: 'Was möchten Sie produzieren?',
      hint: 'Mehrfachauswahl möglich',
      multi: true,
      options: ['Unternehmens- oder Markenfilm', 'Dokumentation', 'Werbefilm oder Produktvideo', 'Recruiting oder Employer Branding', 'Interviews oder Testimonials', 'Fotografie', 'Social-Media-Inhalte', 'Noch offen'],
    },
    {
      id: 'purpose',
      label: 'Wofür ist die Produktion gedacht?',
      options: ['Kampagne oder Verkauf', 'Website und Präsentationen', 'Anlass oder Jubiläum', 'Eigenständiges Film- oder Kreativprojekt', 'Noch offen'],
    },
  ]),
  technology: flow('technology', 'Systeme besprechen', [
    {
      id: 'topic',
      label: 'Wobei brauchen Sie Unterstützung?',
      hint: 'Mehrfachauswahl möglich',
      multi: true,
      options: ['CRM und Vertrieb', 'Abläufe automatisieren', 'Systeme verbinden', 'Website oder Webanwendung', 'Eigene Software', 'KI sinnvoll einsetzen', 'Daten und Reporting'],
    },
    {
      id: 'crm',
      label: 'Nutzen Sie bereits ein CRM?',
      options: ['Ja, HubSpot', 'Ja, ein anderes CRM', 'Excel oder Listen', 'Nein'],
    },
  ]),
  // Media-Seite: Redaktionelles führt auf den E-Mail-Hinweis, Auftragskommunikation in die passende Strecke.
  media: {
    id: 'media',
    title: 'Anfrage an Media',
    questions: [
      {
        id: 'concern',
        label: 'Was für ein Anliegen haben Sie?',
        options: [
          'Personal Branding',
          'Themenvorschlag oder Hinweis',
          'Interview- oder Medienanfrage',
          'Redaktionelle Auftragsarbeit oder Corporate Publishing',
          'Reportage oder Dokumentation im Auftrag',
          'Film- oder Videoproduktion im Auftrag',
        ],
        routes: {
          'Personal Branding': 'personalbranding',
          'Themenvorschlag oder Hinweis': EDITORIAL_ROUTE,
          'Interview- oder Medienanfrage': EDITORIAL_ROUTE,
          'Redaktionelle Auftragsarbeit oder Corporate Publishing': 'publishing',
          'Reportage oder Dokumentation im Auftrag': 'documentary',
          'Film- oder Videoproduktion im Auftrag': 'studios',
        },
      },
    ],
  },
  publishing: flow('publishing', 'Corporate Publishing besprechen', [
    {
      id: 'format',
      label: 'Welche Inhalte brauchen Sie?',
      hint: 'Mehrfachauswahl möglich',
      multi: true,
      options: ['Fachartikel oder Hintergrundbericht', 'Kundenmagazin oder Wissensformat', 'Interviews', 'Berichte oder Porträts', 'Publikationskonzept', 'Noch offen'],
    },
  ]),
  // Personal Branding (kommerziell, Media): normale Formularstrecke mit CRM-Lead.
  personalbranding: flow('personalbranding', 'Personal Branding besprechen', [
    {
      id: 'role',
      label: 'Was beschreibt Ihre Rolle am besten?',
      options: ['Unternehmer oder Gründer', 'CEO oder Führungskraft', 'Berater oder Selbständige', 'Fachexperte', 'Verwaltungsrat', 'Vertrieb', 'Andere Rolle'],
    },
    {
      id: 'goal',
      label: 'Was soll Ihre Personenmarke bewirken?',
      hint: 'Mehrfachauswahl möglich',
      multi: true,
      options: ['Positionierung klären', 'Als Fachperson wahrgenommen werden', 'Regelmässig Inhalte veröffentlichen', 'Fotos oder Film', 'Relevante Reichweite aufbauen', 'Anfragen und Mandate gewinnen', 'Noch offen'],
    },
    {
      id: 'status',
      label: 'Wie präsent sind Sie heute?',
      options: ['Kaum sichtbar', 'Gelegentlich aktiv', 'Regelmässig aktiv, aber ohne Strategie', 'Etabliert, soll weiterentwickelt werden'],
    },
  ]),
  documentary: flow('documentary', 'Dokumentation besprechen', [
    {
      id: 'format',
      label: 'Welche Form ist geplant?',
      hint: 'Mehrfachauswahl möglich',
      multi: true,
      options: ['Textreportage', 'Fotoreportage', 'Videoreportage', 'Dokumentarischer Kurzfilm', 'Langzeitbeobachtung', 'Noch offen'],
    },
    {
      id: 'publication',
      label: 'Wo soll das Ergebnis erscheinen?',
      options: ['Auf eigenen Kanälen des Auftraggebers', 'In einem Medium', 'Bei einem Anlass', 'Noch offen'],
    },
  ]),
  // Performance-Analyse (/performance-analyse): Fragen eines Beraters, nicht eines Datensammlers. Jede Frage begründet,
  // keine Budgetfrage, Kontaktangaben zuletzt, Bestätigung spiegelt die Antworten.
  analyse: {
    id: 'analyse',
    title: 'Performance-Analyse starten',
    duration: 'ca. 2 Minuten',
    promises: ['Persönliche Antwort innert eines Arbeitstags', 'Analyse durch den Inhaber persönlich'],
    intro: {
      title: 'Erzählen Sie uns kurz, wo Sie stehen.',
      text: 'So bereiten wir uns gezielt auf das erste Gespräch vor, und Sie müssen nicht alles zweimal erklären. Dauer: etwa zwei Minuten.',
    },
    questions: [
      {
        id: 'blocker',
        label: 'Was beschäftigt Sie gerade am meisten?',
        hint: 'Mehrfachauswahl möglich',
        multi: true,
        options: [
          'Unsere Kunden kaufen einmal und dann kaum mehr.',
          'Zwischen Marketing und Vertrieb gehen Anfragen verloren.',
          'Wir machen Werbung, wissen aber nicht, was wirklich wirkt.',
          'Wir wissen nicht genau, was uns ein Neukunde kostet.',
          'Unser Wachstum ist schwer planbar.',
          'Ich bin nicht sicher. Genau das möchte ich herausfinden.',
        ],
        why: 'So wissen wir, wo wir im Gespräch ansetzen.',
      },
      {
        id: 'situation',
        label: 'Wie würden Sie Ihre Situation beschreiben?',
        options: [
          'Wir wachsen stark, aber Abläufe und Systeme kommen nicht mehr mit.',
          'Wir wachsen, aber nicht so planbar, wie wir möchten.',
          'Wir wachsen, aber langsamer als geplant.',
          'Unser Umsatz stagniert seit einiger Zeit.',
          'Unser Umsatz ist leicht rückläufig.',
          'Unser Umsatz ist deutlich rückläufig.',
          'Wir stehen vor einem Umbruch: neuer Markt, neues Angebot oder neue Führung.',
        ],
        why: 'Wachstum sichern und Wachstum zurückgewinnen sind verschiedene Aufgaben.',
      },
      {
        id: 'tried',
        label: 'Was haben Sie bereits unternommen?',
        hint: 'Freiwillig',
        options: [],
        freeText: { placeholder: 'z. B. neue Agentur, mehr Werbebudget, neues CRM, eigene Marketingstelle …' },
      },
      {
        id: 'sector',
        label: 'In welcher Branche sind Sie tätig?',
        compact: true,
        options: [
          'Bau, Handwerk und Gebäudetechnik',
          'Beratung und Treuhand',
          'Bildung und Weiterbildung',
          'Detailhandel',
          'Energie und Umwelt',
          'Finanzen und Versicherungen',
          'Gesundheit, Medizin und Pharma',
          'Grosshandel und B2B-Handel',
          'Immobilien',
          'Industrie und Maschinenbau',
          'IT und Software',
          'Konsumgüter und Lebensmittel',
          'Logistik und Transport',
          'Marketing, Medien und Kommunikation',
          'Onlinehandel',
          'Stiftung, Verband oder Non-Profit',
          'Tourismus, Gastronomie und Freizeit',
          'Andere Branche',
        ],
        why: 'So bringen wir Beispiele mit, die zu Ihrer Branche passen.',
      },
      { ...SIZE, why: 'So schätzen wir ein, wie umfangreich die Analyse bei Ihnen wird.' },
      {
        id: 'timing',
        label: 'Bis wann möchten Sie Klarheit haben?',
        options: ['In den nächsten vier Wochen', 'In den nächsten drei Monaten', 'Ich informiere mich erst einmal.'],
        why: 'So können wir Ihnen ehrlich sagen, ob und wann wir Zeit dafür haben.',
      },
    ],
    contact: {
      title: 'Wie erreichen wir Sie?',
      text: 'Yathur Nathan meldet sich innert eines Arbeitstags persönlich bei Ihnen.',
      submitLabel: 'Analyse starten',
      note: 'Wir verwenden Ihre Angaben nur, um das erste Gespräch vorzubereiten. Keine Weitergabe an Dritte.',
    },
    mirror: { questionIds: ['blocker', 'situation'], text: 'Genau darauf bereiten wir uns vor.' },
  },
  // Frühere allgemeine Strecke, weiterhin für Lösungs- und Branchenseiten ohne eigene Strecke verfügbar.
  potential: flow('potential', 'Potenzial besprechen', [
    {
      id: 'focus',
      label: 'Wo möchten Sie Ihr Unternehmen voranbringen?',
      hint: 'Mehrfachauswahl möglich',
      multi: true,
      options: ['Mehr passende Kunden gewinnen', 'Vertrieb und CRM verbessern', 'Abläufe automatisieren', 'KI sinnvoll einsetzen', 'Tools aufräumen und verbinden', 'Daten und Reporting', 'Strategie und Prioritäten'],
    },
    {
      id: 'situation',
      label: 'Was beschreibt Ihre Situation am besten?',
      options: ['Wir wachsen, aber nicht planbar', 'Viel Handarbeit, zu wenig Zeit', 'Tools sind da, arbeiten aber nicht zusammen', 'Wir wollen etwas Neues angehen'],
    },
  ]),
  strategy: flow('strategy', 'Strategie besprechen', [
    {
      id: 'goal',
      label: 'Was soll die Strategie vor allem klären?',
      options: ['Wachstum und Kundengewinnung', 'Digitalisierung und Systeme', 'Positionierung und Angebot', 'Prioritäten und Budget'],
    },
    {
      id: 'status',
      label: 'Wie arbeiten Sie heute?',
      options: ['Ohne schriftliche Strategie', 'Strategie vorhanden, aber nicht umgesetzt', 'Strategie veraltet', 'Gut aufgestellt, wir wollen schärfen'],
    },
  ]),
  marketing: flow('marketing', 'Wachstumspotenzial prüfen', [
    {
      id: 'goal',
      label: 'Was ist Ihr wichtigstes Ziel?',
      options: ['Mehr passende Anfragen', 'Tiefere Kosten pro Anfrage', 'Neue Zielgruppe oder Region', 'Bessere Sichtbarkeit bei Google'],
    },
    {
      id: 'channels',
      label: 'Welche Kanäle nutzen Sie heute?',
      hint: 'Mehrfachauswahl möglich',
      multi: true,
      options: ['Google Ads', 'Meta (Facebook, Instagram)', 'LinkedIn', 'SEO und Inhalte', 'Vor allem Empfehlungen', 'Noch keine'],
    },
    {
      id: 'budget',
      label: 'Welches monatliche Werbebudget ist vorgesehen?',
      hint: 'Mediabudget für Google, Meta oder LinkedIn, nicht unser Honorar',
      options: ["Unter CHF 1'000", "CHF 1'000–3'000", "CHF 3'000–10'000", "Über CHF 10'000", 'Noch offen'],
    },
  ]),
  ecommerce: flow('ecommerce', 'Shop-Potenzial prüfen', [
    {
      id: 'goal',
      label: 'Wo möchten Sie ansetzen?',
      options: ['Mehr Käufe aus bestehendem Traffic', 'Neue Kunden profitabel gewinnen', 'Mehr Wiederkäufe', 'Werbung nach Gewinn statt Umsatz steuern'],
    },
    {
      id: 'platform',
      label: 'Auf welcher Plattform läuft Ihr Shop?',
      options: ['Shopify', 'WooCommerce', 'Shopware', 'Andere oder eigene Lösung'],
    },
    {
      id: 'budget',
      label: 'Welches monatliche Werbebudget setzen Sie ein?',
      options: ["Unter CHF 2'000", "CHF 2'000–10'000", "Über CHF 10'000", 'Noch keines'],
    },
  ]),
  automation: flow('automation', 'Prozesse besprechen', [
    {
      id: 'area',
      label: 'Welche Abläufe kosten heute am meisten Zeit?',
      hint: 'Mehrfachauswahl möglich',
      multi: true,
      options: ['Anfragen und Nachfassen', 'Daten zwischen Systemen übertragen', 'Offerten und Rechnungen', 'Berichte und Auswertungen', 'Interne Abstimmung und Freigaben'],
    },
    {
      id: 'crm',
      label: 'Nutzen Sie bereits ein CRM?',
      options: ['Ja, HubSpot', 'Ja, ein anderes CRM', 'Excel oder Listen', 'Nein'],
    },
  ]),
  ai: flow('ai', 'KI-Einsatz besprechen', [
    {
      id: 'status',
      label: 'Wie setzen Sie KI heute ein?',
      options: ['Gar nicht', 'Einzelne nutzen ChatGPT o. Ä.', 'Erste Abläufe mit KI', 'Bereits fest im Alltag'],
    },
    {
      id: 'area',
      label: 'Wo soll KI Ihrem Team helfen?',
      hint: 'Mehrfachauswahl möglich',
      multi: true,
      options: ['Marketing und Texte', 'Vertrieb und Recherche', 'Kundenanfragen und Service', 'Interne Abläufe und Dokumente', 'Auswertungen'],
    },
  ]),
  stack: flow('stack', 'Systeme besprechen', [
    {
      id: 'tools',
      label: 'Wie viele Tools nutzen Sie in Marketing und Vertrieb?',
      hint: 'CRM, E-Mail, Formulare, Werbekonten, Tracking, Tabellen',
      options: ['Bis 5', '6–10', '11–20', 'Mehr als 20', 'Weiss ich nicht genau'],
    },
    {
      id: 'problem',
      label: 'Was stört heute am meisten?',
      hint: 'Mehrfachauswahl möglich',
      multi: true,
      options: ['Daten werden von Hand übertragen', 'Zahlen widersprechen sich', 'Hohe Lizenzkosten', 'Unklar, wer welches Tool nutzt', 'Das CRM wird kaum genutzt'],
    },
  ]),
  data: flow('data', 'Daten & Reporting besprechen', [
    {
      id: 'problem',
      label: 'Was trifft am ehesten zu?',
      options: ['Wir wissen nicht, welcher Kanal Kunden bringt', 'Zahlen widersprechen sich', 'Berichte kosten zu viel Zeit', 'Tracking ist unvollständig oder veraltet'],
    },
    {
      id: 'tools',
      label: 'Was ist heute im Einsatz?',
      hint: 'Mehrfachauswahl möglich',
      multi: true,
      options: ['Google Analytics 4', 'Google Tag Manager', 'CRM mit Auswertungen', 'Excel-Berichte', 'Weiss ich nicht'],
    },
  ]),
  sales: flow('sales', 'Vertrieb besprechen', [
    {
      id: 'problem',
      label: 'Wo hakt es im Vertrieb am meisten?',
      options: ['Anfragen bleiben liegen', 'Nachfassen ist unregelmässig', 'Keine Übersicht über die Pipeline', 'Marketing und Vertrieb arbeiten nebeneinander'],
    },
    {
      id: 'crm',
      label: 'Nutzen Sie bereits ein CRM?',
      options: ['Ja, HubSpot', 'Ja, ein anderes CRM', 'Excel oder Listen', 'Nein'],
    },
    {
      id: 'team',
      label: 'Wie viele Personen arbeiten im Vertrieb?',
      options: ['Nur ich', '2–5', '6–15', 'Mehr als 15'],
    },
  ]),
  // Immobilien-Landingpages (Fragen aus Research/Immobiliendienstleistung/09_Landingpages).
  erstvermietung: flow('erstvermietung', 'Leerstand-Check anfragen', [
    {
      id: 'role',
      label: 'Wer sind Sie?',
      options: ['Projektentwickler oder Bauherr', 'Investor oder Eigentümer', 'Verwaltung mit Erstvermietung', 'Andere'],
    },
    {
      id: 'units',
      label: 'Wie viele Wohnungen sind in Vermarktung oder geplant?',
      options: ['Bis 10', '11–30', '31–80', 'Mehr als 80'],
    },
    {
      id: 'region',
      label: 'Wo liegt das Projekt?',
      options: ['Stadt St. Gallen und Umgebung', 'Bodensee und Rorschach', 'Thurgau', 'Rheintal oder Werdenberg', 'Anderswo'],
    },
  ]),
  verkaufsmandate: flow('verkaufsmandate', 'Mandats-Check anfragen', [
    {
      id: 'role',
      label: 'Wer sind Sie?',
      options: ['Inhaber eines Maklerbüros', 'Verkaufsleitung in einer Verwaltung oder Treuhand', 'Lizenznehmer einer Maklermarke', 'Andere'],
    },
    {
      id: 'sales',
      label: 'Wie viele Objekte verkaufen Sie pro Jahr?',
      options: ['Bis 5', '6–15', '16–40', 'Mehr als 40'],
    },
    {
      id: 'source',
      label: 'Woher kommen Ihre Mandate heute?',
      hint: 'Mehrfachauswahl möglich',
      multi: true,
      options: [
        'Empfehlungen',
        'Bestandskunden',
        'Bank oder Treuhand',
        'Eigene Website und Online-Werbung',
        'Gekaufte Kontakte von Plattformen',
        'Tippgeber',
      ],
    },
  ]),
  branch: flow('branch', 'Potenzial besprechen', [
    {
      id: 'goal',
      label: 'Was möchten Sie vor allem erreichen?',
      options: ['Mehr passende Anfragen', 'Weniger Abhängigkeit von Empfehlungen', 'Anfragen schneller bearbeiten', 'Neue Region oder Zielgruppe'],
    },
    {
      id: 'source',
      label: 'Woher kommen Ihre Kunden heute vor allem?',
      options: ['Empfehlungen', 'Google', 'Social Media', 'Plattformen oder Portale', 'Weiss ich nicht genau'],
    },
  ]),
};

const SERVICE_FLOW: Record<string, string> = {
  'growth-strategy': 'strategy',
  'demand-generation': 'marketing',
  'lead-generation': 'marketing',
  'marketing-automation': 'automation',
  'sales-enablement': 'sales',
  'revenue-operations': 'sales',
  'ai-automation': 'ai',
  'ki-agenten': 'ai',
  'martech-stack': 'stack',
  'data-analytics': 'data',
  'ecommerce-performance': 'ecommerce',
  'dtc-growth-acquisition': 'ecommerce',
  'customer-retention': 'ecommerce',
  'paid-social-ecommerce': 'ecommerce',
};

const AREA_FLOW: Record<string, string> = {
  'ki-im-unternehmen': 'ai',
};

/** Strecke pro Geschäftsbereich (/marketing, /studios, /media, /technology). */
const DIVISION_FLOW: Record<string, string> = {
  marketing: 'marketing',
  studios: 'studios',
  media: 'media',
  technology: 'technology',
};

const CHALLENGE_FLOW: Record<string, string> = {
  prozessautomatisierung: 'automation',
  'vertrieb-optimieren': 'sales',
  'erstvermietung-ostschweiz': 'erstvermietung',
  'verkaufsmandate-makler': 'verkaufsmandate',
};

/** Bestimmt die Strecke anhand des Pfads; Fallback ist die allgemeine Strecke. */
export function resolveFlow(pathname: string): LeadFlow {
  const path = pathname.replace(/\/+$/, '') || '/';
  const [, section, slug] = path.split('/');
  let id = 'general';
  if (section === 'performance-analyse' && !slug) id = 'analyse';
  else if ((section === 'wachstumsabteilung' || section === 'wachstumsfelder') && !slug) id = 'growth';
  else if (!slug && DIVISION_FLOW[section]) id = DIVISION_FLOW[section];
  else if (section === 'studios' && slug) id = 'studios';
  else if (section === 'media' && slug === 'personal-branding') id = 'personalbranding';
  else if (section === 'media') id = 'media';
  else if (section === 'leistungen' && slug) id = SERVICE_FLOW[slug] ?? AREA_FLOW[slug] ?? 'general';
  else if (section === 'loesungen' && slug) id = CHALLENGE_FLOW[slug] ?? 'branch';
  else if (section === 'martech' || section === 'werkzeuge') id = 'stack';
  else if (section === 'labor') id = 'ai';
  return LEAD_FLOWS[id];
}

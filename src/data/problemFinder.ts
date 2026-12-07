/**
 * Problem-Finder (Startseite): führt Besucher über drei Fragen zur passenden Seite in einem der vier Geschäftsbereiche.
 * Ausgangslagen: B2B, Privatkundschaft, Onlineshop, Personenmarke, Organisation/Projekt.
 * Texte und Zuordnungen hier pflegen; die Komponente liegt in components/home/ProblemFinder.tsx.
 */

export type BusinessModel = 'b2b' | 'b2c' | 'shop' | 'person' | 'organisation';
export type MarketingSetup = 'intern' | 'agentur' | 'kaum';

export interface ProblemOption {
  id: string;
  label: string;
  /** Empfohlene Seite (Leistung, Studios, Media oder Lösung). */
  href: string;
  /** Name der empfohlenen Leistung, wie er im Ergebnis erscheint. */
  title: string;
  /** Warum diese Leistung passt, in einem Satz. */
  reason: string;
}

export const MODEL_OPTIONS: { id: BusinessModel; label: string; hint: string }[] = [
  { id: 'b2b', label: 'Dienstleistung oder B2B', hint: 'Sie gewinnen Kunden über Anfragen, Offerten oder Gespräche.' },
  { id: 'b2c', label: 'Angebot für Privatkundschaft', hint: 'Zum Beispiel Praxis, Studio, Handwerk, Gastronomie oder Kurse. Ihre Kundschaft bucht, reserviert oder kommt vorbei.' },
  { id: 'shop', label: 'Onlineshop', hint: 'Sie verkaufen Produkte direkt über Ihren Shop.' },
  { id: 'person', label: 'Als Person', hint: 'Sie möchten als Unternehmerin, Unternehmer, Führungskraft oder Fachperson sichtbarer werden.' },
  { id: 'organisation', label: 'Organisation, Verein oder Projekt', hint: 'Sie möchten ein Anliegen, einen Anlass oder ein Projekt bekannt machen.' },
];

const T = {
  strategy: { href: '/leistungen/growth-strategy', title: 'KI-gestützte Marketing- & Wachstumsstrategie' },
  ads: { href: '/leistungen/demand-generation', title: 'Performance Marketing mit KI-Agenten' },
  leads: { href: '/leistungen/lead-generation', title: 'KI-gestützte Lead-Generierung & GEO' },
  sales: { href: '/leistungen/sales-enablement', title: 'Sales Enablement mit KI-Recherche' },
  analytics: { href: '/leistungen/data-analytics', title: 'Tracking, Attribution & Reporting' },
  automation: { href: '/leistungen/marketing-automation', title: 'KI-gestütztes CRM & Marketing Automation' },
  agents: { href: '/leistungen/ki-agenten', title: 'KI-Agenten & agentische Workflows' },
  stack: { href: '/leistungen/martech-stack', title: 'KI-fähiger MarTech-Stack' },
  processes: { href: '/loesungen/prozessautomatisierung', title: 'Geschäftsprozesse automatisieren' },
  ecom: { href: '/leistungen/ecommerce-performance', title: 'E-Commerce Performance' },
  ecomNew: { href: '/leistungen/dtc-growth-acquisition', title: 'Kundengewinnung für Online-Marken (D2C)' },
  ecomSocial: { href: '/leistungen/paid-social-ecommerce', title: 'Meta & TikTok Ads für Online-Shops' },
  retention: { href: '/leistungen/customer-retention', title: 'Kundenbindung & Wiederkäufe' },
  brandFilm: { href: '/studios/corporate-brand-films', title: 'Corporate & Brand Films' },
  commercials: { href: '/studios/commercials-produktvideos', title: 'Commercials & Produktvideos' },
  recruiting: { href: '/studios/employer-branding-recruiting', title: 'Employer Branding & Recruiting' },
  photo: { href: '/studios/fotografie-social-content', title: 'Fotografie & Social Content' },
  personalBranding: { href: '/media/personal-branding', title: 'Personal Branding & Thought Leadership' },
  publishing: { href: '/media/publishing', title: 'Publishing & Medienformate' },
} as const;

export const PROBLEM_OPTIONS: Record<BusinessModel, ProblemOption[]> = {
  b2b: [
    { id: 'zu_wenig_anfragen', label: 'Es kommen zu wenige Anfragen', ...T.leads,
      reason: 'Mit Fachinhalten, Suchmaschinenoptimierung und persönlicher Direktansprache sorgen wir dafür, dass regelmässig passende Anfragen kommen.' },
    { id: 'werbung_bringt_wenig', label: 'Werbung kostet, bringt aber zu wenig', ...T.ads,
      reason: 'Wir richten Ihre Kampagnen auf Google, Meta und LinkedIn auf Anfragen aus statt auf Klicks und verbessern sie laufend.' },
    { id: 'anfragen_werden_keine_kunden', label: 'Anfragen kommen, werden aber selten zu Kunden', ...T.sales,
      reason: 'Mit besserer Vorqualifizierung, klaren Gesprächsleitfäden und überzeugenden Unterlagen werden aus Anfragen öfter Aufträge.' },
    { id: 'zielgruppe_unklar', label: 'Unklar, wen wir wie ansprechen sollen', ...T.strategy,
      reason: 'Wir schärfen Zielkunden, Botschaft und Budgetverteilung, bevor Geld in Werbung fliesst.' },
    { id: 'auftritt_ueberzeugt_nicht', label: 'Unser Auftritt zeigt nicht, was wir können', ...T.brandFilm,
      reason: 'Ein Unternehmens- oder Markenfilm zeigt, wie Sie arbeiten und wer dahintersteht, mit Kurzfassungen für Website, Social Media und Präsentationen.' },
    { id: 'fachkraefte_fehlen', label: 'Wir finden kaum passende Mitarbeitende', ...T.recruiting,
      reason: 'Arbeitgeberfilme und Recruiting-Videos mit Ihren echten Mitarbeitenden zeigen, wie es ist, bei Ihnen zu arbeiten.' },
    { id: 'wirkung_unklar', label: 'Unklar, was welches Marketing bringt', ...T.analytics,
      reason: 'Mit sauberem Tracking und einer verständlichen Auswertung sehen Sie, welcher Kanal welche Anfragen und Aufträge bringt.' },
    { id: 'zu_viel_handarbeit', label: 'Zu viel Handarbeit in Marketing und Vertrieb', ...T.agents,
      reason: 'KI-Agenten übernehmen wiederkehrende Abläufe von der Anfrage bis zum Nachfassen, mit Freigabe durch Ihr Team. So bleibt mehr Zeit für Kunden.' },
    { id: 'zu_viele_tools', label: 'Zu viele Tools, die nicht zusammenarbeiten', ...T.stack,
      reason: 'Wir räumen Ihren Werkzeugkasten auf, verbinden die Systeme und sorgen dafür, dass Daten nur einmal erfasst werden.' },
  ],
  b2c: [
    { id: 'zu_wenig_neukunden_region', label: 'Zu wenige neue Kundinnen und Kunden', ...T.ads,
      reason: 'Wir richten Kampagnen auf Google und Meta auf Ihre Region und Ihr Angebot aus und messen, was zu Buchungen und Anfragen führt.' },
    { id: 'kaum_auffindbar', label: 'Man findet uns bei Google kaum', ...T.leads,
      reason: 'Mit Suchmaschinenoptimierung und Inhalten zu den Fragen Ihrer Kundschaft werden Sie bei Google und in KI-Suchen besser gefunden.' },
    { id: 'bilder_fehlen', label: 'Bilder, Videos und Social Media wirken nicht professionell', ...T.photo,
      reason: 'Wir fotografieren und filmen Ihr Angebot, Ihre Räume und Ihr Team, als einzelnes Projekt oder als regelmässige Produktion für Social Media.' },
    { id: 'werbung_bringt_wenig', label: 'Werbung kostet, bringt aber zu wenig', ...T.ads,
      reason: 'Wir steuern Ihre Anzeigen nach Buchungen und Anfragen statt nach Klicks und verbessern sie laufend.' },
    { id: 'kundschaft_kommt_einmal', label: 'Kundschaft kommt nur einmal', ...T.retention,
      reason: 'Mit passenden Nachrichten und Angeboten nach dem ersten Besuch kommen Kundinnen und Kunden öfter wieder.' },
    { id: 'zu_viel_handarbeit', label: 'Termine, Anfragen und Nachfassen laufen von Hand', ...T.processes,
      reason: 'Bestätigungen, Erinnerungen und Übertragungen zwischen Ihren Programmen laufen automatisch, damit mehr Zeit für Ihre Kundschaft bleibt.' },
    { id: 'wirkung_unklar', label: 'Unklar, was welches Marketing bringt', ...T.analytics,
      reason: 'Mit sauberem Tracking und einer verständlichen Auswertung sehen Sie, welcher Kanal welche Buchungen und Anfragen bringt.' },
  ],
  shop: [
    { id: 'zu_wenig_neukunden', label: 'Zu wenige Neukunden', ...T.ecomNew,
      reason: 'Wir bauen eine Kundengewinnung über mehrere Kanäle auf, bei der Sie wissen, was ein Neukunde kostet und was er einbringt.' },
    { id: 'besucher_kaufen_selten', label: 'Besucher kaufen zu selten', ...T.ecom,
      reason: 'Wir finden heraus, wo Besucher im Shop abspringen, und verbessern genau dort Produktseiten und Checkout.' },
    { id: 'social_ads_lohnen_nicht', label: 'Meta- oder TikTok-Werbung lohnt sich kaum', ...T.ecomSocial,
      reason: 'Wir steuern Ihre Social-Kampagnen nach Marge statt nach dem ROAS, den die Plattform meldet, und testen Anzeigen systematisch.' },
    { id: 'produktbilder_ueberzeugen_nicht', label: 'Produktbilder und Videos überzeugen nicht', ...T.commercials,
      reason: 'Wir produzieren Produktvideos und Anzeigenvarianten in allen Plattformformaten, damit Ihre Produkte so wirken, wie sie sind.' },
    { id: 'kunden_kaufen_einmal', label: 'Kunden kaufen nur einmal', ...T.retention,
      reason: 'Mit passenden E-Mails und Angeboten nach dem ersten Kauf werden aus Einmalkäufern öfter Stammkunden.' },
    { id: 'wirkung_unklar', label: 'Unklar, was welcher Kanal bringt', ...T.analytics,
      reason: 'Mit sauberem Tracking und einer verständlichen Auswertung sehen Sie, welcher Kanal welche Verkäufe bringt.' },
  ],
  person: [
    { id: 'zu_wenig_bekannt', label: 'Ausserhalb meines Netzwerks kennt mich kaum jemand', ...T.personalBranding,
      reason: 'Wir klären, wofür Sie stehen und wen Sie erreichen möchten, und bauen daraus eine Personenmarke mit Inhalten, die zu Ihnen passen.' },
    { id: 'positionierung_unklar', label: 'Unklar, wofür ich stehen will', ...T.personalBranding,
      reason: 'Wir erarbeiten Ihre Positionierung und Ihre Themen, bevor Inhalte entstehen, damit Ihr Auftritt einheitlich und glaubwürdig wirkt.' },
    { id: 'keine_zeit_fuer_inhalte', label: 'Keine Zeit, regelmässig Beiträge zu schreiben', ...T.personalBranding,
      reason: 'Wir führen Gespräche mit Ihnen und schreiben daraus Beiträge in Ihrer Sprache. Veröffentlicht wird nur, was Sie freigeben.' },
    { id: 'portraets_fehlen', label: 'Es fehlen gute Porträts und Videos von mir', ...T.photo,
      reason: 'Wir fotografieren und filmen Sie so, wie Sie arbeiten und auftreten, für Website, LinkedIn und Medienanfragen.' },
    { id: 'eigene_publikation', label: 'Ich möchte eine eigene Publikation herausgeben', ...T.publishing,
      reason: 'Wir entwickeln mit Ihnen ein Publikationskonzept, etwa ein Dossier oder eine Interviewreihe, und setzen es redaktionell um.' },
  ],
  organisation: [
    { id: 'anliegen_erreicht_wenige', label: 'Unser Anliegen erreicht zu wenige Menschen', ...T.strategy,
      reason: 'Wir klären, wen Sie erreichen möchten, mit welcher Botschaft und über welche Kanäle, und legen einen Plan mit Prioritäten fest.' },
    { id: 'film_ueber_projekt', label: 'Wir möchten einen Film über ein Projekt oder einen Anlass', ...T.brandFilm,
      reason: 'Wir realisieren Porträts, Dokumentationen und Filme für Anlässe, auch ohne Werbeziel, von der Konzeption bis zur Postproduktion.' },
    { id: 'publikation', label: 'Wir möchten eine Publikation oder ein Dossier herausgeben', ...T.publishing,
      reason: 'Wir entwickeln das Konzept, recherchieren und schreiben die Inhalte und begleiten die Veröffentlichung.' },
    { id: 'mitwirkende_fehlen', label: 'Wir finden kaum Mitarbeitende oder Freiwillige', ...T.recruiting,
      reason: 'Filme und Porträts mit Menschen aus Ihrer Organisation zeigen, wie die Arbeit bei Ihnen aussieht und warum sie sich lohnt.' },
    { id: 'zu_viel_handarbeit', label: 'Verwaltung und Abläufe kosten zu viel Zeit', ...T.processes,
      reason: 'Wiederkehrende Abläufe wie Anmeldungen, Bestätigungen oder Berichte laufen automatisch statt von Hand.' },
  ],
};

export const SETUP_OPTIONS: { id: MarketingSetup; label: string; addition: string }[] = [
  { id: 'intern', label: 'Wir selbst, meist nebenbei', addition: 'Die Umsetzung übernehmen wir, damit Sie und Ihr Team entlastet werden.' },
  { id: 'agentur', label: 'Eine Agentur oder freie Mitarbeitende', addition: 'Wir schauen zuerst, was die bisherige Betreuung bringt, und bauen darauf auf.' },
  { id: 'kaum', label: 'Bisher niemand', addition: 'Wir starten mit den Grundlagen und bauen Schritt für Schritt auf.' },
];

export interface FinderAnswers {
  model?: BusinessModel;
  problemId?: string;
  setup?: MarketingSetup;
}

export interface FinderResult {
  href: string;
  title: string;
  problemLabel: string;
  reason: string;
}

export function recommend(answers: FinderAnswers): FinderResult | null {
  if (!answers.model || !answers.problemId || !answers.setup) return null;
  const problem = PROBLEM_OPTIONS[answers.model].find((p) => p.id === answers.problemId);
  const setup = SETUP_OPTIONS.find((s) => s.id === answers.setup);
  if (!problem || !setup) return null;
  return {
    href: problem.href,
    title: problem.title,
    problemLabel: problem.label,
    reason: `${problem.reason} ${setup.addition}`,
  };
}

/** Merkt sich das Ergebnis für die Leistungsseite (nur Sitzung, keine Personendaten). */
export const FINDER_STORAGE_KEY = 'pb_problem_finder';

export function rememberResult(result: FinderResult) {
  try {
    window.sessionStorage.setItem(FINDER_STORAGE_KEY, JSON.stringify(result));
  } catch {
    // Speicher blockiert: Die Leistungsseite zeigt dann einfach keinen Hinweis.
  }
}

export function readRememberedResult(): FinderResult | null {
  try {
    const raw = window.sessionStorage.getItem(FINDER_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as FinderResult) : null;
  } catch {
    return null;
  }
}

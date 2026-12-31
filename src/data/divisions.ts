/**
 * Geschäftsbereiche der Dachmarke performanceboost (Neupositionierung 12/2026, docs/dachmarke/01-konzept.md).
 *
 * Markenarchitektur: performanceboost ist die Unternehmensmarke und positioniert sich als externe Wachstumsabteilung
 * (src/data/growth.ts). Die vier Bereiche sind deren operative Kompetenzen, bleiben aber eigenständig und einzeln buchbar:
 *   Marketing · Studios · Media · Technology
 * KI, Automatisierung und Agenten sind Methoden innerhalb der Bereiche (vor allem Technology und Marketing),
 * nicht mehr die Identität der Marke.
 *
 * Zentrale Quelle für: Startseite, Mega-Menü, Footer, Bereichsseiten (/marketing, /studios, /media, /technology),
 * Leistungsübersicht, Referenzen, SEO-Metadaten und Formularstrecken.
 *
 * Regeln für Inhalte: Sie-Form, Schweizer Rechtschreibung, keine erfundenen Kunden, Projekte, Zahlen oder Formate.
 * Was erst geplant ist, steht als `status: 'geplant'` und wird auf der Website so gekennzeichnet.
 */

export type DivisionId = 'marketing' | 'studios' | 'media' | 'technology';

export const DIVISION_IDS: DivisionId[] = ['marketing', 'studios', 'media', 'technology'];

export const isDivisionId = (v: string): v is DivisionId => (DIVISION_IDS as string[]).includes(v);

export interface Offering {
  title: string;
  desc: string;
  /** Eigene Detailseite (bestehende Leistungsseite unter /leistungen/<slug> oder andere interne Seite). */
  href?: string;
}

export interface MethodStep {
  /** Kurzname des Schritts (bei Marketing/Technology die englischen Framework-Namen der vier Phasen). */
  label: string;
  title: string;
  desc: string;
}

export interface Division {
  id: DivisionId;
  /** Vollständiger Bereichsname, z. B. «performanceboost Studios». */
  name: string;
  /** Kurzname in Navigation und Karten: Marketing, Studios, Media, Technology. */
  label: string;
  path: `/${DivisionId}`;
  /** Deutsche Unterzeile in einem Satzteil, z. B. «Film, Video und Fotografie». */
  tagline: string;
  /** Akzentfarbe des Bereichs innerhalb des Designsystems (nur für Markierungen, nie als Fläche oder Verlauf). */
  accent: string;
  /** Rolle im Zusammenspiel der Bereiche (ein Satz, Startseite). */
  role: string;
  /** Kurzbeschreibung für Karten (zwei Sätze). */
  cardDesc: string;
  /** Ausgewählte Kernleistungen für Karten und Menü (Kurztitel). */
  highlights: string[];
  /** Rolle als operative Kompetenz der externen Wachstumsabteilung (Startseite, Mega-Menü). Media: ohne Verkaufsbezug. */
  competence: string;
  /** `lines`: Headline in Zeilen (z. B. englischer Claim eines Bereichs), sonst wird `title` als H1 verwendet. */
  hero: { title: string; intro: string; lines?: string[]; lang?: 'en' };
  positioning: { title: string; paragraphs: string[] };
  offerings: { label: string; items: Offering[] }[];
  /** Illustrative Anwendungsfälle, ausdrücklich keine realisierten Kundenprojekte. */
  useCases: { title: string; desc: string }[];
  method: { title: string; intro: string; steps: MethodStep[]; note?: string; recurringFrom?: number };
  /** Redaktionelle Qualitätsstandards (Media). */
  principles?: { title: string; intro: string; items: { title: string; desc: string }[]; note?: string };
  /** Formate oder Vorhaben, die vorbereitet, aber noch nicht veröffentlicht sind. */
  outlook?: { title: string; intro: string; items: { title: string; desc: string; status: 'geplant' | 'in Entwicklung' }[] };
  /** IDs aus TESTIMONIALS_DATA, deren Wortlaut die Arbeit in diesem Bereich belegt. */
  testimonials: string[];
  crossLinks: { to: DivisionId; text: string }[];
  faq: { q: string; a: string }[];
  cta: { label: string; title: string; text: string };
  /** Formularstrecke (src/data/leadFlows.ts). Media nutzt eine eigene Strecke ohne CRM-Lead für redaktionelle Anliegen. */
  flowId: string;
  seo: { title: string; description: string; serviceTypes: string[]; ogTitle?: string; ogDescription?: string };
  /** Einträge im Mega-Menü. Ohne href: reine Beschreibung (Bereich hat dafür keine eigene Unterseite). */
  menu: { label: string; href?: string }[];
  tools?: string[];
  resources?: string[];
}

export const DIVISIONS: Division[] = [
  {
    id: 'marketing',
    name: 'performanceboost Marketing',
    label: 'Marketing',
    path: '/marketing',
    tagline: 'Marktbearbeitung und Kundengewinnung',
    accent: '#8F92FF',
    role: 'Marketing positioniert Angebote, bringt Inhalte zu den richtigen Menschen und misst, was daraus an Anfragen und Aufträgen entsteht.',
    cardDesc:
      'Strategie, Kampagnen, Suchmaschinen und Landingpages für Unternehmen, die planbar neue Kunden gewinnen möchten. Gemessen wird bis zur Anfrage und zum Auftrag, nicht bis zum Klick.',
    highlights: ['Marketing- und Go-to-Market-Strategie', 'Google, Meta und LinkedIn Ads', 'SEO und GEO', 'Landingpages und Conversion', 'Tracking und Attribution'],
    competence: 'Nachfrage, Marktbearbeitung und Kundengewinnung',
    hero: {
      title: 'Marketing, das sich an Anfragen und Aufträgen messen lässt.',
      intro:
        'performanceboost Marketing plant und betreibt die Marktbearbeitung von Unternehmen, die planbar neue Kunden gewinnen möchten. Wir schärfen Positionierung und Angebot, setzen Kampagnen auf Google, Meta und LinkedIn um, bauen Landingpages und sorgen dafür, dass Sie sehen, welcher Franken Werbebudget zu einem Auftrag geführt hat.',
    },
    positioning: {
      title: 'Strategie und Umsetzung bei denselben Personen',
      paragraphs: [
        'Viele Unternehmen haben eine Agentur für Anzeigen, eine zweite für die Website und eine Tabelle, in der niemand mehr nachsieht, woher die Kunden kommen. Wir übernehmen Strategie und Umsetzung zusammen. Wer die Kampagne plant, richtet auch das Tracking ein und sieht im CRM, welche Anfragen daraus wurden.',
        'Dafür arbeiten wir eng mit performanceboost Technology zusammen, etwa wenn Anfragen automatisch ins CRM fliessen oder Werbekonten aus Aufträgen lernen sollen. Inhalte wie Filme, Fotos und Ad-Visuals entstehen bei Bedarf bei performanceboost Studios.',
      ],
    },
    offerings: [
      {
        label: 'Strategie',
        items: [
          { title: 'Marketing- und Wachstumsstrategie', desc: 'Zielkunden, Angebot, Botschaften und Kanalmix, mit Prioritäten und einem Plan für die nächsten Monate.', href: '/leistungen/growth-strategy' },
          { title: 'Go-to-Market', desc: 'Markteintritt für ein neues Angebot, eine neue Region oder eine neue Zielgruppe: wen Sie zuerst ansprechen, mit welcher Botschaft und über welche Kanäle.' },
          { title: 'Personal Branding', desc: 'Verbreitung und Zielgruppenaufbau für Personenmarken von Inhaberinnen, Geschäftsleitungen und Fachpersonen. Strategie und Redaktion liegen bei Media.', href: '/media/personal-branding' },
        ],
      },
      {
        label: 'Kampagnen und Sichtbarkeit',
        items: [
          { title: 'Performance Marketing', desc: 'Google Ads, Meta Ads und LinkedIn Ads, aufgebaut und laufend optimiert auf Anfragen und Aufträge statt auf Klicks.', href: '/leistungen/demand-generation' },
          { title: 'Leadgenerierung', desc: 'Der ganze Weg von der Anzeige über die Landingpage bis zur qualifizierten Anfrage im CRM.', href: '/leistungen/lead-generation' },
          { title: 'SEO und GEO', desc: 'Inhalte und Technik so aufbereiten, dass Suchmaschinen und KI-Assistenten Ihr Angebot verstehen und empfehlen können.' },
          { title: 'Content Distribution', desc: 'Filme, Fachbeiträge und Visuals dorthin bringen, wo Ihre Zielgruppe sie sieht, organisch und mit Werbebudget.' },
          { title: 'Kampagnenkonzeption', desc: 'Idee, Botschaft, Formate und Ablauf einer Kampagne, abgestimmt auf Budget und Ziel.' },
        ],
      },
      {
        label: 'Conversion und Messung',
        items: [
          { title: 'Landingpages und Conversion-Optimierung', desc: 'Seiten, die in wenigen Sekunden erklären, was Sie anbieten. Wir finden heraus, warum Besucher nicht anfragen, und testen Verbesserungen.' },
          { title: 'Tracking, Attribution und Analytics', desc: 'Google Analytics 4, Tag Manager und serverseitiges Tracking, verbunden mit dem CRM, damit Zahlen stimmen und vergleichbar sind.', href: '/leistungen/data-analytics' },
          { title: 'Marketing Automation', desc: 'Interessenten, die noch nicht bereit sind, erhalten passende Informationen, bis ein Gespräch sinnvoll ist. Umsetzung gemeinsam mit Technology.', href: '/leistungen/marketing-automation' },
        ],
      },
      {
        label: 'Für Onlineshops',
        items: [
          { title: 'E-Commerce Performance', desc: 'Werbung nach Deckungsbeitrag statt nach Umsatz steuern und den Shop auf Käufe optimieren.', href: '/leistungen/ecommerce-performance' },
          { title: 'Neukundengewinnung für Shops', desc: 'Neue Käuferinnen und Käufer profitabel gewinnen, über Suche, Shopping und Social.', href: '/leistungen/dtc-growth-acquisition' },
          { title: 'Paid Social für Shops', desc: 'Meta- und TikTok-Kampagnen mit Creatives, die getestet und laufend erneuert werden.', href: '/leistungen/paid-social-ecommerce' },
          { title: 'Kundenbindung', desc: 'Mehr Wiederkäufe über E-Mail, Segmente und Angebote für bestehende Kundinnen und Kunden.', href: '/leistungen/customer-retention' },
        ],
      },
    ],
    useCases: [
      { title: 'Mehr Anfragen aus Google', desc: 'Ein Dienstleister bekommt fast alle Kunden über Empfehlungen. Wir bauen eine Suchkampagne mit eigener Landingpage, messen bis zur Anfrage und passen Budget und Suchbegriffe jeden Monat an.' },
      { title: 'Neues Angebot im Markt einführen', desc: 'Ein Unternehmen lanciert eine neue Dienstleistung. Wir klären Zielgruppe und Botschaft, testen zwei Angebote mit kleinem Budget und skalieren das, was Anfragen bringt.' },
      { title: 'Zahlen, denen man trauen kann', desc: 'Werbekonten, Analytics und CRM zeigen unterschiedliche Zahlen. Wir richten das Tracking neu ein und verbinden es mit dem CRM, damit Kampagnen auf Aufträge optimieren.' },
    ],
    method: {
      title: 'So arbeiten wir im Marketing',
      intro: 'Marketingprojekte folgen unseren vier Phasen. Sie steigen dort ein, wo Ihr Unternehmen heute steht, und nicht jedes Vorhaben braucht alle vier.',
      steps: [
        { label: 'Architecture & Setup', title: 'Ziele und Messung festlegen', desc: 'Zielkunden, Positionierung und Kanäle festlegen, das Messkonzept bis zum Auftrag aufsetzen und Prioritäten bestimmen.' },
        { label: 'Roll-out & Hypercare', title: 'Live bringen und eng betreuen', desc: 'Tracking, Landingpages und Kampagnen live bringen und die ersten Wochen eng begleiten, bis die Zahlen belastbar sind.' },
        { label: 'Enablement', title: 'Ihr Team befähigen', desc: 'Ihr Team lernt, Auswertungen zu lesen, Entwürfe zu prüfen und freizugeben.' },
        { label: 'Iteration & Optimization', title: 'Monatlich verbessern', desc: 'Budget, Botschaften und Seiten jeden Monat nach Kosten pro Anfrage und Auftrag anpassen.' },
      ],
      recurringFrom: 2,
    },
    testimonials: ['simon-karrica', 'tiago-garcia', 'janis-bloechliger', 'ibrahim-akyol', 'sirac-akyol'],
    crossLinks: [
      { to: 'studios', text: 'Markenfilm, Produktvideos, Fotos und Ad-Visuals für Kampagnen entstehen bei Studios.' },
      { to: 'technology', text: 'CRM, Rückfluss der Aufträge in die Werbekonten und Automatisierung baut Technology.' },
    ],
    faq: [
      { q: 'Sind Sie eine Ads-Agentur?', a: 'Kampagnen auf Google, Meta und LinkedIn gehören zu unserer täglichen Arbeit, aber sie sind ein Teil der Marktbearbeitung. Wir beginnen bei Zielkunden und Angebot, setzen die Kanäle um, die dazu passen, und messen bis zur Anfrage und zum Auftrag.' },
      { q: 'Welche Kanäle eignen sich für B2B-Unternehmen?', a: 'Das hängt davon ab, wo Ihre Wunschkunden stehen. Wer aktiv sucht, ist über Google erreichbar. Wer sein Problem noch nicht kennt, muss aktiv angesprochen werden, etwa über LinkedIn. Meist funktioniert eine Kombination besser als ein einzelner Kanal.' },
      { q: 'Wie schnell sehen wir erste Ergebnisse?', a: 'Bei Google Ads und Meta Ads liegen meist nach vier bis acht Wochen belastbare Zahlen vor. Suchmaschinenoptimierung braucht länger, oft drei bis sechs Monate.' },
      { q: 'Was bedeutet GEO?', a: 'GEO steht für Generative Engine Optimization. Gemeint ist, Inhalte so aufzubereiten, dass KI-Assistenten wie ChatGPT, Perplexity oder die KI-Übersichten von Google Ihr Angebot korrekt verstehen und wiedergeben. Eine Nennung in KI-Antworten kann niemand garantieren, klare und strukturierte Inhalte verbessern aber die Grundlage.' },
      { q: 'Welche Rolle spielt KI in Ihrem Marketing?', a: 'KI hilft bei Vorarbeit, die viele Quellen zusammenbringt, etwa die Ursache einer Abweichung in den Kampagnen finden, Suchbegriffe prüfen oder Entwürfe vorbereiten. Positionierung, Freigabe von Inhalten und Budgetentscheide bleiben bei Menschen.' },
      { q: 'Brauchen wir zuerst eine Marketingstrategie?', a: 'Nicht immer. Oft lassen sich offensichtliche Lücken sofort schliessen, etwa ein fehlendes Tracking oder eine Landingpage ohne klares Angebot. Eine Strategie lohnt sich, sobald mehrere Massnahmen um Budget und Zeit konkurrieren.' },
    ],
    cta: {
      label: 'Marketing besprechen',
      title: 'Woher sollen Ihre nächsten Kunden kommen?',
      text: '30 Minuten, kostenlos. Sie schildern Angebot, Zielkunden und was Sie heute schon tun. Wir sagen Ihnen offen, wo wir ansetzen würden.',
    },
    flowId: 'marketing',
    seo: {
      title: 'Performance Marketing & SEO Schweiz | performanceboost Marketing',
      description:
        'Marketingstrategie, Google Ads, Meta Ads, LinkedIn Ads, SEO, GEO, Landingpages und Tracking für Schweizer Unternehmen. Gemessen bis zur Anfrage und zum Auftrag.',
      serviceTypes: ['Marketingberatung', 'Performance Marketing', 'Google Ads', 'Meta Ads', 'LinkedIn Ads', 'Suchmaschinenoptimierung', 'Conversion-Optimierung', 'Tracking und Attribution'],
    },
    menu: [
      { label: 'Marketing- und Wachstumsstrategie', href: '/leistungen/growth-strategy' },
      { label: 'Performance Marketing', href: '/leistungen/demand-generation' },
      { label: 'Leadgenerierung', href: '/leistungen/lead-generation' },
      { label: 'Tracking und Analytics', href: '/leistungen/data-analytics' },
      { label: 'Lösungen nach Branche', href: '/loesungen' },
    ],
    tools: ['demand-generation-gap-analysis', 'lead-generation-diagnostic', 'conversion-path-analysis', 'go-to-market-diagnostic'],
    resources: ['b2b-gtm-playbook-dach', 'why-b2b-lead-gen-is-dead'],
  },
  {
    id: 'studios',
    name: 'performanceboost Studios',
    label: 'Studios',
    path: '/studios',
    tagline: 'Film, Video und Fotografie',
    accent: '#E9B27A',
    role: 'Studios entwickelt und produziert Filme, Videos und Fotos, von der Idee über den Dreh bis zum fertigen Schnitt.',
    cardDesc:
      'Filme, Videos und Fotos für Unternehmen, Marken und Menschen. Für Kampagnen ebenso wie für eigenständige Projekte, bei denen Wirkung und Haltung wichtiger sind als Klicks.',
    highlights: ['Corporate & Brand Films', 'Commercials & Produktvideos', 'Employer Branding & Recruiting', 'Fotografie & Social Content', 'Konzeption und Postproduktion'],
    competence: 'Markenwirkung und kreative Umsetzung',
    hero: {
      title: 'Filme und Bilder, die zeigen, wofür ein Unternehmen steht.',
      intro:
        'performanceboost Studios konzipiert und produziert Filme, Videos und Fotos. Wir erzählen von Unternehmen, Marken, Produkten und den Menschen dahinter, mit sorgfältigem Storytelling und dem Blick dafür, wo ein Bild später gezeigt wird.',
    },
    positioning: {
      title: 'Nicht jeder Film braucht ein Conversion-Ziel',
      paragraphs: [
        'Ein Recruiting-Video soll Bewerbungen bringen, ein Produktvideo Verkäufe. Ein Markenfilm, ein Porträt oder eine Dokumentation wirken anders, nämlich über Vertrauen, Erinnerung und Haltung. Wir nehmen beides ernst und klären zu Beginn, was ein Film leisten soll und woran Sie ihn später messen, wenn er messbar sein soll.',
        'Studios arbeitet für Kundinnen und Kunden, die nur einen Film brauchen, ebenso wie in Projekten mit performanceboost Marketing. Dann entstehen aus einem Dreh auch die Schnittfassungen für Kampagnen, Website und Social Media.',
      ],
    },
    offerings: [
      {
        label: 'Film und Video',
        items: [
          { title: 'Corporate & Brand Films', desc: 'Unternehmensfilme, Imagefilme, Markenfilme und Porträts über Unternehmen und die Menschen, die sie prägen.', href: '/studios/corporate-brand-films' },
          { title: 'Documentaries & Interviews', desc: 'Dokumentarische Unternehmensfilme, Interviews und Porträts über Unternehmen, ihre Entwicklung und die Menschen dahinter.', href: '/studios/dokumentarische-unternehmensfilme' },
          { title: 'Commercials & Produktvideos', desc: 'Werbefilme, Produktvideos und Kampagnenformate, vom gestalteten Spot bis zu Anzeigenvarianten in allen Plattformformaten.', href: '/studios/commercials-produktvideos' },
          { title: 'Employer Branding & Recruiting', desc: 'Arbeitgeberfilme, Recruiting-Videos und Mitarbeitendenporträts mit echten Menschen und echten Arbeitssituationen.', href: '/studios/employer-branding-recruiting' },
        ],
      },
      {
        label: 'Fotografie und Social Content',
        items: [
          { title: 'Fotografie & Social Content', desc: 'Unternehmens-, Porträt- und Produktfotografie, Reels und Kurzvideos, als einzelnes Projekt oder regelmässige Produktion.', href: '/studios/fotografie-social-content' },
          { title: 'Interviewformate im Auftrag', desc: 'Gesprächsformate mit wiederkehrendem Aufbau als Video, etwa mit Fachpersonen oder der Geschäftsleitung, für die eigene Kommunikation.' },
          { title: 'Ad-Visuals', desc: 'Bilder und Motive für Kampagnen, die für Tests in mehreren Varianten entstehen.' },
        ],
      },
      {
        label: 'Konzeption und Postproduktion',
        items: [
          { title: 'Konzeption und Storytelling', desc: 'Idee, Dramaturgie, Drehbuch oder Interviewleitfaden, bevor eine Kamera läuft.' },
          { title: 'Postproduktion', desc: 'Schnitt, Farbe, Ton, Untertitel und Grafiken.' },
          { title: 'Content-Adaptionen', desc: 'Aus einem Dreh mehrere Fassungen: Hauptfilm, Kurzversionen, Hochformat, Untertitel und Standbilder für verschiedene Plattformen.' },
        ],
      },
    ],
    useCases: [
      { title: 'Ein Markenfilm ohne Kampagne', desc: 'Ein Familienunternehmen feiert ein Jubiläum und möchte zeigen, wie es arbeitet. Es entsteht ein Film für den Anlass und die Website, ohne Werbeziel und ohne Kampagne.' },
      { title: 'Recruiting mit echten Stimmen', desc: 'Ein Betrieb sucht Fachkräfte. Mitarbeitende erzählen in kurzen Interviews von ihrem Alltag, daraus entstehen ein Hauptfilm und Fassungen für einzelne Stellen.' },
      { title: 'Ein Dreh, viele Fassungen', desc: 'Für eine Produktlancierung entsteht ein Commercial, dazu Kurzfassungen für Social Media und Fotos für die Website, alles aus denselben Drehtagen.' },
    ],
    method: {
      title: 'So entsteht eine Produktion',
      intro: 'Filmproduktionen folgen ihrem eigenen Ablauf. Die meiste Arbeit liegt vor und nach dem Dreh.',
      steps: [
        { label: 'Konzeption', title: 'Idee und Ziel klären', desc: 'Was soll der Film bewirken, für wen ist er und wo wird er gezeigt? Daraus entstehen Idee, Dramaturgie und ein Kostenrahmen.' },
        { label: 'Pre-Production', title: 'Vorbereiten', desc: 'Drehbuch oder Interviewleitfaden, Drehorte, Protagonistinnen und Protagonisten, Drehplan und Einverständnisse.' },
        { label: 'Production', title: 'Drehen', desc: 'Dreh mit möglichst wenig Störung Ihres Betriebs. Wo es passt, entstehen am selben Tag Fotos und Material für Kurzfassungen.' },
        { label: 'Post-Production', title: 'Fertigstellen', desc: 'Schnitt, Farbe, Ton, Untertitel und Grafiken, mit festen Feedbackrunden. Am Ende stehen alle vereinbarten Fassungen bereit.' },
      ],
      note: 'Rechte an Musik, Bildern und Personen klären wir vor dem Dreh, damit Sie den Film dort einsetzen können, wo er gebraucht wird.',
    },
    outlook: {
      title: 'Arbeitsproben',
      intro: 'Ein Showreel und ausgewählte Produktionen werden hier gezeigt, sobald die Freigaben der Beteiligten vorliegen. Bis dahin zeigen wir Ihnen im Gespräch Arbeiten, die zu Ihrem Vorhaben passen.',
      items: [],
    },
    testimonials: ['kathirsan-kathirgamanathan', 'janis-bloechliger'],
    crossLinks: [
      { to: 'marketing', text: 'Soll ein Film Anfragen oder Verkäufe bringen, plant Marketing Verbreitung, Kampagnen und Messung.' },
      { to: 'media', text: 'Media verantwortet bei Reportagen, Interviews und Personenmarken den Inhalt, Studios die filmische und fotografische Umsetzung.' },
    ],
    faq: [
      { q: 'Produzieren Sie auch Filme, die nichts mit Marketing zu tun haben?', a: 'Ja. Studios realisiert auch eigenständige Film- und Kreativprojekte, etwa Porträts, Dokumentationen oder Filme für Anlässe. Ein Film muss nicht mit einer Kampagne verbunden sein.' },
      { q: 'Was kostet ein Unternehmensfilm?', a: 'Das hängt von Länge, Anzahl Drehtage, Drehorten und Fassungen ab. Nach einem ersten Gespräch erhalten Sie eine Offerte mit festem Preis für den vereinbarten Umfang.' },
      { q: 'Wie lange dauert eine Produktion?', a: 'Ein kurzer Film mit einem Drehtag ist oft innert weniger Wochen fertig. Produktionen mit mehreren Drehorten, Protagonisten oder Animationen brauchen entsprechend länger. Den Zeitplan legen wir in der Konzeption fest.' },
      { q: 'Wo drehen Sie?', a: 'Unser Sitz ist in Graubünden. Wir drehen in der ganzen Schweiz und bei Bedarf auch im Ausland.' },
      { q: 'Wer besitzt die Rechte am Film?', a: 'Die Nutzungsrechte für die vereinbarten Kanäle und die vereinbarte Dauer halten wir in der Offerte fest. Musik- und Bildrechte klären wir vor dem Dreh.' },
      { q: 'Können Sie auch Fotos am selben Tag machen?', a: 'Ja, wenn es zum Ablauf passt. Fotos und Material für Kurzfassungen am selben Drehtag sparen Ihnen Aufwand und Kosten.' },
    ],
    cta: {
      label: 'Produktion besprechen',
      title: 'Haben Sie eine Geschichte, die erzählt werden soll?',
      text: 'Erzählen Sie uns, worum es geht, für wen der Film ist und bis wann Sie ihn brauchen. Wir melden uns mit ersten Gedanken und einem Vorschlag für das weitere Vorgehen.',
    },
    flowId: 'studios',
    seo: {
      title: 'Film- und Videoproduktion Graubünden | performanceboost Studios',
      description:
        'Filmproduktion und Videoproduktion aus Graubünden: Unternehmensfilme, Brand Films, Werbefilme, Produktvideos, Recruiting-Videos und Fotografie für die ganze Schweiz.',
      serviceTypes: ['Filmproduktion', 'Videoproduktion', 'Unternehmensfilm', 'Werbefilm', 'Fotografie', 'Content Production'],
    },
    menu: [
      { label: 'Corporate & Brand Films', href: '/studios/corporate-brand-films' },
      { label: 'Documentaries & Interviews', href: '/studios/dokumentarische-unternehmensfilme' },
      { label: 'Commercials & Produktvideos', href: '/studios/commercials-produktvideos' },
      { label: 'Employer Branding & Recruiting', href: '/studios/employer-branding-recruiting' },
      { label: 'Fotografie & Social Content', href: '/studios/fotografie-social-content' },
    ],
  },
  {
    id: 'media',
    name: 'performanceboost Media',
    label: 'Media',
    path: '/media',
    tagline: 'Redaktion & Medienformate',
    accent: '#E4DED2',
    role: 'Media entwickelt fundiert recherchierte Inhalte, redaktionelle Medienformate und glaubwürdige Personenmarken, im Auftrag und in eigenen Projekten.',
    cardDesc:
      'Recherchierte Inhalte, redaktionelle Medienformate und Personal Branding für Unternehmer und Experten. Von der Recherche und Konzeption bis zur professionellen Produktion und Veröffentlichung.',
    highlights: ['Personal Branding & Thought Leadership', 'Recherche & Redaktion', 'Reportagen & Dokumentationen', 'Publishing & Medienformate', 'Redaktionelle Qualitätsstandards'],
    competence: 'Redaktionelle Kompetenz, Relevanz und Autorität',
    hero: {
      title: 'Content with substance.',
      lines: ['Content with', 'substance.'],
      lang: 'en',
      intro:
        'Wir entwickeln fundiert recherchierte Inhalte, redaktionelle Medienformate und glaubwürdige Personenmarken. Von der inhaltlichen Konzeption und Recherche über die professionelle Produktion bis zur Veröffentlichung und langfristigen Weiterentwicklung.',
    },
    positioning: {
      title: 'Inhalte, die auf Recherche beruhen',
      paragraphs: [
        'performanceboost Media entwickelt fundiert recherchierte Inhalte, redaktionelle Medienformate und glaubwürdige Personenmarken. Wir beschäftigen uns mit Menschen, Unternehmen, Technologien und gesellschaftlich relevanten Themen und bereiten komplexe Sachverhalte verständlich und professionell auf.',
        'Unser Leistungsportfolio reicht von strategischem Personal Branding und Thought Leadership über Recherche und redaktionelle Auftragsarbeiten bis hin zu Reportagen, Dokumentationen und eigenen Publikationsformaten. Dabei verbinden wir inhaltliche Tiefe und sorgfältige Recherche mit professioneller kreativer und technischer Umsetzung.',
        'Inhalte entstehen bei uns im Auftrag von Personen und Unternehmen oder in eigenen redaktionellen Projekten. Was im Auftrag entsteht, ist als solches erkennbar.',
      ],
    },
    offerings: [
      {
        label: 'Personenmarken',
        items: [
          { title: 'Personal Branding & Thought Leadership', desc: 'Positionierung, Thought Leadership, Ghostwriting, Film und Foto mit Studios, Verbreitung mit Marketing und auf Wunsch Website und CRM mit Technology.', href: '/media/personal-branding' },
        ],
      },
      {
        label: 'Redaktion und Medienformate',
        items: [
          { title: 'Recherche & Redaktion', desc: 'Themen- und Hintergrundrecherche, Quellenprüfung und recherchebasierte Interviews, daraus Fachbeiträge, Hintergrundberichte und Branchenanalysen.', href: '/media/recherche-redaktion' },
          { title: 'Reportagen & Dokumentationen', desc: 'Reportagen in Text, Foto und Video und dokumentarische Kurzfilme über reale Menschen, Unternehmen und Entwicklungen.', href: '/media/reportagen-dokumentationen' },
          { title: 'Publishing & Medienformate', desc: 'Redaktionelle Formate, Dossiers, Interviewpublikationen und Publikationskonzepte, dazu Corporate Publishing im Namen von Unternehmen.', href: '/media/publishing' },
        ],
      },
    ],
    useCases: [
      { title: 'Eine Personenmarke mit Substanz', desc: 'Eine Unternehmerin wird mit zwei Themen verbunden, zu denen sie regelmässig Fachbeiträge, Interviews und Videos veröffentlicht.' },
      { title: 'Eine Branche erklären', desc: 'Eine Analyse zeigt, wie sich eine Branche verändert, mit Daten, Gesprächen und unterschiedlichen Sichtweisen.' },
      { title: 'Eine Reportage mit Film', desc: 'Eine Recherche wird zusätzlich als kurzer Dokumentarfilm erzählt. Media verantwortet den Inhalt, Studios Dreh und Schnitt.' },
    ],
    method: {
      title: 'Wie Inhalte bei uns entstehen',
      intro: 'Ob Fachbeitrag, Reportage oder Beitrag für eine Personenmarke: Am Anfang steht die inhaltliche Frage, nicht das Format.',
      steps: [
        { label: 'Konzeption', title: 'Thema und Fragestellung', desc: 'Wir klären, was ein Inhalt beantworten soll, für wen er gedacht ist und welche Form am besten passt.' },
        { label: 'Recherche', title: 'Informationen und Quellen', desc: 'Dokumente, Daten und Gespräche auswerten. Tragende Aussagen werden an ihrer Quelle geprüft.' },
        { label: 'Produktion', title: 'Schreiben, fotografieren, filmen', desc: 'Text, Foto oder Video, je nachdem, wie ein Thema am verständlichsten wird. Für Bild und Film arbeiten wir mit Studios.' },
        { label: 'Veröffentlichung', title: 'Publizieren und weiterentwickeln', desc: 'Inhalte erscheinen mit klarer Absenderschaft. Formate werden anhand der Resonanz weiterentwickelt, Fehler sichtbar korrigiert.' },
      ],
    },
    principles: {
      title: 'Redaktionelle Qualitätsstandards',
      intro: 'Woran wir unsere Arbeit messen, ob im Auftrag oder in eigenen Projekten.',
      items: [
        { title: 'Fundierte Recherche', desc: 'Inhalte basieren auf relevanten Informationen, nachvollziehbaren Quellen und einer sorgfältigen Auseinandersetzung mit dem Thema.' },
        { title: 'Faktenorientierung', desc: 'Tatsachenbehauptungen werden im Rahmen der jeweiligen Produktion geprüft. Fakten, Einschätzungen und Meinungen bleiben unterscheidbar.' },
        { title: 'Inhaltliche Tiefe', desc: 'Komplexe Themen werden verständlich aufbereitet, ohne wichtige Zusammenhänge wegzulassen.' },
        { title: 'Transparenz', desc: 'Herkunft von Informationen, Kontext von Aussagen und kommerzielle Interessen werden offengelegt, wo sie für das Verständnis wichtig sind.' },
        { title: 'Authentizität', desc: 'Menschen, Erfahrungen und Standpunkte werden glaubwürdig dargestellt. Wir erzeugen keine künstlichen Persönlichkeiten und keine erfundenen Erfahrungen.' },
        { title: 'Produktionsqualität', desc: 'Redaktionelle Substanz verbinden wir mit professioneller Filmproduktion, Fotografie und Gestaltung.' },
        { title: 'Redaktionelle Verantwortung', desc: 'Persönlichkeitsrechte, Datenschutz und Urheberrechte gelten für alle Inhalte. Fehler korrigieren wir nachvollziehbar.' },
      ],
      note: 'Diese Standards sind ein Anspruch an die eigene Arbeit. Sie sind nicht extern zertifiziert.',
    },
    outlook: {
      title: 'Eigene Medienformate',
      intro: 'Neben Auftragsarbeiten entwickelt Media eigene redaktionelle Formate. Sie sind in Vorbereitung und erscheinen hier, sobald sie veröffentlicht sind, mit Datum, Autorschaft und Quellen.',
      items: [
        { title: 'Interviews', desc: 'Gespräche mit Menschen aus Unternehmen und Gesellschaft, als Text und Video.', status: 'geplant' },
        { title: 'Hintergrund und Analysen', desc: 'Recherchierte Beiträge zu Wirtschaft, Technologie, Branchen und Regionen.', status: 'geplant' },
        { title: 'Dossiers', desc: 'Mehrere Beiträge zu einem Thema, zusammengeführt und eingeordnet.', status: 'geplant' },
      ],
    },
    testimonials: [],
    crossLinks: [
      { to: 'studios', text: 'Media verantwortet, welche Inhalte entwickelt und vermittelt werden. Studios verantwortet, wie sie filmisch und fotografisch umgesetzt werden.' },
      { to: 'marketing', text: 'Für die Verbreitung von Personenmarken und Corporate Publishing plant Marketing Kanäle, Budget und Zielgruppen.' },
      { to: 'technology', text: 'Persönliche Websites, digitale Publikationen, Newsletter und CRM-Anbindungen baut Technology.' },
    ],
    faq: [
      { q: 'Was macht performanceboost Media?', a: 'Media entwickelt fundiert recherchierte Inhalte, redaktionelle Medienformate und Personenmarken. Dazu gehören Personal Branding, Recherche und Fachbeiträge, Reportagen und Dokumentationen sowie Publikationen im Auftrag und eigene Formate.' },
      { q: 'Ist Media eine Zeitungsredaktion oder ein Nachrichtenportal?', a: 'Nein. Media ist ein Geschäftsbereich für redaktionelle Inhalte und Medienformate. Wir arbeiten mit redaktionellen Methoden wie Recherche, Quellenprüfung und Interviewführung, betreiben aber kein Nachrichtenangebot und keine Tageszeitung.' },
      { q: 'Was unterscheidet Media von einer Content-Agentur?', a: 'Die Arbeit beginnt bei der inhaltlichen Frage und der Recherche, nicht beim Veröffentlichungsplan. Aussagen werden geprüft, Quellen festgehalten, und die Produktion folgt dem Inhalt.' },
      { q: 'Was unterscheidet Media von Studios?', a: 'Media verantwortet, welche Inhalte entwickelt, untersucht und vermittelt werden. Studios verantwortet, wie sie kreativ und audiovisuell umgesetzt werden, also Kamera, Licht, Ton und Postproduktion. Beide lassen sich einzeln beauftragen und arbeiten bei Bedarf zusammen.' },
      { q: 'Wie trennen Sie Auftragsarbeiten und eigene Formate?', a: 'Inhalte im Auftrag, etwa Ghostwriting, Corporate Publishing oder Unternehmensreportagen, erscheinen im Namen des Auftraggebers oder sind als Auftrag gekennzeichnet. Eigene Formate von Media sind nicht käuflich. Bestehen Geschäftsbeziehungen zu Personen oder Unternehmen in einem eigenen Beitrag, legen wir das offen.' },
      { q: 'Wie schlage ich ein Thema vor?', a: 'Per E-Mail. Beschreiben Sie kurz, worum es geht und warum es für eine breitere Öffentlichkeit interessant ist. Ob wir ein Thema aufgreifen, entscheiden wir nach inhaltlicher Relevanz.' },
      { q: 'Wo erscheinen eigene Inhalte von Media?', a: 'Die ersten eigenen Formate sind in Vorbereitung. Sie werden auf dieser Website und auf den Kanälen von performanceboost veröffentlicht. Sobald es eigene Kanäle gibt, nennen wir sie hier.' },
    ],
    cta: {
      label: 'Anliegen besprechen',
      title: 'Ein Thema, eine Personenmarke oder ein Medienformat?',
      text: 'Schreiben Sie uns, worum es geht. Themenvorschläge und Interviewanfragen behandeln wir getrennt von Kundenanfragen, sie werden nicht in unser Vertriebssystem übernommen.',
    },
    flowId: 'media',
    seo: {
      title: 'Media – Redaktion & Medienformate | performanceboost',
      description:
        'Fundiert recherchierte Inhalte, redaktionelle Medienformate und Personal Branding. Von der Recherche und Konzeption bis zur professionellen Produktion.',
      ogTitle: 'Content with substance. | performanceboost Media',
      ogDescription:
        'Wir entwickeln fundiert recherchierte Inhalte, redaktionelle Medienformate und glaubwürdige Personenmarken. Von der Konzeption bis zur Veröffentlichung.',
      serviceTypes: ['Redaktionelle Dienstleistungen', 'Recherche', 'Redaktionelle Medienproduktion', 'Corporate Publishing', 'Personal Branding'],
    },
    menu: [
      { label: 'Personal Branding', href: '/media/personal-branding' },
      { label: 'Recherche & Redaktion', href: '/media/recherche-redaktion' },
      { label: 'Reportagen & Dokumentationen', href: '/media/reportagen-dokumentationen' },
      { label: 'Publishing & Medienformate', href: '/media/publishing' },
      { label: 'Qualitätsstandards', href: '/media/qualitaetsstandards' },
    ],
  },
  {
    id: 'technology',
    name: 'performanceboost Technology',
    label: 'Technology',
    path: '/technology',
    tagline: 'Systeme, Daten und Automatisierung',
    accent: '#6FD3C2',
    role: 'Technology baut die Grundlagen: CRM, Datenflüsse, Schnittstellen, Automatisierungen und Software, auf denen Marketing, Vertrieb und Verwaltung arbeiten.',
    cardDesc:
      'CRM, Vertriebsprozesse, Automatisierung, Integration, Webentwicklung und KI, verbunden zu Systemen, die im Alltag halten. Wir wählen die einfachste Technik, die zuverlässig funktioniert.',
    highlights: ['CRM und HubSpot', 'Sales und Revenue Operations', 'Prozessautomatisierung', 'Integration und Webentwicklung', 'KI-Integration und Agenten'],
    competence: 'Vertriebsinfrastruktur, Daten, Systeme und Automatisierung',
    hero: {
      title: 'Systeme, die zusammenarbeiten und im Alltag halten.',
      intro:
        'performanceboost Technology baut und verbindet die Systeme, mit denen Unternehmen Kunden gewinnen, betreuen und verwalten. Wir richten CRM und Vertriebsprozesse ein, automatisieren wiederkehrende Abläufe, entwickeln Websites und Schnittstellen und setzen KI dort ein, wo sie Arbeit verlässlich abnimmt.',
    },
    positioning: {
      title: 'Die einfachste Lösung, die zuverlässig funktioniert',
      paragraphs: [
        'Technik soll Arbeit abnehmen, nicht neue schaffen. Deshalb beginnen wir beim Ablauf und nicht beim Werkzeug. Lässt sich ein Schritt als feste Regel aufschreiben, genügt eine Automatisierung. KI und Agenten setzen wir ein, wo Texte gelesen, Fälle eingeordnet oder mehrere Schritte kombiniert werden müssen, mit klaren Rechten und Freigaben.',
        'Wir bauen, was wir empfehlen, und betreiben es auch selbst. Unser eigenes Unternehmen läuft auf einem selbst entwickelten ERP, Website-Anfragen werden automatisch geprüft und übernommen, und Entwürfe gehen erst nach Freigabe hinaus.',
      ],
    },
    offerings: [
      {
        label: 'CRM und Vertrieb',
        items: [
          { title: 'CRM-Strategie und HubSpot', desc: 'Welche Daten, Phasen und Zuständigkeiten Ihr CRM abbilden muss, damit es genutzt wird. Einrichtung, Datenübernahme und Schulung, mit HubSpot oder einem anderen passenden System.' },
          { title: 'Sales Operations und Lead-Management', desc: 'Klare Kriterien, wann eine Anfrage an den Vertrieb geht, Zuweisung, Erinnerungen und Nachfassen, die nicht vom Gedächtnis einzelner Personen abhängen.', href: '/leistungen/sales-enablement' },
          { title: 'Revenue Operations', desc: 'Marketing, Vertrieb und Kundenbetreuung arbeiten mit denselben Daten und Zielen, von der ersten Anfrage bis zum Auftrag.', href: '/leistungen/revenue-operations' },
          { title: 'Marketing Automation', desc: 'E-Mail-Strecken, Lead-Pflege und Übergaben zwischen Marketing und Vertrieb, technisch sauber umgesetzt.', href: '/leistungen/marketing-automation' },
        ],
      },
      {
        label: 'Automatisierung und Integration',
        items: [
          { title: 'Prozessautomatisierung', desc: 'Wiederkehrende Abläufe wie Datenübertragungen, Benachrichtigungen, Freigaben oder Berichte laufen über Schnittstellen statt von Hand.', href: '/leistungen/ai-automation' },
          { title: 'Systemintegration und MarTech-Stack', desc: 'Website, Formulare, CRM, E-Mail, Offerte und Buchhaltung tauschen Daten direkt aus. Wir räumen den Tool-Bestand auf und senken Lizenzkosten.', href: '/leistungen/martech-stack' },
          { title: 'Datenarchitektur, Analytics und BI', desc: 'Kennzahlen aus mehreren Quellen werden zusammengeführt und verständlich dargestellt.', href: '/leistungen/data-analytics' },
        ],
      },
      {
        label: 'Software und Web',
        items: [
          { title: 'Webentwicklung', desc: 'Websites und Webanwendungen, schnell, zugänglich und so gebaut, dass Formulare, Tracking und CRM zusammenarbeiten.' },
          { title: 'Softwareentwicklung', desc: 'Eigene Anwendungen, wo Standardsoftware nicht passt, etwa ein ERP, ein Kundenportal oder ein internes Werkzeug.' },
          { title: 'Eigene Werkzeuge', desc: 'Was wir Kunden empfehlen, bauen und betreiben wir oft zuerst selbst, etwa unser eigenes ERP oder die automatische Übernahme von Website-Anfragen. Diese Erfahrung fliesst in jedes Kundenprojekt.' },
        ],
      },
      {
        label: 'KI im Unternehmen',
        items: [
          { title: 'KI-Integration und Agenten', desc: 'KI-Agenten, die Anfragen vorqualifizieren, Gespräche vorbereiten oder Dokumente einordnen, mit begrenzten Rechten und Freigaben.', href: '/leistungen/ki-agenten' },
          { title: 'AI Governance', desc: 'Rechte, Freigaben, Protokolle, Tests mit echten Fällen und schriftliche Regeln für Daten und Tools.', href: '/leistungen/ki-im-unternehmen' },
          { title: 'Enablement und Schulungen', desc: 'Ihr Team lernt mit eigenen Fällen, wie es mit CRM, Automatisierungen und KI arbeitet und Vorschläge prüft.' },
        ],
      },
    ],
    useCases: [
      { title: 'Marketing, CRM und Vertrieb verbinden', desc: 'Ein B2B-Unternehmen gewinnt Anfragen über die Website, bearbeitet sie aber per E-Mail. Wir richten das CRM ein, übernehmen Anfragen automatisch, legen Kriterien für die Übergabe fest und lassen einen Agenten Gespräche vorbereiten.' },
      { title: 'Daten nur einmal erfassen', desc: 'Offerten, Aufträge und Rechnungen werden in drei Systemen von Hand nachgeführt. Wir verbinden die Systeme, damit jede Information nur einmal eingegeben wird.' },
      { title: 'Eine eigene Anwendung', desc: 'Für ein Dienstleistungsunternehmen passt keine Standardsoftware. Wir entwickeln ein schlankes ERP für Kunden, Einsätze und Rechnungen.' },
    ],
    method: {
      title: 'So arbeiten wir in Technology',
      intro: 'Technology-Projekte folgen unseren vier Phasen. Sie steigen dort ein, wo Ihr Unternehmen heute steht. Enablement und Optimierung wiederholen sich, solange wir zusammenarbeiten.',
      steps: [
        { label: 'Architecture & Setup', title: 'Zielbild und Architektur', desc: 'Abläufe aufnehmen, Datenflüsse zeichnen und pro Schritt festlegen, ob eine Regel, KI oder ein Agent ihn übernimmt und wo ein Mensch freigibt.' },
        { label: 'Roll-out & Hypercare', title: 'Umsetzen und stabil betreiben', desc: 'Systeme verbinden, Daten übernehmen, mit echten Fällen testen, Protokolle und Fehlermeldungen einrichten und den Start eng begleiten.' },
        { label: 'Enablement', title: 'Ihr Team befähigen', desc: 'Ihr Team weiss, was automatisch passiert, wie Freigaben funktionieren und wer bei Fehlern was tut.' },
        { label: 'Iteration & Optimization', title: 'Laufend verbessern', desc: 'Fehlerquoten, Durchlaufzeiten und Kosten pro Fall auswerten, Regeln nachschärfen und neue Kandidaten für Automatisierung prüfen.' },
      ],
      recurringFrom: 2,
    },
    testimonials: ['carla-carcaiso', 'kathirsan-kathirgamanathan', 'simon-karrica'],
    crossLinks: [
      { to: 'marketing', text: 'Tracking, Rückfluss der Aufträge und Marketing Automation entstehen gemeinsam mit Marketing.' },
      { to: 'studios', text: 'Für Websites und Anwendungen liefert Studios Filme und Bilder.' },
    ],
    faq: [
      { q: 'Sind Sie ein KI-Dienstleister?', a: 'KI ist ein Teil unserer Arbeit, aber nicht der Ausgangspunkt. Wir beginnen beim Ablauf und wählen die einfachste Lösung, die zuverlässig funktioniert. Oft ist das eine feste Regel, eine Schnittstelle oder ein sauber eingerichtetes CRM.' },
      { q: 'Wann braucht es einen KI-Agenten und wann reicht eine Regel?', a: 'Eine Regel reicht, wenn der Ablauf immer gleich ist. KI hilft, wenn Texte gelesen, zusammengefasst oder eingeordnet werden müssen. Ein Agent lohnt sich erst, wenn eine Aufgabe mehrere Schritte und Entscheidungen innerhalb klarer Grenzen braucht.' },
      { q: 'Arbeiten Sie nur mit HubSpot?', a: 'Nein. HubSpot setzen wir häufig ein, wir wählen das CRM aber erst, wenn klar ist, was es abbilden soll. Bestehende Systeme prüfen wir zuerst, bevor wir neue Software empfehlen.' },
      { q: 'Entwickeln Sie auch eigene Software?', a: 'Ja, wenn Standardsoftware nicht passt. Wir haben etwa ein ERP für ein Dienstleistungsunternehmen und für unseren eigenen Betrieb entwickelt.' },
      { q: 'Wie gehen Sie mit Datenschutz um?', a: 'Wir klären vor der Umsetzung, welche Personendaten wohin fliessen, wählen Anbieter mit passenden Datenschutzbedingungen und dokumentieren die Datenflüsse, damit Sie Ihre Pflichten nach dem Schweizer DSG erfüllen können.' },
      { q: 'Müssen wir neue Software kaufen?', a: 'Meist nicht. Wir prüfen zuerst, was Ihre bestehenden Tools können und welche Abläufe sich damit verbinden lassen. Neue Software empfehlen wir nur, wenn sie eine konkrete Lücke schliesst.' },
    ],
    cta: {
      label: 'Systeme besprechen',
      title: 'Welcher Ablauf kostet heute am meisten Handarbeit?',
      text: '30 Minuten, kostenlos. Sie schildern einen Ablauf in Vertrieb, Marketing oder Verwaltung. Wir sagen Ihnen offen, wie wir ihn lösen würden und ob es dafür KI braucht.',
    },
    flowId: 'technology',
    seo: {
      title: 'CRM, HubSpot & Automatisierung | performanceboost Technology',
      description:
        'CRM-Beratung und HubSpot, Sales und Revenue Operations, Prozessautomatisierung, Systemintegration, Webentwicklung und KI-Agenten mit klaren Freigaben für Schweizer Unternehmen.',
      serviceTypes: ['CRM-Beratung', 'HubSpot-Beratung', 'Prozessautomatisierung', 'Systemintegration', 'Softwareentwicklung', 'Webentwicklung', 'KI-Integration'],
    },
    menu: [
      { label: 'CRM und Revenue Operations', href: '/leistungen/revenue-operations' },
      { label: 'Prozessautomatisierung', href: '/leistungen/ai-automation' },
      { label: 'Systemintegration und MarTech', href: '/leistungen/martech-stack' },
      { label: 'KI-Agenten', href: '/leistungen/ki-agenten' },
      { label: 'AI Governance', href: '/leistungen/ki-im-unternehmen' },
    ],
    tools: ['martech-stack-inventory', 'process-automation-assessment', 'crm-data-quality-check', 'agentic-automation-opportunity-scanner'],
    resources: ['martech-stack-inventur', 'martech-daten-nur-einmal-erfassen', 'ai-automation-b2b-sales', 'martech-welches-crm'],
  },
];

export function getDivision(id: DivisionId): Division {
  const d = DIVISIONS.find((x) => x.id === id);
  if (!d) throw new Error(`Unbekannter Geschäftsbereich: ${id}`);
  return d;
}

/**
 * Zuordnung der bestehenden Leistungsseiten (/leistungen/<slug>) zum führenden Geschäftsbereich.
 * Bestimmt Breadcrumb, Rücklink und CTA der Leistungsseite. Siehe Migrationsmatrix in docs/dachmarke/01-konzept.md.
 */
export const SERVICE_DIVISION: Record<string, DivisionId> = {
  'growth-strategy': 'marketing',
  'demand-generation': 'marketing',
  'lead-generation': 'marketing',
  'data-analytics': 'marketing',
  'ecommerce-performance': 'marketing',
  'dtc-growth-acquisition': 'marketing',
  'paid-social-ecommerce': 'marketing',
  'customer-retention': 'marketing',
  'marketing-automation': 'technology',
  'revenue-operations': 'technology',
  'sales-enablement': 'technology',
  'ai-automation': 'technology',
  'ki-agenten': 'technology',
  'martech-stack': 'technology',
};

export function divisionOfService(slug: string): Division | undefined {
  const id = SERVICE_DIVISION[slug];
  return id ? getDivision(id) : undefined;
}

/** Illustrative Anwendungsfälle für das Zusammenspiel der Bereiche (Startseite). Keine realisierten Kundenprojekte. */
export const COLLABORATION_EXAMPLES: { title: string; desc: string; divisions: DivisionId[] }[] = [
  {
    title: 'Markenfilm, Kampagne und Landingpage',
    desc: 'Studios produziert den Film und die Kurzfassungen. Marketing plant die Kampagne und baut die Landingpage. Technology sorgt dafür, dass jede Anfrage im CRM landet und die Werbekonten erfahren, welche zu Aufträgen wurden.',
    divisions: ['studios', 'marketing', 'technology'],
  },
  {
    title: 'Marketing, CRM und Vertrieb in einem Ablauf',
    desc: 'Ein B2B-Unternehmen gewinnt mehr Anfragen über Google und LinkedIn. Technology richtet das CRM ein, automatisiert Übergaben und lässt Gespräche vorbereiten. Marketing optimiert die Kampagnen auf Aufträge.',
    divisions: ['marketing', 'technology'],
  },
  {
    title: 'Ein Film, der für sich steht',
    desc: 'Ein Unternehmen braucht einen Film für ein Jubiläum oder einen Anlass, ohne Kampagne und ohne Werbeziel. Studios übernimmt Konzeption, Dreh und Schnitt allein.',
    divisions: ['studios'],
  },
  {
    title: 'Ein eigenes Medienformat',
    desc: 'Media recherchiert ein Thema, führt Interviews und verantwortet den Inhalt. Studios unterstützt bei Dreh und Schnitt. Kein Auftraggeber nimmt Einfluss auf das Ergebnis.',
    divisions: ['media', 'studios'],
  },
];

/**
 * Zentrale Markentexte (Single Source of Truth). Der Claim ist vom Inhaber freigegeben und wird nicht abgewandelt.
 * Kategorie seit der Neupositionierung: externe Wachstumsabteilung (docs/wachstumsabteilung/01-strategie.md).
 * Media (Redaktion & Medienformate) wird darin bewusst nicht als Mittel zur Kundengewinnung genannt.
 */
export const BRAND = {
  name: 'performanceboost',
  /** Übergeordneter Markenclaim (englisch). */
  claim: 'Engineering business growth.',
  /** Zeilen der Hero-Headline (responsiv umbrechbar). */
  claimLines: ['Engineering', 'business growth.'],
  /** Einordnung direkt unter dem Claim: sagt in einer Zeile, was performanceboost ist. */
  category: 'Die externe Wachstumsabteilung für ambitionierte Unternehmen.',
  /** Hero-Subheadline der Startseite. */
  heroSubheadline:
    'Wir übernehmen den strategischen Aufbau und die operative Weiterentwicklung Ihrer Wachstumsaktivitäten, von der Marktbearbeitung und Kundengewinnung über den Vertrieb bis zu den Technologien und Prozessen dahinter. Integriert in Ihr Unternehmen und ausgerichtet auf Ihre Geschäftsziele.',
  descriptions: {
    /** Ca. 25 Wörter. */
    short:
      'performanceboost ist die externe Wachstumsabteilung für etablierte Schweizer Unternehmen. Strategie, Marketing, Vertrieb und Technologie werden an einer Stelle geplant, umgesetzt und weiterentwickelt.',
    /** Ca. 65 Wörter. Auch für strukturierte Daten (Organization.description). */
    standard:
      'performanceboost arbeitet als externe Wachstumsabteilung für etablierte Schweizer Unternehmen. Wir planen, wie ein Unternehmen wachsen soll, und setzen die Massnahmen in Marketing, Vertrieb, Marke und Technologie selbst um. Grundlage sind gemeinsam vereinbarte Geschäftsziele, die wir laufend überprüfen. Einzelne Leistungen wie Kampagnen, Filme oder ein CRM lassen sich auch unabhängig davon beauftragen. Das Unternehmen ist inhabergeführt und hat seinen Sitz in Graubünden.',
    /** Ca. 150 Wörter, in zwei Absätzen. */
    long: [
      'Viele Unternehmen könnten schneller wachsen, wenn jemand Marketing, Vertrieb und Systeme gemeinsam führen würde. Eine eigene Abteilung dafür ist für ein KMU oft zu gross, und mehrere einzelne Dienstleister lösen das Problem nicht, weil sie wiederum jemand koordinieren muss. performanceboost übernimmt diese Aufgabe als externe Wachstumsabteilung. Wir planen mit der Geschäftsleitung, setzen Prioritäten und führen die Umsetzung.',
      'Die Arbeit machen wir selbst, mit vier Kompetenzen unter einem Dach. Marketing verantwortet Marktbearbeitung und Kundengewinnung, Studios Film, Fotografie und kreative Umsetzung, Technology CRM, Software, Daten und Automatisierung. Media entwickelt recherchierte Inhalte und Personenmarken und bleibt in eigenen Formaten redaktionell unabhängig. Jede Kompetenz lässt sich auch einzeln beauftragen, etwa für einen Film oder ein CRM-Projekt.',
    ],
    /** Footer, kompakt. */
    footer: 'Externe Wachstumsabteilung für etablierte Unternehmen. Inhabergeführt in Graubünden.',
  },
  /** Social-Vorschau der Startseite (Open Graph, X/Twitter). */
  social: {
    title: 'Engineering business growth. | performanceboost',
    description:
      'Die externe Wachstumsabteilung für ambitionierte Unternehmen. Strategie, Marketing, Vertrieb und Technologie, an einer Stelle geplant und umgesetzt.',
  },
  /** SEO der Startseite. */
  homeSeo: {
    title: 'performanceboost | Externe Wachstumsabteilung für KMU',
    description:
      'performanceboost plant und führt Marketing, Vertrieb und Technologie als externe Wachstumsabteilung für Schweizer KMU. Einzelne Projekte sind weiterhin direkt buchbar.',
  },
  /** Kurzdefinition (Organisation, Antworten von Suchmaschinen und KI-Assistenten). */
  get definition() {
    return this.descriptions.standard;
  },
};

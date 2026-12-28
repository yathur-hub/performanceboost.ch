/**
 * Texte und Bilder der Seite /studios/dokumentarische-unternehmensfilme (Documentaries & Interviews).
 * Eigene Ansicht (src/views/DocumentariesView.tsx), weil Aufbau und Bildformate von den übrigen Studios-Seiten abweichen.
 *
 * Die Bilder sind illustrative Motive, mit KI erstellt. Sie sind keine Filmstills und keine Referenzen und dürfen nicht so
 * bezeichnet werden; der Hinweis steht sichtbar auf der Seite (`imageNote`). Ausgewählte Produktionen kommen erst dazu,
 * wenn freigegebene Filme vorliegen. Bis dahin entfällt der Abschnitt ohne Hinweis.
 */

export interface PageImage {
  /** Dateiname ohne Breite und Endung unter /images/studios/documentaries/. */
  name: string;
  widths: number[];
  /** Breite der WebP-Datei für Browser ohne AVIF. */
  fallback: number;
  w: number;
  h: number;
  alt: string;
  /** object-position (Fokuspunkt). */
  position: string;
  /** Eigene Fassung unter 768 px. */
  mobile?: Omit<PageImage, 'mobile' | 'alt'>;
}

/** Wort im Text, das als interner Link gesetzt wird. */
export interface InlineLink {
  label: string;
  href: string;
}

const path = '/studios/dokumentarische-unternehmensfilme' as const;

export const DOCUMENTARIES = {
  slug: 'dokumentarische-unternehmensfilme',
  path,
  name: 'Documentaries & Interviews',
  teaser: 'Dokumentarische Unternehmensfilme, Interviews und Porträts über Unternehmen, ihre Entwicklung und die Menschen dahinter.',
  ctaLabel: 'Filmprojekt besprechen',
  imageNote: 'Illustrative Motive, mit KI erstellt.',
  hero: {
    claim: ['Business stories,', 'documented.'],
    title: 'Dokumentarische Unternehmensfilme und Interviews',
    intro:
      'Wir erzählen die Geschichten hinter Unternehmen, ihren Entscheidungen und den Menschen, die sie prägen. Redaktionell konzipiert und filmisch umgesetzt von performanceboost Studios.',
    image: { name: 'hero-desktop', widths: [960, 1440, 1920, 2560], fallback: 1920, w: 2560, h: 1440, alt: 'Unternehmerin mit kinnlangem Haar in dunkler Arbeitsjacke steht in einer Produktionshalle und blickt nachdenklich zur Seite', position: '72% 38%', mobile: { name: 'hero-mobile', widths: [480,780,1170], fallback: 780, w: 1170, h: 2080, position: '50% 20%' } } as PageImage,
  },
  formatsTitle: 'Vier Formate für Unternehmensgeschichten',
  formats: [
    {
      id: 'executive-interviews',
      title: 'Executive Interviews',
      lead: 'Perspektiven von Menschen, die Verantwortung tragen.',
      text: 'Weshalb hat sich die Geschäftsleitung so entschieden, und wohin führt der Weg? Wir arbeiten uns in Ihr Thema ein und führen ein Gespräch, in dem Unternehmer, Führungskräfte und Fachpersonen frei sprechen. Ihr Publikum lernt die Überlegungen hinter einer Position kennen und den Menschen, der sie vertritt.',
      use: 'Für strategische Ankündigungen, Thought Leadership und die Kommunikation mit Investoren, Partnern und Mitarbeitenden.',
      images: [{ name: 'executive-interview', widths: [480, 480, 768, 780, 1080, 1170, 1440], fallback: 1170, w: 1440, h: 810, alt: 'Älterer Mann mit randloser Brille im Gespräch, er setzt gerade zu einer Antwort an', position: '62% 40%' }],
    },
    {
      id: 'business-documentaries',
      title: 'Business Documentaries',
      lead: 'Die Geschichte hinter unternehmerischer Entwicklung.',
      text: 'Der erste Spatenstich, die letzte Schicht in der alten Halle, ein Handgriff, der über Generationen weitergegeben wurde. Eine Business Documentary erzählt, woher ein Unternehmen kommt, wovon es überzeugt ist und wie es sich über Jahre entwickelt. Wir sprechen mit den Menschen, die entschieden, gezweifelt und angepackt haben. Mit Archivmaterial und Bildern von heute entsteht ein Unternehmensporträt, das zeigt, was dieses Geschäft besonders macht.',
      use: 'Für Website, Anlässe, Medienarbeit und das eigene Firmenarchiv.',
      images: [{ name: 'business-documentary-desktop', widths: [960, 1440, 1920, 2560], fallback: 1920, w: 2560, h: 1072, alt: 'Holzbauhalle mit gelbem Brückenkran, ein Mitarbeiter führt einen schwebenden Holzträger', position: '54% 62%', mobile: { name: 'business-documentary-mobile', widths: [480,780,1170], fallback: 780, w: 1170, h: 1462, position: '50% 68%' } }],
    },
    {
      id: 'customer-stories',
      title: 'Customer Stories',
      lead: 'Zusammenarbeit aus Sicht Ihrer Kunden.',
      text: 'Stellen Sie sich vor, Ihr Kunde steht in seiner eigenen Halle, neben der Anlage, die Sie gemeinsam realisiert haben, und erzählt, womit alles begann. Interessenten erfahren, wie Sie arbeiten, wenn es anspruchsvoll wird, und was Ihre Lösung im Alltag verändert hat. Auch eine komplexe B2B-Leistung wird so greifbar.',
      use: 'Als Kundenreferenzvideo oder Video Case Study für Verkaufsgespräche, Offerten und Ihre Website.',
      images: [
        { name: 'customer-story-portrait', widths: [480, 480, 768, 780, 1080, 1170, 1440], fallback: 1170, w: 1440, h: 1800, alt: 'Betriebsleiter in grüner Arbeitsjacke steht neben einer Filteranlage aus Edelstahl', position: '62% 36%' },
        { name: 'customer-story-detail', widths: [480, 768, 1080, 1440], fallback: 1080, w: 1440, h: 960, alt: 'Zwei Hände stellen ein blaues Ventil an einer Edelstahlleitung ein', position: '55% 52%' },
      ],
    },
    {
      id: 'people-culture',
      title: 'People & Culture',
      lead: 'Die Menschen, die ein Unternehmen prägen.',
      text: 'Vielleicht ist es die Polymechanikerin, die am Geräusch hört, ob ihre Maschine richtig läuft. Oder der Bauleiter, der jeden Morgen zuerst über die Baustelle geht. Von aussen kennt sie kaum jemand. Wir begleiten solche Menschen bei der Arbeit und lassen sie selbst davon erzählen.',
      use: 'Als Mitarbeiterporträt oder Employer Branding Film für Karriereseite, Recruiting und interne Kommunikation.',
      useLink: { label: 'Employer Branding Film', href: '/studios/employer-branding-recruiting' },
      images: [
        { name: 'people-culture-portrait', widths: [480, 480, 768, 780, 1080, 1170, 1440], fallback: 1170, w: 1440, h: 1800, alt: 'Polymechanikerin in Arbeitskleidung steht an ihrer Drehmaschine und blickt in die Kamera', position: '50% 33%' },
        { name: 'people-culture-detail', widths: [480, 768, 1080, 1440], fallback: 1080, w: 1440, h: 1440, alt: 'Hände messen ein gedrehtes Metallteil mit einer Bügelmessschraube', position: '50% 52%' },
      ],
    },
  ] as { id: string; title: string; lead: string; text: string; use: string; useLink?: InlineLink; images: PageImage[] }[],
  occasions: {
    title: 'Wann eine Unternehmensgeschichte zum Film wird.',
    intro: 'Oft steht der Anlass fest, lange bevor jemand an einen Film denkt.',
    /** Ein einzelnes Querformat unter 768 px. */
    mobileImage: { name: 'firmenjubilaeum-mobile', widths: [480, 780, 1170], fallback: 780, w: 1170, h: 780, alt: 'Hände legen alte Werkstattfotos auf einem Holztisch aus', position: '55% 52%' } as PageImage,
    items: [
      { title: 'Firmenjubiläen', text: 'Zum Jubiläum richtet sich der Blick auf das, was entstanden ist. Ein guter Moment, um jene erzählen zu lassen, die es miterlebt haben.', image: { name: 'firmenjubilaeum', widths: [480, 768, 1080, 1440], fallback: 1080, w: 1440, h: 1800, alt: 'Mann mit weissem Bart betrachtet alte Schwarzweissfotos aus einer Werkstatt', position: '50% 55%' } },
      { title: 'Unternehmensnachfolge', text: 'Eine Generation übergibt, die nächste übernimmt. Kommen beide zu Wort, verstehen Mitarbeitende und Kunden, was bleibt und was sich ändert.', image: { name: 'unternehmensnachfolge', widths: [480, 768, 1080, 1440], fallback: 1080, w: 1440, h: 1800, alt: 'Vater und Tochter im Gespräch in einer Druckerei', position: '50% 40%' } },
      { title: 'Innovation & Transformation', text: 'Ein neues Werk, ein neues Geschäftsmodell oder eine grosse Investition wirft Fragen auf. Ein Film macht die Überlegungen dahinter verständlich.', image: { name: 'innovation-transformation', widths: [480, 768, 1080, 1440], fallback: 1080, w: 1440, h: 1800, alt: 'Technikerin hockt vor einer neuen Roboterzelle in einer alten Werkhalle', position: '50% 50%' } },
      { title: 'Erfolgreiche Kundenprojekte', text: 'Das Projekt ist abgeschlossen, die Lösung im Einsatz. Jetzt lassen sich Weg und Ergebnis an einem echten Beispiel zeigen.', image: { name: 'kundenprojekt', widths: [480, 768, 1080, 1440], fallback: 1080, w: 1440, h: 1800, alt: 'Zwei Personen stehen am Geländer in einem neuen Gebäude aus Holz und Beton', position: '50% 45%' } },
      { title: 'Unternehmerporträts', text: 'Manche Unternehmen versteht man erst, wenn man die Person kennt, die sie aufgebaut hat. Ein Porträt zeigt, was sie antreibt und wovon sie überzeugt ist.', image: { name: 'unternehmerportraet', widths: [480, 768, 1080, 1440], fallback: 1080, w: 1440, h: 1800, alt: 'Gründer einer Leuchtenmanufaktur sitzt in seinem Atelier und schaut zum Fenster', position: '50% 40%' } },
      { title: 'Unternehmenskultur', text: 'Sie suchen Fachkräfte, wachsen an mehreren Standorten oder führen Teams zusammen. Dann hilft es, wenn alle sehen, wie bei Ihnen gearbeitet wird.', image: { name: 'unternehmenskultur', widths: [480, 768, 1080, 1440], fallback: 1080, w: 1440, h: 1800, alt: 'Drei Mitarbeitende beugen sich über ein offenes Getriebegehäuse', position: '50% 45%' } },
    ] as { title: string; text: string; image: PageImage }[],
  },
  approach: {
    image: { name: 'interview-desktop', widths: [960, 1440, 1920, 2560], fallback: 1920, w: 2560, h: 1097, alt: 'KI-generiertes Motiv: Yathur Nathan führt ein Interview, neben ihm steht eine Kamera auf einem Stativ', position: '64% 42%', mobile: { name: 'interview-mobile', widths: [480,780,1170], fallback: 780, w: 1170, h: 1170, position: '50% 40%' } } as PageImage,
    title: 'Zuerst das Unternehmen verstehen, dann drehen.',
    paragraphs: [
      'Von einer unternehmerischen Entscheidung wird meist nur das Ergebnis bekannt. Wie es dazu kam, bleibt im Haus.',
      'Um diese Geschichte zu erzählen, muss man das Geschäft dahinter verstehen. Deshalb beginnen wir bei Ihrem Geschäftsmodell, Ihrem Markt und dem Ziel des Films. Dabei hilft uns die tägliche Arbeit in Marketing, Vertrieb und Technologie.',
    ],
    items: [
      { title: 'Die relevante Geschichte finden', text: 'Wir recherchieren, sprechen mit den Beteiligten und ordnen ein, was für Ihr Publikum wichtig ist. Daraus entsteht das Konzept.' },
      { title: 'Gespräche mit Substanz führen', text: 'Unser Verständnis für Geschäftsmodelle, Märkte und unternehmerische Zusammenhänge ermöglicht es uns, im richtigen Moment nachzufragen und komplexe Themen verständlich aufzubereiten.' },
      { title: 'Der Geschichte filmisch Raum geben', text: 'Wir drehen dort, wo gearbeitet wird, und geben Gesichtern, Handgriffen und Orten Zeit. Licht und Kamera richten wir nach der Stimmung des Augenblicks. Im Schnitt verbinden sich Bild, Klang und Farbe zu einer Dramaturgie, in der jede Aussage ihren Zusammenhang behält.' },
      { title: 'Den Einsatz von Anfang an mitdenken', text: 'Fassungen für Website, Anlass, Verkaufsgespräch oder LinkedIn planen wir früh ein. Auf Wunsch übernimmt performanceboost Marketing die Verbreitung.', link: { label: 'performanceboost Marketing', href: '/marketing' } },
    ] as { title: string; text: string; link?: InlineLink }[],
  },
  process: {
    title: 'So entsteht Ihr Film',
    steps: [
      { label: 'Konzeption', title: 'Ziel und Idee klären', text: 'Sie erzählen uns von Anlass, Publikum und Ziel. Wir recherchieren und schlagen Ihnen ein Filmkonzept mit Kostenrahmen vor.' },
      { label: 'Pre-Production', title: 'Den Dreh vorbereiten', text: 'Wir führen Vorgespräche, wählen Drehorte und planen die Drehtage mit Ihnen.' },
      { label: 'Production', title: 'Interviews führen und filmen', text: 'Wir drehen vor Ort und stimmen den Ablauf auf Ihren Betrieb ab.' },
      { label: 'Post-Production', title: 'Den Film fertigstellen', text: 'Schnitt, Farbe, Ton und Untertitel, abgestimmt mit Ihnen in vereinbarten Feedbackrunden.' },
    ],
  },
  faqTitle: 'Fragen zu dokumentarischen Unternehmensfilmen',
  faq: [
    { q: 'Benötigen wir bereits eine konkrete Filmidee?', a: 'Nein. Ein Anlass, ein Projekt oder eine Person genügt. Die Geschichte entwickeln wir in der Konzeption mit Ihnen.' },
    { q: 'Wie werden Personen auf ein Interview vorbereitet?', a: 'In einem Vorgespräch lernen sie uns und die Themen kennen. Vor der Kamera sprechen sie frei.' },
    { q: 'Worin unterscheidet sich eine Dokumentation von einem Imagefilm?', a: 'Ein Imagefilm verdichtet ein Unternehmen zu einer klaren Botschaft. Ein dokumentarischer Film folgt einer Person, einer Entwicklung oder einer Frage. Beides produziert Studios im Auftrag.', link: { label: 'Imagefilm', href: '/studios/corporate-brand-films' } },
    { q: 'Welche Faktoren beeinflussen die Produktionskosten?', a: 'Vor allem Drehtage, Drehorte, Anzahl Interviews, Rechercheaufwand und gewünschte Fassungen. Nach einem ersten Gespräch erhalten Sie eine Offerte.' },
    { q: 'Können verschiedene Filmformate miteinander kombiniert werden?', a: 'Ja. Zu einem Jubiläum können etwa eine Dokumentation, ein Interview mit der Geschäftsleitung und Mitarbeiterporträts entstehen.' },
    { q: 'Wo finden die Produktionen statt?', a: 'Meist bei Ihnen vor Ort, in der ganzen Schweiz und bei Bedarf im Ausland. Unser Sitz ist in Graubünden.' },
  ] as { q: string; a: string; link?: InlineLink }[],
  cta: {
    title: 'Welche Geschichte aus Ihrem Unternehmen sollte man kennen?',
    text: 'Vielleicht haben Sie beim Lesen an eine Person, ein Projekt oder einen Anlass gedacht. In einem unverbindlichen Gespräch klären wir, welcher Film daraus entstehen kann.',
    image: { name: 'cta-desktop', widths: [960, 1440, 1920, 2560], fallback: 1920, w: 2560, h: 1440, alt: 'Unternehmerin lehnt an einer Werkbank in ihrer Halle und schaut zum Licht', position: '72% 40%', mobile: { name: 'cta-mobile', widths: [480,780,1170], fallback: 780, w: 1170, h: 1462, position: '52% 24%' } } as PageImage,
  },
  related: [
    { label: 'Corporate & Brand Films', href: '/studios/corporate-brand-films' },
    { label: 'Employer Branding & Recruiting', href: '/studios/employer-branding-recruiting' },
    { label: 'Redaktionell unabhängige Reportagen von Media', href: '/media/reportagen-dokumentationen' },
  ],
  seo: {
    title: 'Dokumentarische Unternehmensfilme | performanceboost Studios',
    description: 'Business Documentaries, Executive Interviews, Kundenreferenzvideos und Mitarbeiterporträts. Dokumentarische Unternehmensfilme für die ganze Schweiz.',
    serviceTypes: ['Dokumentarischer Unternehmensfilm', 'Interviewproduktion', 'Kundenreferenzvideo'],
  },
};

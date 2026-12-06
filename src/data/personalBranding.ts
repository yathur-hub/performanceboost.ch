/**
 * Personal Branding & Thought Leadership (/media/personal-branding), Leistung von performanceboost Media.
 * Siehe docs/dachmarke/05-personal-branding.md.
 *
 * Kommerzielle Kommunikationsdienstleistung unter redaktioneller Federführung von Media, mit Studios (Bild und Film),
 * Marketing (Verbreitung) und Technology (Infrastruktur) nach Bedarf. Getrennt von eigenen redaktionellen Formaten.
 * Hero-Texte vom Inhaber vorgegeben (06.12.2026). Keine Preise, Laufzeiten, Erfolgsgarantien, Followerzahlen oder
 * erfundenen Referenzen.
 */
import type { DivisionId } from './divisions';

export const PERSONAL_BRANDING = {
  slug: 'personal-branding',
  path: '/media/personal-branding',
  navLabel: 'Personal Branding',
  name: 'Personal Branding & Thought Leadership',
  teaser:
    'Strategischer Aufbau von Personenmarken für Unternehmer, Führungskräfte und Experten. Positionierung, Ghostwriting, Film und Foto, Verbreitung und auf Wunsch die Anbindung an Website und CRM.',

  hero: {
    eyebrow: 'Personal Branding & Thought Leadership',
    lines: ['Build authority.', 'Become the reference.'],
    subheadline:
      'Wir unterstützen Unternehmer, Führungskräfte und Experten beim strategischen Aufbau ihrer Personenmarke. Von der persönlichen Positionierung über die redaktionelle Begleitung und professionelle Content-Produktion bis zum gezielten Aufbau von Reichweite, Vertrauen und fachlicher Autorität.',
    primaryCta: 'Personenmarke entwickeln',
    secondaryCta: 'Unser Ansatz',
  },

  intro: {
    title: 'Was eine Personenmarke ausmacht',
    paragraphs: [
      'Eine Personenmarke ist das Bild, das andere von einer Person haben: wofür sie steht, was sie kann und warum man sich an sie wendet. Dieses Bild entsteht ohnehin, durch Gespräche, Auftritte, Empfehlungen und das, was online über jemanden zu finden ist. Personal Branding heisst, es bewusst zu gestalten, statt es dem Zufall zu überlassen.',
      'Eine starke Personenmarke entsteht nicht allein durch Reichweite oder regelmässige Beiträge. Sie braucht eine klare Positionierung, Inhalte mit Substanz, eine Kommunikation, die über die Zeit zusammenpasst, und vor allem eine glaubwürdige Verbindung zwischen der tatsächlichen Person und ihrem öffentlichen Auftritt. Wir machen vorhandene Expertise sichtbar und verständlich. Wir erfinden keine.',
    ],
  },

  importance: {
    title: 'Warum eine Personenmarke für Unternehmen zählt',
    intro:
      'Menschen vertrauen Menschen. Gerade bei erklärungsbedürftigen Leistungen, hohen Auftragswerten oder langen Entscheidungswegen wollen Kundinnen, Partner und Mitarbeitende wissen, wer hinter einem Unternehmen steht und wie diese Person denkt.',
    points: [
      { title: 'Vertrauen vor dem ersten Gespräch', desc: 'Wer Ihre Haltung und Ihr Fachwissen bereits kennt, kommt mit Vorwissen ins Gespräch und mit weniger Vorbehalten.' },
      { title: 'Unterscheidbarkeit', desc: 'Leistungen lassen sich vergleichen, Menschen nicht. Eine klare Perspektive macht Sie für die richtigen Personen erkennbar.' },
      { title: 'Wirkung über das Unternehmen hinaus', desc: 'Eine Personenmarke stärkt die Arbeitgebermarke, öffnet Türen zu Medien, Bühnen und Netzwerken und bleibt, wenn sich Rollen verändern.' },
    ],
  },

  dimensions: [
    {
      id: 'strategy',
      label: '01',
      title: 'Personal Brand Strategy',
      lead: 'Die strategische Grundlage: wofür Sie stehen, für wen Sie relevant sind und wie Sie sich von anderen unterscheiden.',
      why: 'Wer ohne Positionierung Inhalte produziert, veröffentlicht viel und wird trotzdem nicht mit einem Thema verbunden. Die Positionierung entsteht aus dem, was eine Person tatsächlich kann, erlebt hat und vertritt. Sie wird nicht erfunden, sondern herausgearbeitet.',
      services: [
        'Persönlichkeits- und Kompetenzanalyse',
        'Analyse der heutigen öffentlichen Wahrnehmung',
        'Zielgruppen-, Wettbewerbs- und Umfeldanalyse',
        'Positionierung und Differenzierungsmerkmale',
        'Kernbotschaften und Themenfelder',
        'Persönliche Markenidentität und Tone of Voice',
        'Kommunikations- und Kanalstrategie',
        'Roadmap für die nächsten Monate',
      ],
      example: 'Eine Unternehmensberaterin wird für vieles angefragt. Die Analyse zeigt, wo ihre Erfahrung am tiefsten ist, und daraus entstehen zwei Themenfelder, mit denen sie künftig verbunden werden will.',
      results: 'Positionierungspapier, Kernbotschaften, Themenarchitektur, Tone of Voice und eine Roadmap.',
    },
    {
      id: 'thought-leadership',
      label: '02',
      title: 'Thought Leadership',
      lead: 'Fachliche Autorität in Themen, die für Ihre Zielgruppe zählen.',
      why: 'Sichtbarkeit heisst, gesehen zu werden. Autorität heisst, gefragt zu werden. Der Unterschied entsteht durch eigene Perspektiven, fundierte Aussagen, nachvollziehbare Argumente und Wissen, das andere tatsächlich weiterbringt, immer wieder und über längere Zeit.',
      services: [
        'Expertenpositionierung und strategische Themenfelder',
        'Eigene Perspektiven und Standpunkte entwickeln',
        'Fachartikel, Expertenbeiträge und Hintergrundanalysen',
        'Branchenkommentare und Meinungsbeiträge',
        'Interviewformate und Unternehmerporträts',
        'Aufbereitung eigener Erfahrungen und Erkenntnisse',
        'Wiederkehrende Wissensformate',
      ],
      example: 'Ein CEO äussert sich regelmässig zu einer Entwicklung in seiner Branche, mit Daten aus dem eigenen Unternehmen und einer klaren Meinung, die er auch in Gesprächen vertritt.',
      results: 'Fachbeiträge, Kommentare, Interviews und Formate, die eine erkennbare Haltung vermitteln.',
    },
    {
      id: 'editorial',
      label: '03',
      title: 'Editorial Strategy & Ghostwriting',
      lead: 'Laufende redaktionelle Begleitung, damit aus Wissen regelmässig gute Inhalte werden.',
      why: 'Ghostwriting heisst nicht, eine künstliche Persönlichkeit zu schaffen. In Gesprächen holen wir Wissen, Erfahrungen und Standpunkte ab und bringen sie in eine lesbare Form. Ihre Ausdrucksweise bleibt erkennbar, und veröffentlicht wird nur, was Sie freigegeben haben.',
      services: [
        'Redaktionelle Themen- und Redaktionsplanung',
        'Content-Strategie und wiederkehrende Formate',
        'Recherche- und Briefinggespräche',
        'Interviewbasierte Content-Erstellung',
        'LinkedIn-Ghostwriting, Fachartikel und Newsletter',
        'Persönliche Geschichten und Erfahrungsberichte',
        'Executive Communications',
        'Redaktionelle Qualitätssicherung',
      ],
      example: 'Eine Fachexpertin hat wenig Zeit zum Schreiben. In einem Gespräch von einer Stunde entstehen die Inhalte für mehrere Beiträge, die sie vor der Veröffentlichung prüft und anpasst.',
      results: 'Redaktionsplan, freigegebene Beiträge, Artikel und Newsletter in Ihrer Sprache.',
    },
    {
      id: 'visual',
      label: '04',
      title: 'Visual Identity & Content Production',
      lead: 'Professionelle Fotos und Filme, umgesetzt mit performanceboost Studios.',
      why: 'Menschen erinnern sich an Gesichter und Stimmen. Eine einheitliche Bildsprache macht eine Person über alle Kanäle wiedererkennbar. An einem gut geplanten Produktionstag entstehen Porträts, Videointerviews, Kurzvideos und Material für Wochen, mit filmischer Qualität statt Handyaufnahmen.',
      services: [
        'Visuelle Markenidentität und Bildsprache',
        'Personal Branding Photography und Businessporträts',
        'Executive Portraits',
        'Personal Brand Films, Founder Stories und Persönlichkeitsfilme',
        'Videointerviews und interviewbasierte Kurzvideos',
        'Reels, Short-Form-Videos und Behind-the-Scenes',
        'Dokumentarische Persönlichkeitsformate',
        'Content Days und visuelle Content-Bibliotheken',
        'Plattformgerechte Aufbereitung',
      ],
      example: 'Ein Gründer braucht neue Porträts, einen kurzen Film über seine Geschichte und Material für Social Media. Alles entsteht an einem Content Day mit gemeinsamem Look.',
      results: 'Porträtserie, Personal Brand Film, Videointerviews, Kurzvideos und eine geordnete Bild- und Videobibliothek.',
      division: 'studios' as DivisionId,
      link: { href: '/studios/fotografie-social-content', label: 'Fotografie & Social Content bei Studios' },
    },
    {
      id: 'distribution',
      label: '05',
      title: 'Distribution & Audience Development',
      lead: 'Inhalte zu den Menschen bringen, für die sie relevant sind, mit performanceboost Marketing.',
      why: 'Reichweite ist kein Selbstzweck. Hundert Entscheiderinnen aus Ihrer Branche sind wertvoller als zehntausend zufällige Follower. Wir bauen Zielgruppen über Relevanz, Netzwerk und gezielte Verbreitung auf, ohne gekaufte Follower, künstliche Interaktionen, Engagement-Gruppen oder automatisierte Kommentare.',
      services: [
        'Auswahl der passenden Kanäle',
        'Strategien für LinkedIn, Instagram und YouTube',
        'Persönliche Website als eigener Kanal',
        'Organische Verbreitung und Content Repurposing',
        'Zielgruppen-, Netzwerk- und Community-Entwicklung',
        'Social Selling',
        'Optional bezahlte Verbreitung',
        'Auswertung von Reichweite und Resonanz',
      ],
      example: 'Ein Vertriebsleiter will mit Einkaufsverantwortlichen in seiner Branche vernetzt sein. Statt auf Reichweite setzt die Strategie auf gezielte Kontakte, Kommentare und Inhalte zu deren Fragen.',
      results: 'Kanalstrategie, Veröffentlichungsrhythmus, Netzwerkplan und regelmässige Auswertungen.',
      division: 'marketing' as DivisionId,
      link: { href: '/marketing', label: 'performanceboost Marketing' },
    },
    {
      id: 'business',
      label: '06',
      title: 'Business Integration & Optimization',
      lead: 'Wo es zu den Zielen passt, die Verbindung zu Website, Anfragen und CRM, mit Technology und Marketing.',
      why: 'Eine etablierte Personenmarke kann zu Kundenanfragen, Mandaten, Partnerschaften, Vortrags- und Medienanfragen oder neuen beruflichen Möglichkeiten führen. Damit daraus nichts verloren geht, braucht es eine Anlaufstelle und einfache Wege zur Kontaktaufnahme. Nicht jede Personenmarke verfolgt kommerzielle Ziele, deshalb ist dieser Teil optional.',
      services: [
        'Persönliche Websites und Executive Websites',
        'Landingpages und Kontaktmöglichkeiten',
        'Anfrageprozesse und Newsletter-Infrastruktur',
        'CRM-Anbindung, Lead-Qualifizierung und Marketing Automation',
        'Analytics und Content-Performance',
        'Laufende strategische Weiterentwicklung',
      ],
      example: 'Eine Beraterin erhält über LinkedIn vermehrt Anfragen. Eine persönliche Website mit Anfrageformular und einer einfachen CRM-Anbindung sorgt dafür, dass jede Anfrage beantwortet wird.',
      results: 'Persönliche Website, Anfrageweg, CRM-Anbindung und eine Auswertung, die zeigt, woher Anfragen kommen.',
      division: 'technology' as DivisionId,
      link: { href: '/technology', label: 'performanceboost Technology' },
    },
  ],

  audiences: [
    { title: 'Unternehmer und Gründer', desc: 'Persönliche Bekanntheit, Vertrauen und unternehmerische Glaubwürdigkeit, die neue Geschäftsmöglichkeiten eröffnen.' },
    { title: 'CEOs und Führungskräfte', desc: 'Executive Branding, Führungskommunikation und eine öffentliche Wahrnehmung, die zur Rolle passt.' },
    { title: 'Unternehmensberater und Selbständige', desc: 'Sichtbare Expertise, die von Mitbewerbern unterscheidet und die Gewinnung von Mandaten unterstützt.' },
    { title: 'Fachexperten und Spezialisten', desc: 'Komplexe Themen verständlich vermitteln und als Ansprechperson für ein Fachgebiet wahrgenommen werden.' },
    { title: 'Verwaltungsräte und Entscheidungsträger', desc: 'Eine professionelle Reputation, die Erfahrung sichtbar macht und das Netzwerk erweitert.' },
    { title: 'Vertriebsverantwortliche', desc: 'Beziehungen auf Vertrauen aufbauen, Social Selling und langfristige Kundenbeziehungen pflegen.' },
    { title: 'Weitere Persönlichkeiten', desc: 'Alle, die ihre fachliche, berufliche oder gesellschaftliche Positionierung bewusst weiterentwickeln möchten.' },
  ],

  impact: {
    title: 'Wie eine Personenmarke wirtschaftlich wirken kann',
    intro:
      'Personal Branding wirkt über mehrere Stufen. Die Kette zeigt, wie aus einer klaren Positionierung über die Zeit Geschäftsmöglichkeiten entstehen können. Sie ist kein Automatismus und verläuft selten geradlinig. Ergebnisse hängen von Thema, Markt, Ausdauer und vielen weiteren Faktoren ab.',
    steps: [
      { title: 'Positionierung', desc: 'Sie legen fest, wofür Sie stehen, welche Expertise Sie haben und für wen Sie relevant sind.' },
      { title: 'Content & Publikation', desc: 'Wissen, Erfahrungen und Standpunkte erscheinen in passenden Formaten.' },
      { title: 'Relevante Reichweite', desc: 'Die Inhalte erreichen Menschen, für die das Thema tatsächlich wichtig ist.' },
      { title: 'Fachliche Autorität', desc: 'Durch kontinuierliche, fundierte Kommunikation werden Sie als kompetente Ansprechperson wahrgenommen.' },
      { title: 'Vertrauen', desc: 'Wiederholte relevante Berührungspunkte schaffen Vertrautheit und Glaubwürdigkeit.' },
      { title: 'Anfragen', desc: 'Aus Sichtbarkeit und Reputation entstehen Kontakte und Anfragen.' },
      { title: 'Geschäftsmöglichkeiten', desc: 'Mandate, Aufträge, Partnerschaften, Bühnen und berufliche Chancen.' },
      { title: 'Kundenentwicklung', desc: 'Bestehende Beziehungen werden durch kontinuierliche Kommunikation vertieft.' },
    ],
  },

  collaboration: {
    title: 'Ein Mandat, vier Kompetenzen',
    intro:
      'Personal Branding verbindet Strategie, Redaktion, Bild, Verbreitung und Technik. Bei performanceboost liegen diese Kompetenzen in einem Unternehmen. Sie beauftragen nur, was Sie brauchen, und erweitern, wenn sich Ihre Ziele entwickeln.',
    roles: [
      { division: 'media' as DivisionId, title: 'Strategische und redaktionelle Federführung', points: ['Positionierung', 'Thought Leadership', 'Recherche und Interviewführung', 'Redaktionelle Strategie und Ghostwriting', 'Persönlichkeitsformate'] },
      { division: 'studios' as DivisionId, title: 'Kreative und audiovisuelle Umsetzung', points: ['Filmproduktion', 'Fotografie', 'Personal Brand Films', 'Videointerviews', 'Visuelle Markenidentität'] },
      { division: 'marketing' as DivisionId, title: 'Distribution und Zielgruppenentwicklung', points: ['Kanalstrategie', 'Content-Distribution', 'Reichweitenentwicklung', 'Kampagnen und Social Selling', 'Kundengewinnung'] },
      { division: 'technology' as DivisionId, title: 'Digitale Infrastruktur', points: ['Persönliche Websites', 'CRM und Anfrageprozesse', 'Automatisierung', 'Analytics', 'Systemintegration'] },
    ],
  },

  method: {
    title: 'Unser Ansatz',
    intro: 'Ein Orientierungsrahmen in fünf Phasen. Welche davon ein Mandat umfasst und wie lange sie dauern, richtet sich nach Ihren Zielen und Ihrer Ausgangslage.',
    phases: [
      { label: 'Discovery & Positioning', title: 'Verstehen und positionieren', points: ['Persönlichkeit und fachliche Expertise verstehen', 'Heutige Wahrnehmung analysieren', 'Zielgruppen und Ziele festlegen', 'Strategische Positionierung'] },
      { label: 'Brand & Editorial Architecture', title: 'Marke und Redaktion aufbauen', points: ['Markenidentität und Kernbotschaften', 'Themenarchitektur und Tone of Voice', 'Content- und Kanalstrategie', 'Visuelles Grundkonzept'] },
      { label: 'Production & Launch', title: 'Produzieren und starten', points: ['Redaktionelle Inhalte erstellen', 'Fotografie und Film', 'Kanäle aufbereiten', 'Erste Veröffentlichungen, optional Website und Infrastruktur'] },
      { label: 'Distribution & Development', title: 'Verbreiten und entwickeln', points: ['Kontinuierlich veröffentlichen', 'Redaktionelle Begleitung', 'Zielgruppe, Netzwerk und Community entwickeln', 'Wahrnehmung beobachten'] },
      { label: 'Optimization & Growth', title: 'Auswerten und ausbauen', points: ['Kennzahlen und Resonanz auswerten', 'Themen und Formate weiterentwickeln', 'Relevante Kanäle ausbauen', 'Optional geschäftliche Prozesse anbinden'] },
    ],
  },

  models: {
    title: 'Formen der Zusammenarbeit',
    intro: 'Mögliche Leistungsrahmen. Umfang und Preis legen wir nach einem ersten Gespräch in einer Offerte fest.',
    items: [
      { title: 'Personal Brand Foundation', forWhom: 'Für eine neue Personenmarke oder eine grundlegende Neuausrichtung', desc: 'Ein abgeschlossenes Strategieprojekt.', parts: ['Positionierungsstrategie', 'Zielgruppenanalyse', 'Kernbotschaften und Themenarchitektur', 'Content- und Kanalstrategie', 'Visuelles Grundkonzept', 'Umsetzungsroadmap'] },
      { title: 'Personal Brand Development', forWhom: 'Für eine kontinuierlich gepflegte öffentliche Präsenz', desc: 'Laufende strategische und redaktionelle Begleitung.', parts: ['Regelmässige Strategiegespräche', 'Themenplanung und Ghostwriting', 'Content-Erstellung und Qualitätssicherung', 'Verbreitung', 'Auswertung und Weiterentwicklung'] },
      { title: 'Executive Personal Branding', forWhom: 'Für Unternehmer, Führungskräfte und Experten mit hohen Anforderungen', desc: 'Umfassende Begleitung über alle vier Geschäftsbereiche.', parts: ['Strategische Markenführung und Thought Leadership', 'Executive Communications', 'Film- und Fotoproduktion', 'Kontinuierliche redaktionelle Begleitung', 'Zielgruppenentwicklung', 'Digitale Infrastruktur, optional CRM und Anfrageprozesse'] },
    ],
    single: {
      title: 'Einzelne Leistungen',
      items: ['Personal Branding Workshop', 'Porträtfotografie', 'Personal Brand Film', 'Ghostwriting', 'Content Day', 'Persönliche Website', 'LinkedIn-Strategie'],
    },
  },

  measurement: {
    title: 'Woran sich die Entwicklung messen lässt',
    intro:
      'Welche Kennzahlen zählen, hängt von Ihren Zielen ab. Nicht jede Wirkung lässt sich einem einzelnen Beitrag oder Kanal zuordnen, eine Empfehlung im Gespräch taucht in keiner Statistik auf. Followerzahlen allein sagen wenig.',
    groups: [
      { title: 'Sichtbarkeit', items: ['Relevante Reichweite', 'Profilaufrufe', 'Entwicklung der Zielgruppe', 'Präsenz in den definierten Themen'] },
      { title: 'Resonanz', items: ['Qualitative Interaktionen', 'Relevante Kommentare', 'Geteilte und gespeicherte Beiträge', 'Rückmeldungen aus der Zielgruppe'] },
      { title: 'Reputation und Autorität', items: ['Wahrnehmung als Fachperson', 'Medien- und Vortragsanfragen', 'Empfehlungen', 'Qualität des Netzwerks'] },
      { title: 'Geschäftliche Wirkung', items: ['Qualifizierte Anfragen', 'Neue Geschäftskontakte', 'Mandate und Partnerschaften', 'Unterstützte Verkaufschancen'] },
    ],
  },

  responsibility: {
    title: 'Verantwortung und Authentizität',
    intro:
      'Personal Branding ist eine Kommunikationsdienstleistung im Auftrag einer Person. Weil Media auch eigene redaktionelle Formate veröffentlicht, halten wir die Grenzen klar.',
    items: [
      { title: 'Echt statt erfunden', desc: 'Aussagen beruhen auf tatsächlichen Erfahrungen, Kompetenzen und Überzeugungen. Wir erfinden keine Qualifikationen, Erlebnisse oder Geschichten.' },
      { title: 'Ihre Stimme', desc: 'Ghostwriting gibt Ihrem Wissen eine Form. Ihre Ausdrucksweise bleibt erkennbar, und nichts erscheint ohne Ihre Freigabe.' },
      { title: 'Auftrag bleibt Auftrag', desc: 'Personal Branding ist bezahlte Kommunikation im Namen einer Person. Es wird nie als unabhängiger Beitrag von Media ausgegeben, eigene Formate bleiben davon getrennt.' },
      { title: 'Interessenkonflikte offen', desc: 'Kommt eine Person, die wir im Personal Branding begleiten, in einem eigenen Format von Media vor, legen wir das offen oder verzichten auf den Beitrag.' },
      { title: 'Rechte und Daten', desc: 'Persönlichkeitsrechte, Datenschutz und Urheberrechte gelten für alle Inhalte, auch für Bilder von Dritten und Aussagen anderer.' },
      { title: 'KI mit Grenzen', desc: 'KI kann bei Recherche, Transkription oder Entwürfen helfen. Sie erzeugt keine künstliche Persönlichkeit und keine Aussagen, die Sie nicht vertreten.' },
    ],
  },

  faq: [
    { q: 'Was ist Personal Branding?', a: 'Der bewusste und langfristige Aufbau einer glaubwürdigen Personenmarke. Dazu gehören eine klare Positionierung, Inhalte mit Substanz, ein einheitlicher Auftritt und die Pflege der Beziehungen zu den Menschen, für die Sie relevant sein möchten.' },
    { q: 'Für wen eignet sich der Aufbau einer Personenmarke?', a: 'Für Unternehmer, Führungskräfte, Beraterinnen, Selbständige, Fachexperten, Verwaltungsräte und Vertriebsverantwortliche, also für alle, deren berufliche Wirkung davon abhängt, wie andere sie wahrnehmen. Entscheidend ist eine fachliche, unternehmerische oder gesellschaftliche Substanz, die sichtbar werden soll.' },
    { q: 'Was unterscheidet Personal Branding von Social-Media-Marketing?', a: 'Social-Media-Marketing bewirbt meist ein Unternehmen oder Produkt auf einzelnen Kanälen. Personal Branding beginnt bei der Person: bei Positionierung, Themen und Haltung. Social Media ist dabei ein möglicher Kanal neben Vorträgen, Fachartikeln, Medien, der eigenen Website und persönlichen Gesprächen.' },
    { q: 'Was ist Thought Leadership?', a: 'Die Wahrnehmung als Person, die in einem Thema eigene, fundierte Perspektiven einbringt. Sie entsteht nicht durch Häufigkeit, sondern durch Aussagen, die andere weiterbringen, und durch eine Haltung, die man auch im Gespräch vertritt.' },
    { q: 'Muss ich bereits eine grosse Reichweite haben?', a: 'Nein. Viele beginnen mit einem kleinen, aber passenden Netzwerk. Wichtiger als die Zahl ist, ob die richtigen Menschen Sie wahrnehmen. Reichweite lässt sich aufbauen, eine unklare Positionierung lässt sich mit Reichweite nicht ausgleichen.' },
    { q: 'Muss ich selbst regelmässig schreiben?', a: 'Nein. Wir führen regelmässige Gespräche mit Ihnen und erstellen daraus die Inhalte. Sie prüfen und geben frei. Wer gern selbst schreibt, erhält stattdessen Themenplanung, Redaktion und Feedback.' },
    { q: 'Wie funktioniert Ghostwriting?', a: 'In einem Briefing- oder Interviewgespräch sammeln wir Ihre Erfahrungen, Meinungen und Beispiele. Daraus entstehen Entwürfe in Ihrer Sprache. Sie korrigieren und geben frei, und mit jeder Runde treffen die Texte Ihre Ausdrucksweise besser. Nichts erscheint ohne Ihre Zustimmung.' },
    { q: 'Wie bleibt meine persönliche Ausdrucksweise erhalten?', a: 'Wir arbeiten mit Ihren eigenen Formulierungen aus den Gesprächen, halten typische Wendungen und Tabus in einem kurzen Leitfaden fest und passen die Texte an Ihre Rückmeldungen an. Inhalte, die nicht nach Ihnen klingen, gehen nicht hinaus.' },
    { q: 'Muss ich vor der Kamera stehen?', a: 'Nein, Personal Branding funktioniert auch über Text und Fotos. Video ist aber oft der schnellste Weg, Vertrauen aufzubauen. Wenn Sie sich vor der Kamera unwohl fühlen, beginnen wir mit Interviewsituationen, in denen Sie einfach im Gespräch antworten.' },
    { q: 'Welche Kanäle eignen sich für meine Personenmarke?', a: 'Das hängt davon ab, wo Ihre Zielgruppe ist. Für Unternehmer und Führungskräfte im B2B ist LinkedIn häufig zentral, für sichtbare Persönlichkeiten auch Instagram oder YouTube. Eine eigene Website ist der Kanal, der Ihnen gehört. Wir wählen wenige Kanäle und bespielen sie gut.' },
    { q: 'Wie lange dauert der Aufbau einer Personenmarke?', a: 'Die Positionierung ist ein überschaubares Projekt. Der Aufbau von Autorität und Vertrauen ist ein langfristiger Prozess, der Kontinuität über Monate und Jahre braucht. Einen realistischen Rahmen besprechen wir anhand Ihrer Ziele.' },
    { q: 'Wie misst man den Erfolg?', a: 'An den Zielen, die wir zu Beginn festlegen: etwa relevante Reichweite, Qualität der Resonanz, Anfragen für Vorträge oder Medien, neue Geschäftskontakte oder Mandate. Nicht alles lässt sich einem Beitrag zuordnen. Deshalb kombinieren wir Zahlen mit Rückmeldungen aus Gesprächen.' },
    { q: 'Kann Personal Branding zur Kundengewinnung beitragen?', a: 'Ja, häufig. Vertrauen in eine Person senkt die Hürde für eine Anfrage, besonders bei Beratung und erklärungsbedürftigen Leistungen. Garantieren lässt sich das nicht. Wenn es Ihr Ziel ist, verbinden wir die Personenmarke auf Wunsch mit Website, Anfrageprozess und CRM.' },
    { q: 'Was kostet professionelles Personal Branding?', a: 'Das hängt vom Umfang ab, etwa davon, ob es um ein Strategieprojekt, laufendes Ghostwriting oder zusätzlich Film, Foto und Website geht. Nach einem ersten Gespräch erhalten Sie eine Offerte für den vereinbarten Umfang.' },
    { q: 'Kann ich einzelne Leistungen separat beauftragen?', a: 'Ja. Ein Workshop, Porträts, ein Personal Brand Film, ein Content Day, eine persönliche Website oder eine LinkedIn-Strategie lassen sich einzeln beauftragen. Eine laufende Begleitung ist möglich, aber keine Voraussetzung.' },
  ],

  cta: {
    title: 'Wofür sollen Menschen an Sie denken?',
    text: 'Erzählen Sie uns, wo Sie heute stehen und was Ihre Personenmarke bewirken soll. Wir melden uns mit einer ersten Einschätzung und einem Vorschlag für das Gespräch.',
    label: 'Personenmarke entwickeln',
  },

  seo: {
    title: 'Personal Branding Schweiz | performanceboost',
    description:
      'Strategischer Aufbau Ihrer Personenmarke. Positionierung, Thought Leadership, Ghostwriting, professionelle Content-Produktion und Reichweitenaufbau.',
    ogTitle: 'Build authority. Become the reference. | performanceboost',
    ogDescription:
      'Wir entwickeln Personenmarken strategisch und setzen sie redaktionell, kreativ und technologisch um. Für Unternehmer, Führungskräfte und Experten.',
    keywords: ['Personal Branding Schweiz', 'Personenmarke aufbauen', 'Personal Branding Beratung', 'Thought Leadership', 'Executive Branding', 'LinkedIn Ghostwriting', 'Personal Brand Film'],
  },

  assetNeeds: [
    'Freigegebene Porträtserie einer begleiteten Person oder des Inhabers (Hochformat und Querformat)',
    'Ausschnitt aus einem freigegebenen Personal Brand Film oder Videointerview',
    'Making-of eines Content Days',
    'Freigegebene Referenz eines Personal-Branding-Mandats (Zitat mit Namen)',
  ],
};

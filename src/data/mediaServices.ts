/**
 * Leistungsseiten von performanceboost Media (/media/<slug>) und die redaktionellen Qualitätsstandards (/media/qualitaetsstandards).
 * Siehe docs/dachmarke/03-media.md.
 *
 * Media (Redaktion & Medienformate) arbeitet mit redaktionellen Methoden, positioniert sich aber nicht als Journalismus
 * (Entscheid 06.12.2026). Regeln für alle Texte:
 * - Keine erfundenen Publikationen, Medienmarken, Serien, Frequenzen, Reichweiten, Partner oder Teams.
 * - Keine Podcasts und keine Audio-Shows (nicht Teil des Angebots).
 * - Beispiele für Themen sind als Beispiele gekennzeichnet und enthalten keine Tatsachenbehauptungen.
 * - Eigene redaktionelle Beiträge sind nicht käuflich. Auftragsarbeiten werden immer als solche gekennzeichnet.
 * - Keine journalistischen Berufsbezeichnungen, Akkreditierungen, Mitgliedschaften oder Zertifizierungen.
 * - «Media» statt «die Redaktion» als Organisationsbegriff (inhabergeführtes Unternehmen ohne Redaktionsteam).
 */
import type { ServicePage } from './servicePages';

export const MEDIA_SERVICES: ServicePage[] = [
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'recherche-redaktion',
    path: '/media/recherche-redaktion',
    name: 'Recherche & Redaktion',
    teaser: 'Fundierte Themenrecherche, recherchebasierte Interviews, Faktenprüfung und verständlich geschriebene Beiträge zu Wirtschaft, Technologie und Branchen.',
    frame: 'column',
    order: ['intro', 'offerings', 'distinction', 'approach', 'process', 'applications', 'deliverables', 'principles', 'cross', 'faq'],
    hero: {
      title: 'Sorgfältig recherchierte Beiträge zu Wirtschaft und Technologie.',
      intro:
        'Wir recherchieren Themen aus Wirtschaft, Technologie und Gesellschaft, führen recherchebasierte Interviews, prüfen Informationen an mehreren Quellen und schreiben Beiträge, die auch ohne Fachwissen verständlich sind. Für eigene Veröffentlichungen ebenso wie als klar gekennzeichnete Auftragsarbeit.',
      ctaLabel: 'Thema vorschlagen',
    },
    intro: {
      title: 'Was eine fundierte Recherche ausmacht',
      paragraphs: [
        'Viele Texte über Wirtschaft und Technologie geben wieder, was Unternehmen, Verbände oder Anbieter über sich selbst sagen. Eine Recherche fragt weiter. Woher stammt eine Zahl, wer profitiert von einer Aussage, und gibt es Stimmen, die es anders sehen? Erst wenn diese Fragen geklärt sind, beginnt das Schreiben.',
        'Danach geht es um Verständlichkeit. Ein Beitrag über Zinsentwicklung, Fachkräftemangel oder den Einsatz von KI in einer Branche soll auch Leserinnen und Leser erreichen, die nicht täglich damit arbeiten. Dafür übersetzen wir Fachbegriffe, wählen anschauliche Beispiele und machen kenntlich, was gesichert ist und was eine Einschätzung bleibt.',
      ],
      audienceTitle: 'Wofür diese Arbeit gedacht ist',
      audience: [
        'Eigene redaktionelle Beiträge von performanceboost Media zu Wirtschaft und Technologie',
        'Medien und Publikationen, die einen recherchierten Beitrag als Auftrag vergeben',
        'Verbände, Organisationen und Unternehmen, die Fachbeiträge als gekennzeichnete Auftragskommunikation veröffentlichen',
        'Hinweise und Themenvorschläge aus der Öffentlichkeit',
      ],
    },
    offerings: {
      title: 'Tätigkeitsfelder',
      groups: [
        {
          label: 'Recherche',
          items: [
            { title: 'Themenrecherche', desc: 'Die systematische Suche nach Informationen zu einer Fragestellung, in Dokumenten, Daten, Registern und Gesprächen, bis sich ein belastbares Bild ergibt.' },
            { title: 'Hintergrund- und Themenrecherche', desc: 'Vorarbeit für einen Beitrag oder ein Interview: Wer sind die Beteiligten, was ist bereits bekannt, und welche Fragen sind offen?' },
            { title: 'Quellenanalyse', desc: 'Wir prüfen, woher eine Information stammt, wie nah die Quelle am Geschehen ist und welches Interesse sie verfolgt.' },
            { title: 'Faktenprüfung', desc: 'Zahlen, Zitate, Daten und Namen werden vor der Veröffentlichung an der Primärquelle geprüft. Was sich nicht prüfen lässt, wird entsprechend gekennzeichnet oder weggelassen.' },
          ],
        },
        {
          label: 'Beiträge',
          items: [
            { title: 'Hintergrundberichte', desc: 'Längere Beiträge, die eine Entwicklung erklären: wie es dazu kam, wer betroffen ist und welche Folgen absehbar sind.' },
            { title: 'Beiträge zu Wirtschaft und Unternehmen', desc: 'Beiträge über Unternehmen, Märkte und wirtschaftliche Entwicklungen, mit Zahlen, die eingeordnet statt nur genannt werden.' },
            { title: 'Beiträge zu Technologie', desc: 'Beiträge darüber, was neue Technologien in der Praxis verändern, jenseits von Ankündigungen der Hersteller.' },
            { title: 'Branchenanalysen', desc: 'Eine Branche im Überblick: Struktur, Herausforderungen und Stimmen aus der Praxis, für Leserinnen und Leser innerhalb und ausserhalb der Branche.' },
            { title: 'Fachartikel', desc: 'Beiträge zu einem Fachthema, verständlich geschrieben und mit überprüfbaren Angaben.' },
          ],
        },
        {
          label: 'Recherchebasierte Interviews',
          items: [
            { title: 'Recherchebasierte Interviews', desc: 'Gespräche zu einem aktuellen oder grundsätzlichen Thema, vorbereitet mit Hintergrundrecherche und mit Raum für Nachfragen, wenn eine Antwort ausweicht.' },
            { title: 'Experteninterviews und Fachgespräche', desc: 'Fachleute erklären Zusammenhänge und ordnen Entwicklungen ein. Wo sie sich widersprechen, kommen beide Seiten vor.' },
            { title: 'Hintergrundgespräche', desc: 'Vertrauliche Gespräche zur Recherche. Was daraus verwendet wird und wie, vereinbaren wir vorab.' },
            { title: 'Schriftliche Interviews und Videointerviews', desc: 'Frage und Antwort als Text mit Einordnung oder als Film, produziert mit Studios. Zitate werden bei schriftlichen Interviews autorisiert, kritische Passagen bleiben stehen.' },
          ],
        },
        {
          label: 'Aufbereitung',
          items: [
            { title: 'Redaktionelle Konzeption', desc: 'Welcher Zugang, welche Form und welche Länge passen zu einem Thema und zu den Menschen, die es lesen sollen?' },
            { title: 'Aufbereitung komplexer Sachverhalte', desc: 'Regulierungen, technische Verfahren oder Finanzierungsmodelle so erklärt, dass man sie nach dem Lesen anderen erklären kann.' },
            { title: 'Wissensvermittlung in Text und Bild', desc: 'Beiträge mit Grafiken, Fotos oder kurzen Videos, wenn ein Sachverhalt sich so besser verstehen lässt.' },
            { title: 'Redaktionelle Auftragsarbeiten', desc: 'Recherchierte Beiträge im Auftrag eines Mediums oder einer Organisation. Wer bezahlt, wird offengelegt, und die Sorgfaltsregeln gelten unverändert.' },
          ],
        },
      ],
    },
    distinction: {
      title: 'Fakt, Einschätzung und Meinung',
      intro: 'Leserinnen und Leser sollen erkennen können, welche Art von Aussage sie vor sich haben. Wir trennen deshalb sichtbar.',
      columns: [
        { title: 'Fakt', desc: 'Was belegt ist.', points: ['Geprüft an einer Primärquelle oder an mehreren unabhängigen Quellen', 'Mit Quelle genannt, wo das möglich ist', 'Wird korrigiert, wenn er sich als falsch herausstellt'] },
        { title: 'Einschätzung', desc: 'Was Fachleute aus Fakten folgern.', points: ['Wird einer Person oder Institution zugeordnet', 'Mehrere Einschätzungen, wenn Fachleute uneinig sind', 'Als Einschätzung formuliert, nicht als Tatsache'] },
        { title: 'Meinung', desc: 'Was jemand findet.', points: ['Erscheint als Kommentar oder klar markierter Abschnitt', 'Ist nie in einem Bericht versteckt', 'Wird mit Namen gezeichnet'] },
      ],
    },
    approach: {
      title: 'Wie wir mit Quellen arbeiten',
      intro: 'Die Qualität eines Beitrags entscheidet sich in der Recherche. Diese Regeln wenden wir an.',
      items: [
        { title: 'Primärquelle zuerst', desc: 'Wir gehen zur ursprünglichen Quelle einer Information, etwa zum Geschäftsbericht, zur Studie oder zum Gesetzestext, statt Berichte über Berichte zu zitieren.' },
        { title: 'Unabhängige Bestätigung', desc: 'Wichtige Aussagen bestätigen wir an einer zweiten, unabhängigen Quelle. Gelingt das nicht, machen wir es im Text deutlich.' },
        { title: 'Interessen benennen', desc: 'Jede Quelle hat eine Perspektive. Wir halten fest, wer welche Interessen hat, und lassen bei strittigen Themen mehrere Seiten zu Wort kommen.' },
        { title: 'Zahlen einordnen', desc: 'Eine Zahl ohne Vergleich sagt wenig. Wir nennen Bezugsgrössen, Zeiträume und Methoden, damit Zahlen richtig gelesen werden können.' },
        { title: 'Recherche dokumentieren', desc: 'Quellen, Gesprächsnotizen und Prüfschritte halten wir intern fest, damit sich jede Aussage später nachvollziehen lässt.' },
        { title: 'Interviews fair führen', desc: 'Themen werden vorab abgesprochen, die Fragen nicht im Wortlaut. Bei der Autorisierung lassen sich Fakten und Formulierungen korrigieren, nicht der Inhalt des Gesprächs.' },
        { title: 'Verständlich schreiben', desc: 'Kurze Sätze, erklärte Fachbegriffe und Beispiele aus der Praxis. Ein Beitrag muss nicht kompliziert sein, um genau zu sein.' },
      ],
    },
    process: {
      title: 'Von der Frage zum Beitrag',
      intro: 'So entsteht ein recherchierter Beitrag. Bei Auftragsarbeiten kommt vor dem ersten Schritt die Klärung von Thema, Umfang und Kennzeichnung dazu.',
      steps: [
        { label: 'Fragestellung', title: 'Thema eingrenzen', desc: 'Aus einem Thema wird eine Frage, die sich beantworten lässt. Wir prüfen, ob sie relevant ist und was dazu bereits veröffentlicht wurde.' },
        { label: 'Recherche', title: 'Informationen sammeln', desc: 'Dokumente, Daten und Register auswerten, Gesprächspartnerinnen und Gesprächspartner finden und befragen.' },
        { label: 'Quellenprüfung', title: 'Belastbarkeit prüfen', desc: 'Jede tragende Aussage wird an ihrer Quelle geprüft und, wo nötig, unabhängig bestätigt.' },
        { label: 'Konzeption', title: 'Zugang und Aufbau', desc: 'Welcher Einstieg, welche Reihenfolge, welche Beispiele? Wir legen fest, was in den Beitrag gehört und was nicht.' },
        { label: 'Schreiben', title: 'Text und Visualisierung', desc: 'Der Beitrag entsteht, bei Bedarf mit Grafiken oder Fotos. Zitate werden mit den Gesprächspartnern abgestimmt.' },
        { label: 'Qualitätskontrolle', title: 'Faktencheck und Stellungnahme', desc: 'Zweite Durchsicht aller Fakten. Wer mit Vorwürfen konfrontiert wird, erhält vor der Veröffentlichung Gelegenheit zur Stellungnahme.' },
        { label: 'Publikation', title: 'Veröffentlichen und nachführen', desc: 'Der Beitrag erscheint mit Datum, Autorschaft und Hinweis auf Auftragsverhältnisse. Spätere Korrekturen werden sichtbar vermerkt.' },
      ],
    },
    applications: {
      title: 'Mögliche Fragestellungen',
      intro: 'So könnten Recherchen zu den Schwerpunktthemen von Media beginnen.',
      items: [
        { title: 'Technologie in der Praxis', desc: 'Was verändert sich in einem Treuhandbüro, einer Arztpraxis oder einem Handwerksbetrieb tatsächlich, wenn KI-Werkzeuge eingeführt werden, und was bleibt gleich?' },
        { title: 'Regionale Wirtschaft', desc: 'Wie gehen Unternehmen in einer Bergregion mit Fachkräftemangel, Saisonalität und Abwanderung um?' },
        { title: 'Unternehmertum', desc: 'Welche Hürden erleben Gründerinnen und Gründer in der Schweiz bei Finanzierung, Bewilligungen und erstem Personal?' },
        { title: 'Digitalisierung von Branchen', desc: 'Wie verändert sich eine Branche, wenn Kundinnen und Kunden Angebote online vergleichen und buchen?' },
      ],
      note: 'Beispiele für mögliche Fragestellungen. Es handelt sich nicht um veröffentlichte Beiträge.',
    },
    deliverables: {
      title: 'Mögliche Publikationsformate',
      intro: 'Welche Form ein Beitrag erhält, hängt vom Thema und vom Publikationsort ab.',
      items: [
        { title: 'Hintergrundbericht', desc: 'Ein längerer Beitrag, der eine Entwicklung erklärt und mehrere Perspektiven zusammenführt.' },
        { title: 'Fachbeitrag', desc: 'Ein Beitrag zu einem klar umrissenen Fachthema, mit überprüfbaren Angaben.' },
        { title: 'Branchenanalyse', desc: 'Eine Übersicht mit Daten, Einordnung und Stimmen aus der Praxis.' },
        { title: 'Erklärbeitrag', desc: 'Ein kurzer Beitrag, der einen Begriff, eine Regel oder ein Verfahren verständlich macht.' },
        { title: 'Interview', desc: 'Ein recherchebasiertes Gespräch als Text oder Video, mit Einordnung zu Person und Anlass.' },
        { title: 'Thematisches Dossier', desc: 'Mehrere Beiträge zu einem Thema, die zusammen ein vollständigeres Bild ergeben.' },
        { title: 'Videobeitrag', desc: 'Eine Recherche zusätzlich als kurzer Film, produziert mit Studios.' },
      ],
      note: 'Bei Auftragsarbeiten legen wir Umfang, Format und Kennzeichnung vorab gemeinsam fest. Die Recherche und ihre Ergebnisse bleiben unabhängig vom gewünschten Resultat.',
    },
    principles: {
      title: 'Was für Recherchen gilt',
      intro: 'Ein Auszug aus unseren redaktionellen Qualitätsstandards.',
      items: [
        { title: 'Sorgfalt vor Tempo', desc: 'Wir veröffentlichen, wenn die Fakten geprüft sind, nicht wenn ein Thema gerade aktuell ist.' },
        { title: 'Offene Ergebnisse', desc: 'Eine Recherche kann zu einem anderen Ergebnis führen als erwartet. Auch bei Auftragsarbeiten.' },
        { title: 'Kennzeichnung', desc: 'Auftragsarbeiten tragen einen sichtbaren Hinweis auf den Auftraggeber.' },
      ],
    },
    media: [],
    cross: {
      title: 'Wenn eine Recherche Bilder braucht',
      intro: 'Manche Themen lassen sich besser zeigen als beschreiben.',
      items: [
        { to: 'media', href: '/media/reportagen-dokumentationen', title: 'Als Reportage erzählen', desc: 'Wenn ein Thema vor Ort beobachtet und mit Menschen erzählt werden soll.' },
        { to: 'studios', href: '/studios', title: 'Produktion mit Studios', desc: 'Für Videobeiträge und Videointerviews übernimmt Studios Kamera, Ton und Schnitt. Die inhaltliche Verantwortung bleibt bei Media.' },
      ],
    },
    faq: [
      { q: 'Wie läuft eine Recherche ab?', a: 'Sie beginnt mit einer klaren Frage. Danach werden Dokumente und Daten ausgewertet, Gesprächspartner befragt und tragende Aussagen an ihrer Quelle geprüft. Erst wenn die Fakten stehen, wird geschrieben. Vor der Veröffentlichung folgen ein zweiter Faktencheck und, wo nötig, Stellungnahmen der Betroffenen.' },
      { q: 'Kann ich ein Thema vorschlagen?', a: 'Ja, per E-Mail. Beschreiben Sie kurz, worum es geht, warum es für eine breitere Öffentlichkeit relevant ist und welche Unterlagen oder Ansprechpersonen es gibt. Ob und wie wir ein Thema aufgreifen, entscheiden wir nach inhaltlicher Relevanz.' },
      { q: 'Wie gehen Sie mit vertraulichen Hinweisen um?', a: 'Wenn wir Vertraulichkeit zusagen, halten wir sie ein und nennen die Quelle nicht. Bitte schicken Sie heikle Unterlagen nicht ungefragt per E-Mail. Wir melden uns und besprechen mit Ihnen einen geeigneten Weg.' },
      { q: 'Erhalte ich die Fragen eines Interviews vorab?', a: 'Sie erhalten die Themen, nicht die Fragen im Wortlaut. Bei schriftlichen Interviews autorisieren Sie Ihre Zitate und können Fakten und Formulierungen korrigieren. Kritische Fragen und Ihre Antworten bleiben Teil des Interviews.' },
      { q: 'Ich möchte als Person sichtbarer werden. Ist ein Interview der richtige Weg?', a: 'Ein Interview in einem eigenen Format von Media entsteht, wenn ein Thema relevant ist, und lässt sich nicht bestellen. Wenn Sie Ihre Personenmarke gezielt aufbauen möchten, ist Personal Branding der passende Weg. Dort entstehen Interviews und Porträts im Auftrag, als solche erkennbar.' },
      { q: 'Kann man einen Beitrag über das eigene Unternehmen in Auftrag geben?', a: 'Einen Beitrag in einem eigenen Format von Media nicht. Möglich ist ein Fachbeitrag oder Bericht als Auftragsarbeit, der als solcher gekennzeichnet wird. Für Inhalte im eigenen Namen ist Corporate Publishing der passende Weg.' },
      { q: 'Wie trennen Sie Fakten und Meinungen?', a: 'Berichte enthalten Fakten und zugeordnete Einschätzungen. Meinungen erscheinen in gekennzeichneten Kommentaren oder Abschnitten und werden mit Namen gezeichnet. So ist für Leserinnen und Leser erkennbar, welche Art von Aussage sie lesen.' },
      { q: 'Wer darf einen Auftragsbeitrag verwenden?', a: 'Die Nutzungsrechte vereinbaren wir mit dem Auftrag. Die Kennzeichnung als Auftragsarbeit gilt auch bei einer weiteren Verwendung.' },
      { q: 'Setzen Sie KI für Recherchen ein?', a: 'Als Hilfsmittel, etwa zum Durchsuchen grosser Dokumente oder zum Transkribieren von Gesprächen. Jede Aussage, die veröffentlicht wird, prüft ein Mensch an der Quelle. Texte werden nicht von KI geschrieben und ungeprüft übernommen.' },
    ],
    cta: {
      title: 'Ein Thema, das recherchiert werden sollte?',
      text: 'Schreiben Sie uns, worum es geht und warum es für eine breitere Öffentlichkeit wichtig ist. Hinweise und Vorschläge werden nicht in unser Vertriebssystem übernommen.',
      label: 'Thema vorschlagen',
    },
    contact: {
      mode: 'editorial',
      subject: 'Themenvorschlag: ',
      commissionLabel: 'Auftragsarbeit anfragen',
      commissionText: 'Für recherchierte Beiträge im Auftrag eines Mediums oder einer Organisation. Auftragsarbeiten werden gekennzeichnet.',
    },
    seo: {
      title: 'Recherche, Interviews & Fachbeiträge | performanceboost Media',
      description:
        'Professionelle Recherche, recherchebasierte Interviews, Faktenprüfung und verständliche Fachbeiträge zu Wirtschaft, Technologie und Branchen. Im Auftrag und in eigenen Formaten.',
      serviceType: 'Recherche und Redaktion',
      keywords: ['Professionelle Recherche', 'Redaktionelle Dienstleistungen Schweiz', 'Fachartikel', 'Experteninterviews', 'Redaktionelle Auftragsarbeiten', 'Wissensvermittlung'],
    },
    assetNeeds: ['Erster veröffentlichter Beitrag (für einen Abschnitt «Veröffentlicht»)', 'Autorenporträt mit Kurzbiografie für die Autorenzeile'],
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: 'reportagen-dokumentationen',
    path: '/media/reportagen-dokumentationen',
    name: 'Reportagen & Dokumentationen',
    teaser: 'Reportagen in Text, Foto und Video und dokumentarische Kurzfilme über reale Menschen, Ereignisse und Entwicklungen.',
    frame: 'logbook',
    order: ['intro', 'distinction', 'offerings', 'approach', 'process', 'applications', 'deliverables', 'principles', 'cross', 'faq'],
    hero: {
      title: 'Reportagen und Dokumentationen über das, was tatsächlich geschieht.',
      intro:
        'Wir beobachten vor Ort und recherchieren, bevor wir erzählen. Über Menschen, Unternehmen, Branchen und Ereignisse, in Text, Foto und Video. Was wir zeigen, hat stattgefunden, und was wir einordnen, ist belegt.',
      ctaLabel: 'Dokumentarisches Projekt besprechen',
    },
    intro: {
      title: 'Dabei sein, statt nur darüber zu berichten',
      paragraphs: [
        'Eine Reportage entsteht vor Ort. Sie zeigt, wie eine Werkstatt arbeitet, wie eine Gemeinde eine Entscheidung trifft oder wie ein Unternehmen eine Krise bewältigt. Leserinnen und Zuschauer erleben mit, was eine Statistik oder eine Medienmitteilung nicht zeigen kann.',
        'Dokumentarische Arbeit hat eine Bedingung. Sie folgt dem, was geschieht, nicht dem, was jemand gern sehen möchte. Szenen werden nicht nachgestellt, ohne dass es erkennbar ist, und Aussagen werden nicht so geschnitten, dass sie etwas anderes bedeuten.',
      ],
      audienceTitle: 'Wofür Reportagen und Dokumentationen entstehen',
      audience: [
        'Eigene Beiträge von performanceboost Media',
        'Medien, die eine Reportage oder einen Videobeitrag in Auftrag geben',
        'Organisationen und Unternehmen, die eine Entwicklung dokumentieren lassen, als gekennzeichnete Auftragsarbeit',
      ],
    },
    distinction: {
      title: 'Dokumentarisch oder werblich',
      intro: 'Beide Formen arbeiten mit echten Menschen und Orten. Sie verfolgen aber unterschiedliche Ziele.',
      columns: [
        { title: 'Dokumentarische Arbeit', desc: 'Zeigt, was ist.', points: ['Ausgangspunkt ist eine offene Frage', 'Beobachtet reale Situationen und Entwicklungen', 'Lässt unterschiedliche Perspektiven zu, auch kritische', 'Das Ergebnis steht vor dem Dreh nicht fest'] },
        { title: 'Werbliche Produktion', desc: 'Zeigt, was jemand vermitteln möchte.', points: ['Ausgangspunkt ist eine Botschaft', 'Szenen werden geplant und inszeniert', 'Der Auftraggeber bestimmt die Aussage', 'Gehört zu performanceboost Studios'] },
      ],
      note: 'Unternehmensreportagen im bezahlten Auftrag sind möglich. Sie werden als Auftragsarbeit gekennzeichnet, und wir verändern die dokumentierten Tatsachen nicht zugunsten einer gewünschten Botschaft.',
    },
    offerings: {
      title: 'Tätigkeitsfelder',
      groups: [
        {
          label: 'Reportage',
          items: [
            { title: 'Reportagen', desc: 'Geschichten, die vor Ort recherchiert und aus der Nähe erzählt werden, in Text und Bild.' },
            { title: 'Persönlichkeitsreportagen', desc: 'Ein Mensch, über Tage oder Wochen begleitet, in seiner Arbeit und seinem Umfeld.' },
            { title: 'Branchen- und Unternehmensreportagen', desc: 'Wie eine Branche oder ein Betrieb arbeitet, mit Blick hinter die Abläufe und auf die Menschen.' },
            { title: 'Fotoreportagen', desc: 'Eine Bildstrecke, die eine Geschichte in Fotos erzählt, mit Bildunterschriften, die einordnen.' },
          ],
        },
        {
          label: 'Bewegtbild',
          items: [
            { title: 'Videoreportagen', desc: 'Kurze Filme zu einem Thema, gedreht mit kleinem Team und nah an den Beteiligten.' },
            { title: 'Dokumentarische Kurzfilme', desc: 'Filme von einigen Minuten bis zu einer Viertelstunde, die einer Frage nachgehen.' },
            { title: 'Wirtschaftsdokumentationen', desc: 'Dokumentationen über wirtschaftliche Entwicklungen, Unternehmen oder Branchen, mit Recherche, Daten und Gesprächen.' },
            { title: 'Thematische Langformate', desc: 'Längere Produktionen, wenn ein Thema mehr Raum braucht, auch über mehrere Drehphasen.' },
          ],
        },
        {
          label: 'Dokumentieren',
          items: [
            { title: 'Ereignisdokumentationen', desc: 'Ein Ereignis, ein Bauprojekt oder eine Veränderung, festgehalten über den ganzen Verlauf.' },
            { title: 'Recherchebasierte audiovisuelle Produktionen', desc: 'Filme, die auf einer schriftlichen Recherche aufbauen und deren Ergebnisse zeigen.' },
          ],
        },
      ],
    },
    approach: {
      title: 'Wie dokumentarische Arbeit entsteht',
      intro: 'Dokumentarische Arbeit braucht Zeit, Vertrauen und Zurückhaltung. Diese Grundsätze leiten unsere Arbeit.',
      items: [
        { title: 'Eine dokumentarische Frage', desc: 'Am Anfang steht eine Frage, die der Film oder Text beantworten will. Sie hilft beim Drehen zu entscheiden, was wichtig ist.' },
        { title: 'Protagonisten finden', desc: 'Wir suchen Menschen, die etwas zu erzählen haben und bereit sind, sich begleiten zu lassen. Sie wissen, worauf sie sich einlassen.' },
        { title: 'Beobachten statt inszenieren', desc: 'Wir drehen, was passiert, und greifen so wenig wie möglich ein. Nachgestellte Szenen sind die Ausnahme und werden erkennbar gemacht.' },
        { title: 'Mehrere Perspektiven', desc: 'Wo es unterschiedliche Sichtweisen gibt, kommen sie vor. Auch dann, wenn sie unbequem sind.' },
        { title: 'Echte Bild- und Tonsprache', desc: 'Originalton, natürliches Licht und Bilder, die nicht schöner sind als die Wirklichkeit. Musik setzen wir sparsam ein.' },
        { title: 'Faktencheck im Schnitt', desc: 'Im Schnitt entsteht die Dramaturgie. Wir prüfen, dass Reihenfolge und Kürzung den Sinn nicht verändern und Einblendungen stimmen.' },
      ],
    },
    process: {
      title: 'Ablauf einer dokumentarischen Produktion',
      intro: 'Dokumentarische Projekte lassen sich planen, aber nicht vollständig vorhersehen. Der Ablauf gibt Struktur und lässt Raum für das Unerwartete.',
      steps: [
        { label: 'Thema', title: 'Thema und Frage', desc: 'Warum ist das Thema relevant, und welche Frage soll beantwortet werden?' },
        { label: 'Recherche', title: 'Recherche und Protagonisten', desc: 'Hintergrund klären, mögliche Protagonistinnen und Protagonisten treffen, Orte besuchen.' },
        { label: 'Vereinbarung', title: 'Einverständnis und Rahmen', desc: 'Drehgenehmigungen und Einverständnisse einholen, Regeln für heikle Situationen vereinbaren.' },
        { label: 'Dreh', title: 'Beobachten und dokumentieren', desc: 'Dreh vor Ort, bei Videoformaten mit Studios. Bei Langzeitprojekten in mehreren Phasen.' },
        { label: 'Schnitt', title: 'Dramaturgie finden', desc: 'Sichtung des Materials und Aufbau der Geschichte, ohne Aussagen aus dem Zusammenhang zu nehmen.' },
        { label: 'Prüfung', title: 'Fakten und Stellungnahmen', desc: 'Einblendungen, Zahlen und Namen werden geprüft. Bei Vorwürfen erhalten Betroffene Gelegenheit zur Stellungnahme.' },
        { label: 'Veröffentlichung', title: 'Publizieren und verbreiten', desc: 'Veröffentlichung mit Angaben zu Entstehung und allfälligem Auftrag, auf eigenen Kanälen oder bei einem Publikationspartner.' },
      ],
    },
    applications: {
      title: 'Mögliche Themen',
      items: [
        { title: 'Ein Jahr in einem Betrieb', desc: 'Ein Handwerks- oder Industriebetrieb über eine Saison begleitet, mit seinen Aufträgen, Engpässen und Entscheidungen.' },
        { title: 'Eine Branche im Wandel', desc: 'Wie eine Branche auf neue Technologie, Regulierung oder veränderte Nachfrage reagiert.' },
        { title: 'Eine Region und ihre Wirtschaft', desc: 'Was Unternehmen in einer Talschaft zusammenhält und was sie gefährdet.' },
        { title: 'Ein Ereignis dokumentieren', desc: 'Ein Bauprojekt, eine Übergabe oder eine Gründung von Anfang bis Ende.' },
      ],
      note: 'Beispiele für mögliche Themen. Es handelt sich nicht um produzierte oder veröffentlichte Reportagen.',
    },
    deliverables: {
      title: 'Mögliche Publikationsformate',
      intro: 'Je nach Thema und Publikationsort entsteht eine oder mehrere dieser Formen.',
      items: [
        { title: 'Textreportage', desc: 'Eine Reportage in Text mit Fotos.' },
        { title: 'Fotoreportage', desc: 'Eine Bildstrecke mit einordnenden Bildunterschriften.', format: '3:2 · 4:5' },
        { title: 'Videoreportage', desc: 'Ein Film von wenigen Minuten.', format: '16:9' },
        { title: 'Dokumentarischer Kurzfilm', desc: 'Ein längerer Film, der einer Frage nachgeht.', format: '16:9' },
        { title: 'Kurzfassungen', desc: 'Verdichtete Fassungen für Social Media, ohne die Aussage zu verkürzen.', format: '9:16 · 1:1' },
      ],
      note: 'Umfang, Formate und Publikationsort vereinbaren wir je Projekt. Eine Ausstrahlung oder Veröffentlichung bei Dritten können wir nicht zusichern.',
    },
    principles: {
      title: 'Was für dokumentarische Arbeit gilt',
      intro: 'Ein Auszug aus unseren redaktionellen Qualitätsstandards.',
      items: [
        { title: 'Nichts verfälschen', desc: 'Keine Szenen ohne Kennzeichnung nachstellen, keine Aussagen sinnentstellend schneiden.' },
        { title: 'Privatsphäre achten', desc: 'Wer gefilmt wird, weiss es. Unbeteiligte und Kinder werden besonders geschützt.' },
        { title: 'Auftrag offenlegen', desc: 'Bezahlte Reportagen nennen den Auftraggeber.' },
      ],
    },
    media: [],
    cross: {
      title: 'Redaktionelle Verantwortung, filmisches Handwerk',
      intro: 'Für Video- und Filmformate arbeitet Media mit Studios zusammen.',
      items: [
        { to: 'studios', href: '/studios', title: 'Produktion mit Studios', desc: 'Studios bringt Kamera, Ton, Licht und Postproduktion ein. Themenwahl, Fragestellung und Schnittentscheide verantwortet Media.' },
        { to: 'studios', href: '/studios/corporate-brand-films', title: 'Filme im Auftrag eines Unternehmens', desc: 'Unternehmensfilme, Porträts und Jubiläumsfilme mit werblichem Ziel produziert Studios.' },
      ],
    },
    faq: [
      { q: 'Worin unterscheidet sich eine Reportage von einem Imagefilm?', a: 'Eine Reportage geht einer offenen Frage nach und zeigt, was tatsächlich geschieht, auch Unbequemes. Ein Imagefilm vermittelt eine Botschaft, die der Auftraggeber bestimmt. Imagefilme produziert Studios.' },
      { q: 'Kann ein Unternehmen eine Reportage in Auftrag geben?', a: 'Ja, als Unternehmensreportage. Sie wird als Auftragsarbeit gekennzeichnet. Wir dokumentieren, was wir vorfinden, und verändern die Tatsachen nicht, um eine gewünschte Botschaft zu stützen.' },
      { q: 'Wie finden Sie Protagonistinnen und Protagonisten?', a: 'Über die Recherche, über Hinweise und über Gespräche vor Ort. Wichtig ist, dass die Personen wissen, worauf sie sich einlassen, und freiwillig mitmachen.' },
      { q: 'Werden Szenen nachgestellt?', a: 'Grundsätzlich nicht. Wenn eine Rekonstruktion für das Verständnis nötig ist, machen wir sie als solche erkennbar.' },
      { q: 'Wie lange dauert eine dokumentarische Produktion?', a: 'Das hängt vom Thema ab. Eine Videoreportage kann in kurzer Zeit entstehen, eine Langzeitbeobachtung erstreckt sich über Monate. Einen Zeitrahmen legen wir je Projekt fest.' },
      { q: 'Wo werden die Reportagen veröffentlicht?', a: 'Auf eigenen Kanälen von performanceboost Media oder bei Publikationspartnern, je nach Projekt. Eigene Formate sind im Aufbau. Eine Veröffentlichung bei Dritten können wir nicht im Voraus zusichern.' },
      { q: 'Wer entscheidet über den Schnitt?', a: 'Bei eigenen Produktionen Media. Protagonisten können Fakten richtigstellen, bestimmen aber nicht die Dramaturgie. Bei Auftragsreportagen vereinbaren wir die Abnahme vorab, ohne die dokumentierten Tatsachen zu verändern.' },
    ],
    cta: {
      title: 'Ein Thema, das dokumentiert werden sollte?',
      text: 'Schildern Sie uns kurz das Thema, die beteiligten Menschen und den zeitlichen Rahmen. Vorschläge für eigene Reportagen nehmen wir per E-Mail entgegen.',
      label: 'Thema vorschlagen',
    },
    contact: {
      mode: 'editorial',
      subject: 'Reportage: ',
      commissionLabel: 'Dokumentation im Auftrag anfragen',
      commissionText: 'Für Unternehmensreportagen und Dokumentationen im Auftrag. Diese werden als Auftragsarbeit gekennzeichnet.',
    },
    seo: {
      title: 'Reportage, Videoreportage & Dokumentation | performanceboost Media',
      description:
        'Recherchebasierte Reportagen, Videoreportagen, Fotoreportagen und dokumentarische Kurzfilme in der Schweiz. Über reale Menschen, Unternehmen und wirtschaftliche Entwicklungen.',
      serviceType: 'Reportage und Dokumentation',
      keywords: ['Reportage Schweiz', 'Videoreportage', 'Dokumentarische Filmproduktion', 'Wirtschaftsdokumentation', 'Fotoreportage', 'Unternehmensreportage'],
    },
    assetNeeds: ['Fotos einer realen Reportage mit Einverständnis der Abgebildeten', 'Erste veröffentlichte Reportage oder Dokumentation'],
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: 'publishing',
    path: '/media/publishing',
    name: 'Publishing & Medienformate',
    teaser: 'Redaktionelle Formate, Dossiers, Interviewpublikationen und Corporate Publishing, mit klarer Trennung zwischen eigenen Formaten und Auftrag.',
    frame: 'masthead',
    order: ['intro', 'distinction', 'offerings', 'applications', 'approach', 'process', 'deliverables', 'outlook', 'principles', 'cross', 'faq'],
    hero: {
      title: 'Redaktionelle Formate, die Wissen zugänglich machen.',
      intro:
        'Wir entwickeln und veröffentlichen redaktionelle Inhalte in Text, Bild und Video. Eigene Publikationen von performanceboost Media sind im Aufbau. Für Unternehmen und Organisationen konzipieren und produzieren wir Corporate Publishing, das als solches erkennbar ist.',
      ctaLabel: 'Publikationsprojekt besprechen',
    },
    intro: {
      title: 'Veröffentlichen heisst auswählen',
      paragraphs: [
        'Eine Publikation entsteht durch Entscheidungen. Welche Themen gehören dazu, welche Form passt, und in welcher Tiefe wird berichtet? Gute redaktionelle Formate haben einen erkennbaren Zweck und ein Publikum, das sie gezielt aufsucht, weil es dort etwas erfährt.',
        'Bei performanceboost Media gibt es zwei Arten von Publikationen. Eigene redaktionelle Formate, über deren Inhalte Media allein entscheidet, und Corporate Publishing, also Inhalte, die ein Unternehmen oder eine Organisation im eigenen Namen veröffentlicht. Beides kann sorgfältig gemacht sein, aber es darf nicht verwechselt werden.',
      ],
      audienceTitle: 'Für wen wir Publikationen entwickeln',
      audience: [
        'Eigene redaktionelle Formate von performanceboost Media (im Aufbau)',
        'Unternehmen, die Kundenmagazine, Fachbeiträge oder Wissensformate veröffentlichen',
        'Verbände und Organisationen mit Publikationen für Mitglieder und Öffentlichkeit',
      ],
    },
    distinction: {
      title: 'Eigene Publikation oder Corporate Publishing',
      intro: 'Beide Formen haben ihre Berechtigung. Entscheidend ist, dass Leserinnen und Leser erkennen, wer spricht.',
      columns: [
        { title: 'Eigene Publikation', desc: 'Redaktionell eigenständig, im Namen von performanceboost Media.', points: ['Themen nach inhaltlicher Relevanz', 'Kein Einfluss von Kundinnen und Kunden', 'Interessenkonflikte werden offengelegt'] },
        { title: 'Corporate Publishing', desc: 'Im Namen und Auftrag eines Unternehmens oder einer Organisation.', points: ['Themen und Freigabe beim Auftraggeber', 'Sorgfältig recherchiert und korrekt', 'Als Unternehmenskommunikation erkennbar'] },
      ],
    },
    offerings: {
      title: 'Tätigkeitsfelder',
      groups: [
        {
          label: 'Beiträge',
          items: [
            { title: 'Redaktionelle Artikel und Fachbeiträge', desc: 'Beiträge zu Themen aus Wirtschaft, Technologie und Gesellschaft, recherchiert und verständlich geschrieben.' },
            { title: 'Hintergrundberichte und Longform', desc: 'Lange Beiträge, die einem Thema Raum geben, mit Gliederung, Zwischentiteln und Quellen.' },
            { title: 'Interviewpublikationen', desc: 'Interviews als eigenständige Beiträge, mit Einordnung und autorisierten Zitaten.' },
          ],
        },
        {
          label: 'Formate',
          items: [
            { title: 'Thematische Dossiers', desc: 'Mehrere Beiträge, Interviews und Grafiken zu einem Thema, zusammengeführt auf einer Seite.' },
            { title: 'Redaktionelle Serien', desc: 'Beiträge mit gleichbleibendem Aufbau zu einem Themenfeld, die über einen Zeitraum erscheinen.' },
            { title: 'Fotostrecken und Videobeiträge', desc: 'Bildstrecken und kurze Filme als eigenständige Beiträge oder als Teil eines Artikels, produziert mit Studios.' },
            { title: 'Redaktionelle Wissensformate', desc: 'Erklärbeiträge, Glossare und Übersichten, die ein Fachgebiet für Laien zugänglich machen.' },
          ],
        },
        {
          label: 'Konzeption und Auftrag',
          items: [
            { title: 'Publikationskonzepte', desc: 'Zweck, Publikum, Themenfelder, Formate, Rhythmus und Abläufe einer Publikation, schriftlich festgehalten.' },
            { title: 'Corporate Publishing', desc: 'Kundenmagazine, Fachbeiträge, Berichte und Wissensformate im Namen eines Unternehmens, als solche gekennzeichnet.' },
            { title: 'Digitale Publikationen', desc: 'Formate für Websites und digitale Kanäle, mit Struktur, Lesbarkeit und Auffindbarkeit im Blick.' },
          ],
        },
      ],
    },
    applications: {
      title: 'Thematische Schwerpunkte',
      intro: 'Diese Themen stehen für Media im Vordergrund. Sie sind ein Ausgangspunkt, keine abschliessende Liste.',
      items: [
        { title: 'Wirtschaft und Unternehmertum', desc: 'Unternehmen, Gründungen, Nachfolgen und Entscheidungen, mit Fokus auf Schweizer KMU.' },
        { title: 'Digitalisierung, Technologie und KI', desc: 'Was neue Technologien in Unternehmen und Gesellschaft tatsächlich verändern.' },
        { title: 'Innovation', desc: 'Neue Produkte, Verfahren und Geschäftsmodelle und die Frage, was davon trägt.' },
        { title: 'Menschen und Persönlichkeiten', desc: 'Porträts von Menschen, die in Wirtschaft und Gesellschaft etwas bewegen.' },
        { title: 'Regionale Wirtschaft', desc: 'Entwicklungen in Graubünden, der Ostschweiz und anderen Regionen der Schweiz.' },
        { title: 'Gesellschaft', desc: 'Themen, in denen Wirtschaft und Gesellschaft aufeinandertreffen, etwa Arbeit, Bildung und Mobilität.' },
      ],
    },
    approach: {
      title: 'Wie wir Publikationen entwickeln',
      intro: 'Ein redaktionelles Format braucht mehr als gute einzelne Beiträge.',
      items: [
        { title: 'Zweck und Publikum klären', desc: 'Für wen ist die Publikation, und was sollen diese Menschen danach wissen oder tun können?' },
        { title: 'Themenfelder festlegen', desc: 'Wenige klar umrissene Themenfelder statt eines breiten Allerlei. Das macht eine Publikation erkennbar.' },
        { title: 'Formate definieren', desc: 'Welche Formen wiederkehren, etwa Interview, Hintergrund und Erklärbeitrag, und wie sie aufgebaut sind.' },
        { title: 'Abläufe und Verantwortung', desc: 'Wer Themen vorschlägt, wer recherchiert, wer prüft und wer freigibt, schriftlich festgehalten.' },
        { title: 'Auffindbarkeit', desc: 'Struktur, Zwischentitel, Quellen und Metadaten so gestaltet, dass Inhalte in Suchmaschinen und KI-Assistenten korrekt wiedergegeben werden können.' },
        { title: 'Kennzeichnung', desc: 'Bei Corporate Publishing ist der Absender auf jeder Seite erkennbar. Bei eigenen Publikationen werden Interessenkonflikte offengelegt.' },
      ],
    },
    process: {
      title: 'Von der Idee zur Publikation',
      intro: 'Der Ablauf für ein neues Publikationsformat oder ein Corporate-Publishing-Projekt.',
      steps: [
        { label: 'Klärung', title: 'Zweck, Publikum, Absender', desc: 'Wir klären, wer veröffentlicht, für wen und mit welchem Ziel. Daraus ergibt sich, ob es eine eigene Publikation oder Corporate Publishing ist.' },
        { label: 'Konzept', title: 'Publikationskonzept', desc: 'Themenfelder, Formate, Rhythmus, Kanäle und Abläufe, als schriftliches Konzept zur Freigabe.' },
        { label: 'Themenplanung', title: 'Erste Themen', desc: 'Eine Themenliste für die ersten Ausgaben oder Beiträge, mit Recherchebedarf und Gesprächspartnern.' },
        { label: 'Produktion', title: 'Recherche, Text, Bild, Video', desc: 'Beiträge entstehen nach den Regeln aus dem Konzept. Bildmaterial produziert bei Bedarf Studios.' },
        { label: 'Prüfung', title: 'Faktencheck und Freigabe', desc: 'Fakten werden geprüft, Zitate autorisiert. Bei Corporate Publishing gibt der Auftraggeber frei.' },
        { label: 'Publikation', title: 'Veröffentlichen', desc: 'Veröffentlichung auf den vereinbarten Kanälen, mit korrekter Kennzeichnung und Metadaten.' },
        { label: 'Auswertung', title: 'Lernen und anpassen', desc: 'Was gelesen wird und was nicht, fliesst in die weitere Themenplanung ein.' },
      ],
    },
    deliverables: {
      title: 'Was entstehen kann',
      intro: 'Je nach Projekt umfasst die Arbeit einzelne oder mehrere dieser Ergebnisse.',
      items: [
        { title: 'Publikationskonzept', desc: 'Schriftliches Konzept mit Zweck, Publikum, Themenfeldern, Formaten und Abläufen.' },
        { title: 'Redaktionelle Beiträge', desc: 'Artikel, Interviews, Hintergrundberichte und Erklärbeiträge.' },
        { title: 'Dossiers', desc: 'Zusammengeführte Beiträge zu einem Thema.' },
        { title: 'Fotostrecken und Videobeiträge', desc: 'Bild- und Filmmaterial zu Beiträgen, mit Studios produziert.' },
        { title: 'Kundenmagazin oder Wissensformat', desc: 'Corporate-Publishing-Formate im Namen eines Unternehmens, digital oder gedruckt.' },
      ],
      note: 'Umfang, Rhythmus und Kanäle vereinbaren wir je Projekt. Bei Corporate Publishing liegen die Nutzungsrechte in der Regel beim Auftraggeber, die Details halten wir im Auftrag fest.',
    },
    outlook: {
      title: 'Eigene Publikationen',
      intro: 'performanceboost Media hat noch keine eigenen Beiträge veröffentlicht. Sobald das erste Format erscheint, finden Sie es hier, mit Datum, Autorschaft und Quellen.',
      items: [],
    },
    principles: {
      title: 'Was für Publikationen gilt',
      intro: 'Ein Auszug aus unseren redaktionellen Qualitätsstandards.',
      items: [
        { title: 'Absender erkennbar', desc: 'Leserinnen und Leser sehen, wer einen Inhalt verantwortet.' },
        { title: 'Werbung getrennt', desc: 'Bezahlte Inhalte erscheinen nicht im redaktionellen Teil.' },
        { title: 'Korrekturen sichtbar', desc: 'Fehler werden mit Hinweis auf die Änderung berichtigt.' },
      ],
    },
    media: [],
    cross: {
      title: 'Bilder und Verbreitung',
      intro: 'Publikationen brauchen Bilder und, im Fall von Corporate Publishing, oft auch Verbreitung.',
      items: [
        { to: 'studios', href: '/studios/fotografie-social-content', title: 'Fotografie mit Studios', desc: 'Porträts, Fotostrecken und Bildmaterial für Beiträge.' },
        { to: 'marketing', href: '/marketing', title: 'Verbreitung von Corporate Publishing', desc: 'Wenn ein Unternehmen seine eigenen Inhalte gezielt verbreiten möchte, plant Marketing Kanäle und Budget. Für eigene redaktionelle Formate von Media gilt das nicht.' },
      ],
    },
    faq: [
      { q: 'Was ist Corporate Publishing?', a: 'Inhalte, die ein Unternehmen oder eine Organisation im eigenen Namen veröffentlicht, etwa ein Kundenmagazin, Fachbeiträge oder ein Wissensformat. Sie können redaktionell sorgfältig gemacht sein, bleiben aber Unternehmenskommunikation und werden so gekennzeichnet.' },
      { q: 'Gibt es bereits eigene Publikationen von performanceboost Media?', a: 'Noch nicht. Media ist ein Geschäftsbereich im Aufbau. Sobald die ersten Beiträge erscheinen, werden sie hier mit Datum, Autorschaft und Quellen veröffentlicht.' },
      { q: 'Können wir in einer eigenen Publikation von Media erscheinen?', a: 'Nur, wenn ein Thema inhaltlich relevant ist. Ein Erscheinen lässt sich nicht kaufen. Für Inhalte im eigenen Namen ist Corporate Publishing der richtige Weg.' },
      { q: 'Wie entsteht ein Publikationskonzept?', a: 'In einem gemeinsamen Klärungsschritt zu Zweck, Publikum und Absender. Danach legen wir Themenfelder, Formate, Rhythmus und Abläufe fest und halten sie schriftlich fest. Das Konzept ist die Grundlage für alle weiteren Beiträge.' },
      { q: 'Übernehmen Sie auch einzelne Beiträge?', a: 'Ja. Einzelne Fachbeiträge, Interviews oder Dossiers sind möglich, ohne dass gleich eine ganze Publikation entsteht.' },
      { q: 'Wer gibt Inhalte frei?', a: 'Bei Corporate Publishing der Auftraggeber, nach unserem Faktencheck. Bei eigenen Publikationen von Media entscheidet Media, Gesprächspartner autorisieren ihre Zitate.' },
      { q: 'Wie gehen Sie mit Interessenkonflikten um?', a: 'Wenn Media über ein Unternehmen berichtet, für das performanceboost arbeitet oder gearbeitet hat, legen wir das im Beitrag offen oder verzichten auf den Beitrag.' },
    ],
    cta: {
      title: 'Planen Sie eine Publikation?',
      text: 'Schildern Sie uns kurz, wer veröffentlichen möchte, für wen und in welcher Form. Wir melden uns mit Fragen und einem Vorschlag für den nächsten Schritt.',
      label: 'Publikationsprojekt besprechen',
    },
    contact: {
      mode: 'editorial',
      subject: 'Publikation: ',
      commissionLabel: 'Corporate Publishing anfragen',
      commissionText: 'Für Kundenmagazine, Fachbeiträge und Wissensformate im Namen Ihres Unternehmens.',
    },
    seo: {
      title: 'Publishing, Medienformate & Corporate Publishing | performanceboost Media',
      description:
        'Redaktionelle Inhalte, Fachbeiträge, Dossiers und Corporate Publishing in der Schweiz. Publikationskonzepte mit klarer Trennung zwischen eigenen Formaten und Unternehmenskommunikation.',
      serviceType: 'Corporate Publishing',
      keywords: ['Corporate Publishing Schweiz', 'Redaktionelle Medienformate', 'Digitale Publikationen', 'Redaktionelle Konzeption', 'Content-Strategie', 'Fachbeiträge'],
    },
    assetNeeds: ['Erste eigene Publikation (Beitrag mit Datum, Autor, Quellen)', 'Gestaltungsvorlage für Artikel- und Interviewseiten, sobald Inhalte vorliegen'],
  },
];

export const MEDIA_SERVICE_SLUGS = MEDIA_SERVICES.map((s) => s.slug);
export const isMediaServiceSlug = (slug: string) => MEDIA_SERVICE_SLUGS.includes(slug);
export const getMediaService = (slug: string) => {
  const s = MEDIA_SERVICES.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unbekannte Media-Leistung: ${slug}`);
  return s;
};

/**
 * Redaktionelle Qualitätsstandards (Seite /media/qualitaetsstandards, Kurzfassung auf /media).
 * Anspruch an die eigene Arbeit, nicht extern zertifiziert. Ersetzt die früheren «redaktionellen Grundsätze» (12/2026).
 */
export const QUALITY_STANDARDS: { title: string; lead: string; points: string[] }[] = [
  {
    title: 'Fundierte Recherche',
    lead: 'Inhalte basieren auf relevanten Informationen, nachvollziehbaren Quellen und einer sorgfältigen Auseinandersetzung mit dem Thema.',
    points: ['Primärquellen vor Berichten über Berichte', 'Wichtige Aussagen an einer zweiten Quelle bestätigt', 'Rechercheschritte intern festgehalten'],
  },
  {
    title: 'Faktenorientierung',
    lead: 'Tatsachenbehauptungen werden im Rahmen der jeweiligen Produktion geprüft. Fakten, Einschätzungen und Meinungen bleiben unterscheidbar.',
    points: ['Zahlen, Namen, Daten und Zitate an der Quelle geprüft', 'Einschätzungen einer Person zugeordnet', 'Meinungen als solche erkennbar'],
  },
  {
    title: 'Inhaltliche Tiefe',
    lead: 'Komplexe Themen werden verständlich aufbereitet, ohne wichtige Zusammenhänge wegzulassen.',
    points: ['Fachbegriffe erklärt', 'Zahlen mit Bezugsgrössen und Zeiträumen', 'Mehrere Perspektiven, wo es sie gibt'],
  },
  {
    title: 'Transparenz',
    lead: 'Herkunft von Informationen, Kontext von Aussagen und kommerzielle Interessen werden offengelegt, wo sie für das Verständnis wichtig sind.',
    points: [
      'Auftragsarbeiten, Corporate Publishing und Interviews im Auftrag tragen einen Hinweis auf den Auftraggeber',
      'Ghostwriting erscheint im Namen der Person, die es freigegeben hat, nie als Beitrag von Media',
      'Eigene Formate sind nicht käuflich. Kundinnen und Kunden, auch aus dem Personal Branding, haben keinen Einfluss darauf',
      'Geschäftsbeziehungen zu Personen oder Unternehmen in einem eigenen Beitrag werden offengelegt, sonst verzichten wir auf den Beitrag',
    ],
  },
  {
    title: 'Authentizität',
    lead: 'Menschen, Erfahrungen und Standpunkte werden glaubwürdig dargestellt.',
    points: ['Keine künstlichen Persönlichkeiten', 'Keine erfundenen Erfahrungen, Qualifikationen oder Geschichten', 'Aussagen werden gekürzt, aber nicht sinnentstellend', 'Bei Interviews werden Themen vorab abgesprochen und Zitate autorisiert, kritische Passagen bleiben stehen'],
  },
  {
    title: 'Produktionsqualität',
    lead: 'Redaktionelle Substanz verbinden wir mit professioneller Filmproduktion, Fotografie, Gestaltung und technischer Umsetzung.',
    points: ['Bild und Film mit performanceboost Studios', 'Dokumentarische Szenen werden nicht ohne Kennzeichnung nachgestellt', 'Formate für die Orte, an denen sie gelesen und gesehen werden'],
  },
  {
    title: 'Redaktionelle Verantwortung',
    lead: 'Persönlichkeitsrechte, Datenschutz und Urheberrechte gelten für alle Inhalte. Fehler korrigieren wir nachvollziehbar.',
    points: [
      'Namen und Bilder nur mit Einverständnis oder berechtigtem Interesse, Kinder und schutzbedürftige Personen besonders geschützt',
      'Wer mit Vorwürfen konfrontiert wird, erhält Gelegenheit zur Stellungnahme',
      'Zugesagte Vertraulichkeit wird eingehalten',
      'Fremde Texte, Bilder und Filme nur mit Erlaubnis oder im Rahmen des Zitatrechts',
      'KI als Hilfsmittel, etwa für Transkription und Recherche. Veröffentlichte Aussagen prüft ein Mensch, KI-Bilder erscheinen nicht als dokumentarische Aufnahmen',
      'Fehler werden sichtbar und mit Hinweis berichtigt',
    ],
  },
];

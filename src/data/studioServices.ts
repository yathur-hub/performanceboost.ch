/**
 * Leistungsseiten von performanceboost Studios (/studios/<slug>), siehe docs/dachmarke/02-studios.md.
 *
 * Vier Seiten mit gemeinsamer Gestaltung, aber eigener Gliederung (`order`), eigenem Formatbild im Hero (`frame`),
 * eigenem Ablauf und eigenen Ergebnissen. Texte: Sie-Form, Schweizer Rechtschreibung, keine Preise, keine verbindlichen
 * Fristen oder Vertragsbedingungen, keine erfundenen Produktionen. Kundenstimmen nur, wenn ihr Wortlaut die Leistung belegt.
 *
 * `media` ist für echtes, freigegebenes Bild- und Filmmaterial vorbereitet (bis dahin leer, der Abschnitt erscheint nicht).
 */

import type { ServicePage } from './servicePages';

export type StudioService = ServicePage;
export type { StudioSectionKey, StudioMediaItem } from './servicePages';

export const STUDIO_SERVICES: StudioService[] = [
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'corporate-brand-films',
    path: '/studios/corporate-brand-films',
    name: 'Corporate & Brand Films',
    teaser: 'Unternehmensfilme, Markenfilme, Porträts und dokumentarische Formate, die zeigen, wer Sie sind und wie Sie arbeiten.',
    frame: 'cinema',
    order: ['intro', 'distinction', 'offerings', 'approach', 'applications', 'process', 'deliverables', 'media', 'cross', 'faq'],
    hero: {
      title: 'Unternehmensfilme und Markenfilme, die zeigen, wer Sie sind.',
      intro:
        'Wir konzipieren und produzieren Filme über Unternehmen, Marken und die Menschen, die sie prägen. Vom kurzen Porträt bis zur dokumentarischen Produktion über mehrere Drehtage, mit sorgfältiger Dramaturgie, durchdachter Bildsprache und sauberem Ton.',
      ctaLabel: 'Filmprojekt besprechen',
    },
    intro: {
      title: 'Was ein Unternehmensfilm leisten soll',
      paragraphs: [
        'Ein Unternehmensfilm hat eine Aufgabe, die ein Text oder eine Präsentation nur schwer erfüllt. Er zeigt Menschen bei der Arbeit, macht hörbar, wie sie über ihr Fach sprechen, und lässt Orte, Abläufe und Haltung sichtbar werden. Zuschauerinnen und Zuschauer bilden sich so in wenigen Minuten ein Bild davon, mit wem sie es zu tun haben.',
        'Damit das gelingt, beginnt jede Produktion bei einer Frage: Was soll jemand nach dem Film über Ihr Unternehmen wissen und empfinden? Daraus entstehen Idee, Aufbau und Bildsprache. Ein erklärungsbedürftiges Geschäftsmodell braucht einen anderen Film als ein Familienbetrieb in dritter Generation oder ein Start-up, das Vertrauen aufbauen will.',
      ],
      audienceTitle: 'Für wen wir solche Filme produzieren',
      audience: [
        'KMU und Familienunternehmen, die zeigen möchten, wie sie arbeiten',
        'Dienstleister mit erklärungsbedürftigem Angebot',
        'Gründerinnen und Gründer, die ihre Geschichte erzählen möchten',
        'Organisationen, Verbände und Institutionen vor einem Anlass oder Jubiläum',
        'Geschäftsleitungen, die intern oder extern Haltung und Richtung vermitteln möchten',
      ],
    },
    distinction: {
      title: 'Imagefilm, Markenfilm oder Porträt',
      intro: 'Die Begriffe werden oft gleich verwendet. Für die Konzeption macht es einen Unterschied, welche Art von Film Sie brauchen.',
      columns: [
        {
          title: 'Imagefilm',
          desc: 'Gibt einen Überblick über das Unternehmen.',
          points: ['Zeigt Leistungen, Standorte und Abläufe', 'Eignet sich für Website, Messe und Präsentation', 'Ist vor allem informativ aufgebaut'],
        },
        {
          title: 'Markenfilm',
          desc: 'Vermittelt, wofür eine Marke steht.',
          points: ['Arbeitet mit einer Idee, einer Haltung oder einer Geschichte', 'Lässt Details weg, um eine Aussage klar zu machen', 'Wirkt über Bild, Musik und Rhythmus stärker als über Information'],
        },
        {
          title: 'Unternehmensporträt',
          desc: 'Stellt Menschen in den Mittelpunkt.',
          points: ['Lebt von Interviews und Beobachtung', 'Zeigt Gründer, Führung oder Mitarbeitende in ihrer Arbeit', 'Hat oft einen dokumentarischen Charakter'],
        },
      ],
      note: 'Viele Produktionen verbinden Elemente aus mehreren Formen. Wir klären in der Konzeption, wo der Schwerpunkt liegt.',
    },
    offerings: {
      title: 'Was wir produzieren',
      groups: [
        {
          label: 'Unternehmen und Marke',
          items: [
            { title: 'Unternehmensfilme und Imagefilme', desc: 'Ein Überblick über Ihr Unternehmen, seine Leistungen und die Menschen dahinter. Meist zwei bis vier Minuten lang, mit Kurzfassungen für andere Einsatzorte.' },
            { title: 'Markenfilme', desc: 'Filme, die eine Haltung oder Idee in den Mittelpunkt stellen. Sie arbeiten mit einer klaren Dramaturgie, gestalteten Bildern und einer Tonspur, die den Rhythmus trägt.' },
            { title: 'Unternehmensporträts', desc: 'Ein Film über ein Unternehmen aus der Sicht der Menschen, die es tragen. Gedreht im Arbeitsalltag, mit wenigen inszenierten Szenen.' },
            { title: 'Jubiläumsfilme', desc: 'Filme zu einem Firmenjubiläum oder einer Übergabe, oft mit Archivmaterial, Gesprächen mit langjährigen Mitarbeitenden und Bildern aus dem heutigen Betrieb.' },
          ],
        },
        {
          label: 'Menschen und Stimmen',
          items: [
            { title: 'Founder Stories', desc: 'Gründerinnen und Gründer erzählen, warum es das Unternehmen gibt und wohin es gehen soll. Ein Format, das auf Interview und Beobachtung aufbaut.' },
            { title: 'Executive Portraits', desc: 'Kurze Porträts von Geschäftsleitungen und Fachpersonen für Website, Medienarbeit und interne Kommunikation.' },
            { title: 'Customer Success Stories und Testimonial-Filme', desc: 'Kundinnen und Kunden schildern in eigenen Worten, wie die Zusammenarbeit verlaufen ist. Wir führen das Interview, die Aussagen bleiben ihre.' },
            { title: 'Interviewbasierte Produktionen', desc: 'Filme, die vollständig auf Gesprächen aufbauen. Wir bereiten die Interviews vor, führen sie und bauen aus den Antworten eine Dramaturgie.' },
          ],
        },
        {
          label: 'Dokumentarisch',
          items: [
            { title: 'Unternehmensdokumentationen', desc: 'Ein Bauprojekt, eine Produktionslinie, eine Saison oder ein Wandel im Unternehmen, über längere Zeit begleitet und als Film erzählt.' },
            { title: 'Dokumentarisches Storytelling', desc: 'Beobachtende Aufnahmen statt gestellter Szenen. Wir drehen, was tatsächlich passiert, und finden die Geschichte im Schnitt.' },
          ],
        },
      ],
    },
    approach: {
      title: 'Worauf es in der Produktion ankommt',
      intro: 'Ob ein Unternehmensfilm glaubwürdig wirkt, entscheidet sich an vielen kleinen Stellen. Diese Punkte bearbeiten wir in jeder Produktion bewusst.',
      items: [
        { title: 'Konzeption und Dramaturgie', desc: 'Ein Film braucht einen Anfang, eine Entwicklung und ein Ende, auch wenn er nur zwei Minuten dauert. Wir legen fest, welche Aussage trägt, in welcher Reihenfolge Informationen kommen und was weggelassen wird.' },
        { title: 'Bildsprache', desc: 'Kamerabewegung, Bildausschnitte, Farbigkeit und Tempo bestimmen, wie ein Film wirkt. Wir entwickeln die Bildsprache aus Ihrer Marke und dem Charakter des Unternehmens, nicht aus einer Vorlage.' },
        { title: 'Licht', desc: 'Interviews leuchten wir so aus, dass Personen natürlich aussehen und der Raum erkennbar bleibt. Bei Aufnahmen im Betrieb arbeiten wir möglichst mit vorhandenem Licht und ergänzen gezielt.' },
        { title: 'Ton', desc: 'Schlechter Ton fällt schneller auf als ein unscharfes Bild. Interviews nehmen wir mit separaten Mikrofonen auf, Atmosphäre und Arbeitsgeräusche werden eigens aufgezeichnet.' },
        { title: 'Interviewführung', desc: 'Die meisten Menschen stehen nicht gern vor einer Kamera. Wir bereiten Gespräche mit ihnen vor, stellen offene Fragen und nehmen uns Zeit, bis Antworten frei und in eigenen Worten kommen.' },
        { title: 'Postproduktion', desc: 'Im Schnitt entsteht der Film ein zweites Mal. Dazu gehören Farbkorrektur, Tonmischung, Musik, Untertitel und Grafiken, abgestimmt in festen Feedbackrunden.' },
      ],
    },
    applications: {
      title: 'Wo die Filme eingesetzt werden',
      items: [
        { title: 'Website und Über-uns-Seite', desc: 'Ein Film im oberen Bereich der Seite oder bei der Vorstellung des Unternehmens, dazu Kurzfassungen für Unterseiten.' },
        { title: 'Präsentationen und Verkaufsgespräche', desc: 'Eine kompakte Fassung als Einstieg in Pitches, Offertpräsentationen oder Gespräche mit Investoren.' },
        { title: 'Veranstaltungen und Anlässe', desc: 'Filme für Jubiläen, Generalversammlungen, Messen und Kundenanlässe, in einer Fassung für grosse Leinwände.' },
        { title: 'Digitale Kanäle', desc: 'Kurzfassungen und Ausschnitte für LinkedIn, YouTube und Instagram, im passenden Format und mit Untertiteln.' },
        { title: 'Interne Kommunikation', desc: 'Filme für neue Mitarbeitende, für Veränderungen im Unternehmen oder für Botschaften der Geschäftsleitung.' },
      ],
    },
    process: {
      title: 'So entsteht ein Unternehmensfilm',
      intro: 'Die meiste Arbeit liegt vor und nach den Drehtagen. Je klarer das Konzept, desto ruhiger der Dreh.',
      steps: [
        { label: 'Briefing', title: 'Ziel und Publikum klären', desc: 'Wir sprechen über Ihr Unternehmen, den Anlass für den Film, das Publikum und die Orte, an denen er gezeigt wird.' },
        { label: 'Konzeption', title: 'Idee und Treatment', desc: 'Sie erhalten ein Treatment mit Idee, Aufbau, Bildsprache, Protagonistinnen und Protagonisten sowie einem Kostenrahmen.' },
        { label: 'Pre-Production', title: 'Interviews und Drehplan vorbereiten', desc: 'Vorgespräche mit den Personen vor der Kamera, Besichtigung der Drehorte, Drehplan und Einverständnisse.' },
        { label: 'Production', title: 'Drehtage', desc: 'Interviews, Aufnahmen im Arbeitsalltag und gestaltete Szenen. Wir planen so, dass Ihr Betrieb möglichst normal weiterlaufen kann.' },
        { label: 'Post-Production', title: 'Schnitt, Farbe und Ton', desc: 'Ein erster Rohschnitt zeigt Aufbau und Aussagen. Danach folgen Feinschnitt, Farbkorrektur, Tonmischung, Musik und Untertitel.' },
        { label: 'Auslieferung', title: 'Fassungen für alle Einsatzorte', desc: 'Der Masterfilm und die vereinbarten Kurzfassungen, Formate und Untertitel. Auf Wunsch bereiten wir Ausschnitte für weitere Kanäle auf.' },
      ],
    },
    deliverables: {
      title: 'Was Sie erhalten können',
      intro: 'Welche Ergebnisse dazugehören, legen wir im Konzept fest. Typisch sind:',
      items: [
        { title: 'Masterfilm', desc: 'Die Hauptfassung in hoher Auflösung für Website, Präsentationen und Anlässe.', format: '16:9' },
        { title: 'Kurzfassungen', desc: 'Eine verdichtete Version und einzelne Ausschnitte, zum Beispiel für Unterseiten oder Social Media.', format: '16:9 · 1:1 · 9:16' },
        { title: 'Untertitel', desc: 'Untertitel in Deutsch und auf Wunsch in weiteren Sprachen, als eingebrannte Fassung oder separate Datei.' },
        { title: 'Interview-Auszüge', desc: 'Einzelne Aussagen als eigenständige kurze Clips.' },
        { title: 'Standbilder', desc: 'Ausgewählte Einzelbilder aus dem Film, etwa für Website oder Medienmitteilung.' },
        { title: 'Fassung für Grossleinwand', desc: 'Eine Ausspielung, die auf Veranstaltungen mit grossen Leinwänden und Saalton funktioniert.' },
      ],
      note: 'Rohmaterial, zusätzliche Sprachfassungen und weitere Nutzungsrechte vereinbaren wir projektbezogen.',
    },
    media: [],
    cross: {
      title: 'Wenn der Film mehr Reichweite braucht',
      intro: 'Ein Unternehmensfilm steht für sich. Wenn Sie möchten, unterstützen andere Bereiche bei der Verbreitung oder der Einbindung.',
      items: [
        { to: 'marketing', href: '/marketing', title: 'Verbreitung mit Marketing', desc: 'Wenn der Film über Ihre eigenen Kanäle hinaus gesehen werden soll, plant Marketing die Verbreitung über Social Media und Werbung.' },
        { to: 'studios', href: '/studios/fotografie-social-content', title: 'Fotos vom selben Dreh', desc: 'Porträts und Bilder aus dem Betrieb, am selben Tag aufgenommen, für Website und Medienarbeit.' },
        { to: 'media', href: '/media/personal-branding', title: 'Founder Stories als Teil einer Personenmarke', desc: 'Wenn Gründer oder Geschäftsleitung als Person sichtbar werden sollen, verbindet Personal Branding Film, Foto und Redaktion.' },
      ],
    },
    faq: [
      { q: 'Wie lange dauert die Produktion eines Unternehmensfilms?', a: 'Das hängt vor allem von der Konzeption, der Anzahl Drehtage und den Feedbackrunden ab. Einen realistischen Zeitplan legen wir mit dem Konzept fest. Wenn der Film zu einem bestimmten Anlass fertig sein muss, planen wir von diesem Datum aus rückwärts.' },
      { q: 'Wovon hängen die Kosten ab?', a: 'Von der Anzahl Drehtage und Drehorte, dem Aufwand für Licht und Ton, der Zahl der Interviews, dem Umfang der Postproduktion, Musiklizenzen und der Anzahl Fassungen. Nach dem Briefing erhalten Sie eine Offerte für den vereinbarten Umfang.' },
      { q: 'Was müssen wir vorbereiten?', a: 'Vor allem Zeit für ein Briefing und die Vorgespräche. Dazu klären Sie intern, wer vor der Kamera steht, welche Räume genutzt werden können und wer Inhalte freigibt. Wir schicken Ihnen vor dem Dreh eine Checkliste.' },
      { q: 'Unsere Mitarbeitenden sind keine Kameraprofis. Ist das ein Problem?', a: 'Nein, das ist der Normalfall. Wir führen Vorgespräche, arbeiten ohne auswendig gelernte Texte und stellen Fragen, auf die Menschen frei antworten können. Die Aussagen entstehen im Gespräch, nicht am Teleprompter.' },
      { q: 'Wo wird gedreht?', a: 'In der Regel bei Ihnen vor Ort, also dort, wo gearbeitet wird. Unser Sitz ist in Graubünden. Drehorte in anderen Regionen der Schweiz planen wir im Konzept mit ein.' },
      { q: 'Wie viele Korrekturschleifen sind vorgesehen?', a: 'Die Anzahl Feedbackrunden für Rohschnitt und Feinschnitt halten wir in der Offerte fest. Grössere inhaltliche Änderungen nach dem Feinschnitt besprechen wir separat.' },
      { q: 'Wer darf den Film wie lange nutzen?', a: 'Die Nutzungsrechte für die vereinbarten Kanäle und die vereinbarte Dauer stehen in der Offerte. Bei Musik und fremdem Bildmaterial hängen die Rechte auch von den jeweiligen Lizenzen ab, das klären wir vor dem Dreh.' },
      { q: 'Kann aus demselben Dreh auch Social-Media-Material entstehen?', a: 'Ja. Wenn wir es im Konzept vorsehen, drehen wir so, dass auch Hochformat-Ausschnitte und Kurzfassungen möglich sind.' },
    ],
    cta: {
      title: 'Welche Geschichte soll Ihr Film erzählen?',
      text: 'Erzählen Sie uns kurz von Ihrem Unternehmen, dem Anlass und dem gewünschten Zeitpunkt. Wir melden uns mit ersten Gedanken zum Konzept.',
      label: 'Filmprojekt besprechen',
    },
    seo: {
      title: 'Unternehmensfilm, Imagefilm & Markenfilm | performanceboost Studios',
      description:
        'Unternehmensfilme, Imagefilme und Markenfilme aus Graubünden für die Schweiz: Konzeption, Interviews, Dreh und Postproduktion, vom Porträt bis zur Dokumentation.',
      serviceType: 'Unternehmensfilm',
      keywords: ['Unternehmensfilm', 'Imagefilm', 'Markenfilm', 'Corporate Film', 'Filmproduktion Schweiz', 'Filmproduktion Graubünden'],
    },
    assetNeeds: [
      'Showreel-Ausschnitt oder Standbild aus einem freigegebenen Unternehmensfilm (16:9, mind. 1920 px breit)',
      'Bild einer Interviewsituation (Set mit Licht und Kamera), Freigabe der abgebildeten Person',
      'Making-of-Foto von einem Dreh im Betrieb',
      'Mindestens ein freigegebener Unternehmens- oder Markenfilm als Referenz (Video-Datei oder YouTube/Vimeo-Link)',
    ],
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: 'commercials-produktvideos',
    path: '/studios/commercials-produktvideos',
    name: 'Commercials & Produktvideos',
    teaser: 'Werbefilme, Produktvideos und Kampagnenformate, vom aufwendig gestalteten Spot bis zur Serie kurzer Ad Creatives.',
    frame: 'formats',
    order: ['intro', 'distinction', 'offerings', 'approach', 'process', 'deliverables', 'applications', 'reference', 'media', 'cross', 'faq'],
    hero: {
      title: 'Werbefilme und Produktvideos, die zeigen, was ein Produkt kann.',
      intro:
        'Wir produzieren Commercials, Produktvideos und Kampagnenformate für Marken, Hersteller, Dienstleister und Onlineshops. Mit einer Inszenierung, die das Produkt gut aussehen lässt, und einer Erzählweise, die verständlich macht, wofür es da ist.',
      ctaLabel: 'Werbefilm anfragen',
    },
    intro: {
      title: 'Ein Produkt in Szene setzen und erklären',
      paragraphs: [
        'Ein guter Produktfilm muss zwei Dinge gleichzeitig leisten. Er soll das Produkt attraktiv zeigen, mit Licht, Material und Bewegung. Und er soll verständlich machen, was das Produkt tut, für wen es gedacht ist und worin es sich unterscheidet. Wenn nur eines davon gelingt, bleibt der Film schön oder nützlich, aber selten beides.',
        'Wir entwickeln deshalb zuerst die Aussage und dann die Bilder. Welche Eigenschaft ist entscheidend, welcher Anwendungsfall überzeugt, und in welcher Länge lässt sich das erzählen? Daraus ergibt sich, ob ein Studiodreh, eine Aufnahme im Einsatz oder eine Lifestyle-Inszenierung am besten passt.',
      ],
      audienceTitle: 'Für wen wir Werbefilme und Produktvideos produzieren',
      audience: [
        'Hersteller und Marken mit physischen Produkten',
        'Onlineshops, die Produkte im Shop und in Anzeigen zeigen möchten',
        'Dienstleister, die ein Angebot anschaulich erklären möchten',
        'Unternehmen vor einer Lancierung oder Kampagne',
      ],
    },
    distinction: {
      title: 'Zwei Produktionsansätze',
      intro: 'Ein Werbefilm für eine Markenkampagne und eine Serie von Anzeigen-Videos stellen unterschiedliche Anforderungen. Beide haben ihre Berechtigung, oft entstehen sie im selben Projekt.',
      columns: [
        {
          title: 'Marken- und Werbefilme',
          desc: 'Ein gestalteter Film, der eine Marke oder ein Produkt über längere Zeit trägt.',
          points: [
            'Eine Idee, die über die ganze Länge entwickelt wird',
            'Aufwendige Gestaltung von Licht, Set, Kamera und Ton',
            'Schnitt mit Rhythmus, Musik und Atmosphäre',
            'Wird über Monate eingesetzt, auf der Website, an Anlässen und in Kampagnen',
          ],
        },
        {
          title: 'Performance-orientierte Werbemittel',
          desc: 'Kurze Formate für Werbeanzeigen, die getestet und laufend erneuert werden.',
          points: [
            'Die Kernaussage steht in den ersten Sekunden',
            'Mehrere Varianten von Einstieg, Botschaft und Aufruf',
            'Gebaut für Hochformat, ohne Ton verständlich, mit Untertiteln',
            'Wird nach Ergebnissen ausgewertet und ersetzt',
          ],
        },
      ],
      note: 'Wenn wir beides planen, drehen wir so, dass aus einer Produktion der Hauptfilm und eine Reihe von Anzeigenvarianten entstehen.',
    },
    offerings: {
      title: 'Was wir produzieren',
      groups: [
        {
          label: 'Werbefilme',
          items: [
            { title: 'Commercials und Werbefilme', desc: 'Spots für Online-Kampagnen, Social Media und Veranstaltungen, mit einer klaren Idee und gestalteten Bildern.' },
            { title: 'Kampagnenfilme', desc: 'Ein Hauptfilm, der eine Kampagne trägt, dazu abgeleitete Fassungen für die einzelnen Kanäle.' },
            { title: 'Product Launch Films', desc: 'Filme zur Lancierung eines neuen Produkts, die zeigen, was neu ist und warum es sich lohnt.' },
          ],
        },
        {
          label: 'Produktvideos',
          items: [
            { title: 'Produktdemonstrationen', desc: 'Das Produkt im Einsatz, Schritt für Schritt, so dass man versteht, wie es funktioniert.' },
            { title: 'Cinematic Product Films', desc: 'Gestaltete Studioaufnahmen mit kontrolliertem Licht, Makroaufnahmen und präziser Kameraführung, die Material und Verarbeitung zeigen.' },
            { title: 'Lifestyle-Produktvideos', desc: 'Das Produkt in der Umgebung, in der es genutzt wird, mit Menschen, die zur Zielgruppe passen.' },
            { title: 'E-Commerce-Videos', desc: 'Kurze Videos für Produktseiten und Marktplätze, mit einheitlichem Look über mehrere Produkte hinweg.' },
          ],
        },
        {
          label: 'Kurzformate für Werbung',
          items: [
            { title: 'Performance Ad Creatives', desc: 'Kurze Anzeigen-Videos in mehreren Varianten, damit sich prüfen lässt, welcher Einstieg und welche Botschaft funktionieren.' },
            { title: 'Social Media Ads', desc: 'Werbeformate für Instagram, Facebook, TikTok, LinkedIn und YouTube in den jeweiligen Längen und Seitenverhältnissen.' },
            { title: 'Produktbezogene Kurzformate', desc: 'Sequenzen von wenigen Sekunden, die eine einzelne Eigenschaft oder einen Anwendungsfall zeigen.' },
          ],
        },
      ],
    },
    approach: {
      title: 'Wie wir Produkte inszenieren',
      intro: 'Produktfilme leben von Präzision. Diese Fragen klären wir vor jedem Dreh.',
      items: [
        { title: 'Welche Eigenschaft zählt', desc: 'Wir wählen die eine oder zwei Eigenschaften aus, die den Unterschied machen, und bauen den Film darum herum. Alles andere bleibt für Produktseite und Beratung.' },
        { title: 'Material und Licht', desc: 'Glänzende, transparente oder sehr dunkle Oberflächen brauchen eigenes Licht. Wir planen Aufbau und Hintergründe passend zum Material.' },
        { title: 'Anwendung zeigen', desc: 'Ein Produkt wird verständlich, wenn man es in Gebrauch sieht. Wir zeigen Hände, Bewegungen und Ergebnisse, nicht nur das Objekt.' },
        { title: 'Länge und Format', desc: 'Ein Film für die Website darf sich Zeit nehmen. Eine Anzeige im Feed muss in den ersten Sekunden verständlich sein. Wir planen Länge und Seitenverhältnis von Anfang an.' },
        { title: 'Varianten', desc: 'Für Werbekanäle drehen wir zusätzliche Einstiege, Nahaufnahmen und Aussagen, aus denen im Schnitt mehrere Fassungen entstehen.' },
        { title: 'Korrekte Aussagen', desc: 'Technische Angaben, Preise und Versprechen im Film stimmen wir mit Ihnen ab. Was gezeigt wird, muss das Produkt auch halten.' },
      ],
    },
    process: {
      title: 'Ablauf einer Werbefilmproduktion',
      intro: 'Bei Werbefilmen ist die Vorbereitung entscheidend. Was im Konzept nicht steht, fehlt später im Schnitt.',
      steps: [
        { label: 'Briefing', title: 'Produkt, Ziel und Kanäle', desc: 'Wir klären, was das Produkt ausmacht, wen der Film erreichen soll und auf welchen Kanälen er läuft.' },
        { label: 'Kreativkonzept', title: 'Idee und Storyboard', desc: 'Sie erhalten eine Idee, ein Storyboard oder eine Shotlist und eine Übersicht der geplanten Fassungen und Formate.' },
        { label: 'Pre-Production', title: 'Set, Requisiten und Besetzung', desc: 'Drehort oder Studio, Hintergründe, Requisiten, Darstellerinnen und Darsteller, Muster des Produkts und Drehplan.' },
        { label: 'Production', title: 'Dreh', desc: 'Gestaltete Aufnahmen, Detailaufnahmen und, falls geplant, zusätzliche Varianten für Anzeigen.' },
        { label: 'Post-Production', title: 'Schnitt und Gestaltung', desc: 'Schnitt, Farbe, Ton, Musik, Texteinblendungen und Grafiken. Bei Anzeigen bauen wir die Varianten aus demselben Material.' },
        { label: 'Auslieferung', title: 'Alle Formate und Varianten', desc: 'Exporte in den vereinbarten Längen und Seitenverhältnissen, mit und ohne Untertitel. Auf Wunsch neue Varianten, wenn Kampagnenergebnisse vorliegen.' },
      ],
    },
    deliverables: {
      title: 'Was Sie erhalten können',
      intro: 'Formate und Längen richten sich nach den Kanälen, auf denen der Film läuft. Möglich sind:',
      items: [
        { title: 'Hauptfilm', desc: 'Der Werbe- oder Produktfilm in voller Länge.', format: '16:9' },
        { title: 'Kurzfassungen', desc: 'Verdichtete Versionen in den Längen, die Plattformen und Anzeigenformate vorgeben.' },
        { title: 'Cutdowns für Social Media', desc: 'Fassungen im Hochformat und Quadrat, verständlich ohne Ton.', format: '9:16 · 4:5 · 1:1' },
        { title: 'Creative-Varianten', desc: 'Mehrere Anzeigenversionen mit unterschiedlichem Einstieg, Text oder Aufruf.' },
        { title: 'Produktvideos für den Shop', desc: 'Einheitlich gestaltete kurze Videos für Produktseiten.' },
        { title: 'Untertitel und Texteinblendungen', desc: 'Für Feeds ohne Ton und für weitere Sprachen.' },
      ],
      note: 'Welche Fassungen dazugehören, halten wir in der Offerte fest. Zusätzliche Varianten lassen sich später aus dem vorhandenen Material erstellen.',
    },
    applications: {
      title: 'Wo die Filme laufen',
      items: [
        { title: 'Websites und Landingpages', desc: 'Ein Film, der das Angebot dort erklärt, wo Interessenten entscheiden.' },
        { title: 'Onlineshops und Marktplätze', desc: 'Produktvideos auf Produktseiten, die Fragen beantworten, bevor sie gestellt werden.' },
        { title: 'Werbekanäle', desc: 'Anzeigen auf Instagram, Facebook, TikTok, LinkedIn und YouTube.' },
        { title: 'Messe und Verkauf', desc: 'Loops für Messestände und Filme für Verkaufsgespräche.' },
      ],
    },
    testimonial: {
      id: 'janis-bloechliger',
      context: 'Ad-Visuals und Kampagnen für Marigin, Zentrum für Tiermedizin.',
    },
    media: [],
    cross: {
      title: 'Wenn die Kampagne mitgeplant werden soll',
      intro: 'Sie können Werbefilme bei uns produzieren lassen und selbst schalten. Wenn Sie möchten, übernimmt Marketing den Teil nach der Produktion.',
      items: [
        { to: 'marketing', href: '/marketing', title: 'Kampagne, Tests und Messung', desc: 'Marketing plant Kampagnenstrategie, Verbreitung und Budget, testet die Varianten und misst, welche Anfragen oder Verkäufe daraus entstehen.' },
        { to: 'marketing', href: '/leistungen/paid-social-ecommerce', title: 'Paid Social für Onlineshops', desc: 'Für Shops, die Produktvideos laufend in Meta- und TikTok-Kampagnen einsetzen möchten.' },
      ],
    },
    faq: [
      { q: 'Was ist der Unterschied zwischen einem Werbefilm und einem Ad Creative?', a: 'Ein Werbefilm ist eine gestaltete Produktion mit einer Idee, die über längere Zeit eingesetzt wird. Ad Creatives sind kurze Anzeigenvarianten, die schnell verständlich sein müssen und laufend getestet und ersetzt werden. Beides lässt sich aus einer Produktion herstellen.' },
      { q: 'Wovon hängen die Kosten ab?', a: 'Von Studio oder Drehort, Set und Requisiten, Darstellerinnen und Darstellern, der Anzahl Drehtage, dem Aufwand in der Postproduktion, Musiklizenzen und der Zahl der Fassungen. Nach dem Briefing erhalten Sie eine Offerte.' },
      { q: 'Wie viele Varianten brauchen wir für Anzeigen?', a: 'Das hängt von Budget und Kanälen ab. Um zu sehen, was funktioniert, braucht es mindestens einige unterschiedliche Einstiege oder Botschaften. Wir planen die Varianten im Konzept und drehen das Material dafür am selben Tag.' },
      { q: 'Was müssen wir für den Dreh bereitstellen?', a: 'Musterprodukte in ausreichender Zahl und einwandfreiem Zustand, technische Angaben, Markenrichtlinien und eine Person, die Fragen zum Produkt beantworten kann. Wir schicken Ihnen vorab eine Liste.' },
      { q: 'Drehen Sie im Studio oder vor Ort?', a: 'Beides ist möglich. Gestaltete Produktaufnahmen entstehen meist in einem Studio oder einem eingerichteten Raum, Anwendungs- und Lifestyle-Aufnahmen dort, wo das Produkt genutzt wird. Welche Umgebung passt, legen wir im Konzept fest.' },
      { q: 'Welche Formate erhalten wir?', a: 'Die Formate, die in der Offerte vereinbart sind, typischerweise 16:9 für Website und YouTube sowie 9:16, 4:5 und 1:1 für Social Media und Anzeigen, jeweils mit und ohne Untertitel.' },
      { q: 'Wie viele Korrekturschleifen gibt es?', a: 'Die Anzahl Feedbackrunden steht in der Offerte. Aussagen zum Produkt prüfen Sie vor der Freigabe, damit alle Angaben korrekt sind.' },
      { q: 'Müssen wir die Kampagne auch bei Ihnen buchen?', a: 'Nein. Viele Kunden lassen nur den Film produzieren und schalten selbst oder mit ihrer Agentur. Wir liefern die Formate so aus, dass sie sich direkt in den Werbekonten einsetzen lassen.' },
    ],
    cta: {
      title: 'Welches Produkt soll ins Bild?',
      text: 'Schildern Sie kurz das Produkt, die geplanten Kanäle und den Zeitpunkt der Lancierung. Wir melden uns mit einem Vorschlag für den Produktionsansatz.',
      label: 'Werbefilm anfragen',
    },
    seo: {
      title: 'Werbefilm & Produktvideo produzieren lassen | performanceboost Studios',
      description:
        'Werbefilmproduktion in der Schweiz: Commercials, Produktvideos, E-Commerce-Videos und Social-Media-Werbevideos in allen Formaten, vom Spot bis zu Ad-Varianten.',
      serviceType: 'Werbefilmproduktion',
      keywords: ['Werbefilmproduktion', 'Produktvideo erstellen lassen', 'Werbefilm Schweiz', 'Commercial Film Production', 'E-Commerce-Videoproduktion', 'Social Media Werbevideos'],
    },
    assetNeeds: [
      'Standbild oder Ausschnitt aus einem freigegebenen Produktfilm (16:9)',
      'Beispiel für dieselbe Produktion in 9:16, 4:5 und 1:1 (zeigt Formatvarianten)',
      'Set-Foto eines Produktdrehs (Licht, Hintergrund, Kamera)',
      'Freigabe Marigin für die Nennung als Referenz mit Bildmaterial (Ad-Visuals)',
    ],
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: 'employer-branding-recruiting',
    path: '/studios/employer-branding-recruiting',
    name: 'Employer Branding & Recruiting',
    teaser: 'Arbeitgeberfilme, Recruiting-Videos und Mitarbeitendenporträts mit echten Menschen und echten Arbeitssituationen.',
    frame: 'portrait',
    order: ['intro', 'approach', 'offerings', 'applications', 'process', 'deliverables', 'media', 'cross', 'faq'],
    hero: {
      title: 'Arbeitgeberfilme, in denen Ihre Mitarbeitenden selbst erzählen.',
      intro:
        'Wir produzieren Employer-Branding-Filme, Recruiting-Videos und Porträts, die zeigen, wie bei Ihnen gearbeitet wird. Mit Mitarbeitenden, die in eigenen Worten sprechen, und Aufnahmen aus dem tatsächlichen Arbeitsalltag.',
      ctaLabel: 'Recruiting-Film besprechen',
    },
    intro: {
      title: 'Was Bewerberinnen und Bewerber wissen möchten',
      paragraphs: [
        'Wer sich bewirbt, möchte vor allem eines wissen: Wie ist es, dort zu arbeiten? Stelleninserate beantworten diese Frage kaum. Ein Film kann es, wenn er Menschen zeigt, die die Arbeit tatsächlich machen, und Räume, in denen sie tatsächlich stattfindet.',
        'Arbeitgeberkommunikation wirkt dann, wenn sie ehrlich ist. Ein Film, der einen Betrieb schöner zeigt, als er ist, führt zu Bewerbungen von Menschen, die nach wenigen Wochen enttäuscht sind. Wir zeigen deshalb auch, was anspruchsvoll ist, und lassen Mitarbeitende sagen, was sie an ihrer Arbeit schätzen und was nicht immer einfach ist.',
      ],
      audienceTitle: 'Für wen wir Arbeitgeberfilme produzieren',
      audience: [
        'Betriebe in Handwerk, Industrie, Gastronomie und Gesundheit mit Fachkräftebedarf',
        'Unternehmen, die Lernende suchen',
        'Dienstleister, deren Berufsbilder von aussen schwer vorstellbar sind',
        'HR-Abteilungen, die Karrierewebsite und Inserate mit Video ergänzen möchten',
      ],
    },
    approach: {
      title: 'Echt statt inszeniert',
      intro: 'Ein Recruiting-Film ist so glaubwürdig wie die Menschen, die darin vorkommen. Diese Grundsätze gelten in jeder Produktion.',
      items: [
        { title: 'Mitarbeitende als Stimmen', desc: 'Es sprechen die Menschen, die die Arbeit machen. Wir wählen sie gemeinsam mit Ihnen aus und achten darauf, dass Freiwilligkeit gilt.' },
        { title: 'Offene Interviews statt Skript', desc: 'Niemand lernt Sätze auswendig. Wir führen Gespräche, aus denen die Aussagen entstehen, und kürzen sie im Schnitt, ohne ihren Sinn zu verändern.' },
        { title: 'Reale Arbeitssituationen', desc: 'Wir drehen während der normalen Arbeit. Gestellte Szenen setzen wir nur ein, wenn ein Ablauf sonst nicht zu zeigen ist.' },
        { title: 'Berufsbilder verständlich machen', desc: 'Was macht eine Polymechanikerin den ganzen Tag, was ein Projektleiter im Innendienst? Wir zeigen Aufgaben, Werkzeuge und Zusammenarbeit konkret.' },
        { title: 'Was Sie als Arbeitgeber unterscheidet', desc: 'Arbeitszeiten, Weiterbildung, Teamgrösse, Lage, Werte. Wir arbeiten heraus, was bei Ihnen tatsächlich anders ist, statt allgemeiner Versprechen.' },
        { title: 'Einverständnis und Rechte', desc: 'Alle Personen vor der Kamera geben ihr Einverständnis schriftlich, und wir klären, wie lange und wo ihre Aufnahmen verwendet werden dürfen, auch wenn sie das Unternehmen später verlassen.' },
      ],
    },
    offerings: {
      title: 'Was wir produzieren',
      groups: [
        {
          label: 'Arbeitgebermarke',
          items: [
            { title: 'Employer Branding Films', desc: 'Ein Film über Ihr Unternehmen als Arbeitgeber, über Kultur, Zusammenarbeit und Entwicklungsmöglichkeiten.' },
            { title: 'Teamvorstellungen', desc: 'Kurze Filme über einzelne Teams oder Abteilungen, damit Bewerbende sehen, mit wem sie arbeiten würden.' },
            { title: 'Arbeitsplatzporträts', desc: 'Werkstatt, Büro, Labor oder Baustelle. Der Ort, an dem gearbeitet wird, gefilmt und erklärt.' },
            { title: 'Mitarbeiterinterviews', desc: 'Gespräche über Werdegang, Alltag und Motivation, als ganzer Film oder als einzelne Clips.' },
          ],
        },
        {
          label: 'Recruiting',
          items: [
            { title: 'Recruiting Videos', desc: 'Filme für eine bestimmte Stelle oder ein Berufsfeld, die ein Inserat ergänzen oder ersetzen.' },
            { title: 'Jobprofil-Videos', desc: 'Kurz und konkret, was die Aufgabe umfasst, welche Voraussetzungen zählen und wie der Alltag aussieht.' },
            { title: 'Ausbildungs- und Lehrstellenfilme', desc: 'Für Schülerinnen, Schüler und Eltern. Lernende zeigen ihren Beruf, ihre Ausbildung und ihren Betrieb.' },
            { title: 'Day-in-the-Life-Formate', desc: 'Ein Arbeitstag von Anfang bis Ende, begleitet und verdichtet, meist im Hochformat für Social Media.' },
          ],
        },
        {
          label: 'Einsatz in Kanälen',
          items: [
            { title: 'Mitarbeitendenporträts', desc: 'Kurze Porträts im einheitlichen Look, die sich auf der Karrierewebsite und in Inseraten einsetzen lassen.' },
            { title: 'Karrierewebsite-Content', desc: 'Filme, Clips und Fotos, die gemeinsam geplant werden, damit die Karriereseite einheitlich wirkt.' },
            { title: 'Recruiting-Kampagnenvideos', desc: 'Kurzformate für Stellenanzeigen auf Social Media und Jobplattformen.' },
            { title: 'Event- und Messecontent', desc: 'Filme und Loops für Berufsmessen, Schnuppertage und Informationsanlässe.' },
          ],
        },
      ],
    },
    applications: {
      title: 'Wo Arbeitgeberfilme eingesetzt werden',
      intro: 'Entlang des Wegs, den eine Bewerberin oder ein Bewerber zurücklegt, haben Filme unterschiedliche Aufgaben.',
      items: [
        { title: 'Aufmerksam werden', desc: 'Kurze Clips und Day-in-the-Life-Formate auf Instagram, TikTok und LinkedIn, organisch oder als Anzeige.' },
        { title: 'Informieren', desc: 'Karrierewebsite mit Employer-Branding-Film, Teamvorstellungen und Jobprofil-Videos.' },
        { title: 'Sich bewerben', desc: 'Ein Video direkt im Stelleninserat, das die Stelle und die Ansprechperson vorstellt.' },
        { title: 'Ankommen', desc: 'Filme für das Onboarding, die neuen Mitarbeitenden Betrieb, Abläufe und Ansprechpersonen zeigen.' },
        { title: 'Lehrstellen besetzen', desc: 'Filme für Berufsmessen, Schulbesuche und Schnuppertage, verständlich für Jugendliche und ihre Eltern.' },
      ],
    },
    process: {
      title: 'Ablauf einer Recruiting-Produktion',
      intro: 'Bei Arbeitgeberfilmen ist die Vorbereitung mit den Mitarbeitenden besonders wichtig. Sie entscheidet, wie frei und glaubwürdig die Aussagen werden.',
      steps: [
        { label: 'Briefing', title: 'Stellen, Zielgruppe und Kanäle', desc: 'Welche Stellen sind schwer zu besetzen, wen möchten Sie erreichen, und wo suchen diese Menschen nach einer Stelle?' },
        { label: 'Konzept', title: 'Botschaft und Protagonisten', desc: 'Wir arbeiten heraus, was Sie als Arbeitgeber unterscheidet, und schlagen Formate, Längen und mögliche Protagonistinnen und Protagonisten vor.' },
        { label: 'Vorgespräche', title: 'Mitarbeitende vorbereiten', desc: 'Kurze Gespräche mit allen, die vor der Kamera stehen. Sie wissen, was auf sie zukommt, und können Fragen stellen.' },
        { label: 'Production', title: 'Drehtage im Betrieb', desc: 'Interviews und Aufnahmen im normalen Arbeitsalltag, abgestimmt auf Schichten und Abläufe.' },
        { label: 'Post-Production', title: 'Schnitt und Freigabe', desc: 'Schnitt, Ton, Musik und Untertitel. Die Mitarbeitenden sehen ihre Aussagen vor der Veröffentlichung.' },
        { label: 'Auslieferung', title: 'Fassungen für Karriereseite und Kanäle', desc: 'Der Hauptfilm, Clips pro Person oder Stelle und Formate für Inserate und Social Media.' },
      ],
    },
    deliverables: {
      title: 'Was Sie erhalten können',
      intro: 'Welche Fassungen sinnvoll sind, hängt von Ihren Kanälen ab. Möglich sind:',
      items: [
        { title: 'Employer-Branding-Film', desc: 'Der Hauptfilm für Karrierewebsite und Anlässe.', format: '16:9' },
        { title: 'Clips pro Person oder Stelle', desc: 'Kurze Einzelporträts und Jobprofile für Inserate.', format: '16:9 · 9:16' },
        { title: 'Social-Media-Formate', desc: 'Hochformat-Clips und Day-in-the-Life-Schnitte mit Untertiteln.', format: '9:16 · 4:5' },
        { title: 'Messe-Loop', desc: 'Eine Fassung ohne Ton für Bildschirme an Messeständen.' },
        { title: 'Porträtfotos', desc: 'Fotos der Mitarbeitenden aus demselben Dreh, für Karriereseite und Inserate.' },
        { title: 'Untertitel', desc: 'Für Feeds ohne Ton und auf Wunsch in weiteren Sprachen.' },
      ],
      note: 'Fassungen und Nutzungsdauer stehen in der Offerte. Für Aufnahmen von Mitarbeitenden vereinbaren wir die Nutzung auch für den Fall, dass jemand das Unternehmen verlässt.',
    },
    media: [],
    cross: {
      title: 'Vom Film zur Bewerbung',
      intro: 'Ein Arbeitgeberfilm lässt sich allein einsetzen. Wenn Sie den ganzen Weg bis zur Bewerbung verbessern möchten, unterstützen die anderen Bereiche.',
      items: [
        { to: 'marketing', href: '/marketing', title: 'Recruiting-Kampagnen', desc: 'Marketing bringt die Filme als Anzeigen zu passenden Personen auf Social Media und misst, wie viele Bewerbungen daraus entstehen.' },
        { to: 'technology', href: '/technology', title: 'Bewerbungsprozess und Systeme', desc: 'Technology verbindet Karriereseite, Bewerbungsformular und Bewerbermanagement, damit keine Bewerbung liegen bleibt.' },
      ],
    },
    faq: [
      { q: 'Unsere Mitarbeitenden möchten nicht vor die Kamera. Was tun?', a: 'Niemand muss. Wir suchen gemeinsam mit Ihnen Personen, die freiwillig mitmachen, und führen vorab ein Gespräch, damit sie wissen, was sie erwartet. Oft hilft es, wenn von Anfang an klar ist, dass es kein Skript gibt.' },
      { q: 'Wie verhindern wir, dass der Film zu geschönt wirkt?', a: 'Indem wir echte Arbeitssituationen zeigen und Mitarbeitende frei sprechen lassen, auch über Anspruchsvolles. Ein ehrliches Bild führt zu Bewerbungen von Menschen, die zum Betrieb passen.' },
      { q: 'Wie lange dauert eine Produktion?', a: 'Das hängt von der Anzahl Personen, Standorten und Fassungen ab und davon, wie schnell Vorgespräche und Freigaben möglich sind. Den Zeitplan legen wir im Konzept fest, bei Messen oder Kampagnenstarts vom Zieldatum aus.' },
      { q: 'Wovon hängen die Kosten ab?', a: 'Von Anzahl Drehtagen und Standorten, Anzahl Interviews, Umfang der Postproduktion und Anzahl Fassungen pro Kanal. Nach dem Briefing erhalten Sie eine Offerte.' },
      { q: 'Was passiert mit den Aufnahmen, wenn jemand das Unternehmen verlässt?', a: 'Das regeln wir vor dem Dreh in der Einverständniserklärung. Wir empfehlen, die Nutzungsdauer festzulegen und Filme mit einzelnen Personen so zu planen, dass sie bei Bedarf ersetzt werden können.' },
      { q: 'Wie stören die Drehtage den Betrieb?', a: 'So wenig wie möglich. Wir drehen mit einem kleinen Team, stimmen uns auf Schichten und Abläufe ab und brauchen pro Person meist nur einen Teil des Tages.' },
      { q: 'Können Sie garantieren, dass wir mehr Bewerbungen erhalten?', a: 'Nein. Ob und wie viele Bewerbungen eingehen, hängt auch von Stelle, Lohn, Lage und Arbeitsmarkt ab. Ein guter Film hilft, dass sich die richtigen Menschen angesprochen fühlen und besser wissen, worauf sie sich bewerben.' },
      { q: 'Lassen sich Fotos und Film kombinieren?', a: 'Ja. Porträtfotos der Mitarbeitenden entstehen oft am selben Tag wie die Interviews, mit demselben Licht und im selben Look.' },
    ],
    cta: {
      title: 'Welche Stellen möchten Sie besetzen?',
      text: 'Schildern Sie uns kurz, welche Berufe Sie suchen und wo Sie Bewerbende erreichen möchten. Wir schlagen Ihnen Formate vor, die zu Ihrem Betrieb passen.',
      label: 'Recruiting-Film besprechen',
    },
    seo: {
      title: 'Recruiting-Video & Employer-Branding-Film | performanceboost Studios',
      description:
        'Recruiting-Videos, Arbeitgeberfilme, Mitarbeiterporträts und Lehrstellenfilme mit echten Mitarbeitenden und Aufnahmen aus dem Arbeitsalltag. Videoproduktion für die Schweiz.',
      serviceType: 'Recruiting-Videoproduktion',
      keywords: ['Recruiting Video', 'Employer Branding Film', 'Arbeitgeberfilm', 'Mitarbeiterporträt', 'Recruiting Videoproduktion Schweiz', 'Karrierevideo'],
    },
    assetNeeds: [
      'Hochformat-Standbild (9:16) aus einem freigegebenen Mitarbeitendenporträt',
      'Foto einer Interviewsituation im Betrieb mit Einverständnis der Person',
      'Freigegebener Recruiting- oder Arbeitgeberfilm als Referenz',
    ],
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: 'fotografie-social-content',
    path: '/studios/fotografie-social-content',
    name: 'Fotografie & Social Content',
    teaser: 'Unternehmens-, Porträt- und Produktfotografie, Reels und Kurzvideos, einmalig oder als regelmässige Produktion.',
    frame: 'contact',
    order: ['intro', 'offerings', 'approach', 'day', 'distinction', 'process', 'deliverables', 'applications', 'reference', 'media', 'cross', 'faq'],
    hero: {
      title: 'Fotos und kurze Videos mit einer Bildsprache, die man wiedererkennt.',
      intro:
        'Wir fotografieren Unternehmen, Menschen, Produkte und Anlässe und produzieren Reels, Kurzvideos und Interview-Clips für Social Media. Als einzelnes Projekt oder als regelmässige Produktion, mit einer Bildsprache, die über alle Kanäle zusammenpasst.',
      ctaLabel: 'Shooting anfragen',
    },
    intro: {
      title: 'Bilder, die zusammenpassen',
      paragraphs: [
        'Viele Unternehmen haben Bilder aus verschiedenen Jahren, von verschiedenen Fotografinnen und aus dem Handy. Einzeln sind sie oft brauchbar, zusammen ergeben sie kein Bild des Unternehmens. Eine einheitliche Bildsprache entsteht, wenn Licht, Farben, Bildausschnitte und Motive bewusst geplant werden.',
        'Für Social Media gilt dasselbe. Kurze Formate sind kein Ersatz für eine richtige Produktion, sondern eine eigene Disziplin. Ein Reel von zwanzig Sekunden braucht einen klaren Einstieg, einen Gedanken und einen Schnitt, der auf dem Handy funktioniert. Wir planen und produzieren kurze Inhalte mit derselben Sorgfalt wie einen Film.',
      ],
      audienceTitle: 'Für wen wir fotografieren und Content produzieren',
      audience: [
        'Unternehmen, die Website, Medienarbeit und Social Media mit eigenen Bildern ausstatten möchten',
        'Inhaberinnen, Geschäftsleitungen und Fachpersonen für Porträts und Personal Branding',
        'Marken und Onlineshops mit Bedarf an Produkt- und Lifestylebildern',
        'Unternehmen, die regelmässig Inhalte für Social Media brauchen',
      ],
    },
    offerings: {
      title: 'Was wir produzieren',
      groups: [
        {
          label: 'Fotografie',
          items: [
            { title: 'Unternehmensfotografie', desc: 'Räume, Abläufe, Arbeit und Menschen im Betrieb. Bilder für Website, Geschäftsbericht und Medienarbeit.' },
            { title: 'Businessporträts und Mitarbeiterfotografie', desc: 'Porträts im einheitlichen Look, auch für grössere Teams an einem Tag, mit mobilem Set oder im Arbeitsumfeld.' },
            { title: 'Personal Branding Photography', desc: 'Bildserien für Inhaberinnen und Fachpersonen, die auf LinkedIn und in Medien sichtbar sind: Porträts, Arbeitssituationen, Auftritte.' },
            { title: 'Produktfotografie', desc: 'Freisteller für Shops, gestaltete Aufnahmen für Kampagnen und Detailaufnahmen von Material und Verarbeitung.' },
            { title: 'Lifestyle- und Brand Photography', desc: 'Produkte und Menschen in Situationen, die zur Marke passen, als Bildwelt für Website und Kampagnen.' },
            { title: 'Eventfotografie', desc: 'Anlässe, Vorträge und Jubiläen, dokumentiert für Medienarbeit, Website und Rückblicke.' },
          ],
        },
        {
          label: 'Social Content',
          items: [
            { title: 'Reels und Short-Form-Videos', desc: 'Kurze Videos im Hochformat für Instagram, TikTok, YouTube Shorts und LinkedIn, mit Einstieg, Schnitt und Untertiteln für das Handy.' },
            { title: 'Interview-Clips', desc: 'Kurze Aussagen von Fachpersonen oder Führung, aufgenommen in einer Session und als Serie veröffentlicht.' },
            { title: 'Behind-the-Scenes-Content', desc: 'Einblicke in Arbeit, Produktion und Projekte, ungestellt und regelmässig.' },
            { title: 'Editorial Content', desc: 'Bildstrecken und kurze Videos zu Fachbeiträgen, Projekten oder Neuigkeiten.' },
          ],
        },
        {
          label: 'Planung und Organisation',
          items: [
            { title: 'Content Days', desc: 'Ein geplanter Produktionstag, an dem Fotos, Reels und Interview-Clips für mehrere Wochen entstehen.' },
            { title: 'Visuelle Content-Bibliotheken', desc: 'Ein geordneter Bestand an Bildern und Clips, mit Schlagworten und Nutzungsangaben, auf den Ihr Team selbst zugreifen kann.' },
            { title: 'Regelmässige Content-Produktion', desc: 'Produktionstage in festen Abständen, damit laufend neues Material entsteht, ohne jedes Mal neu zu planen.' },
          ],
        },
      ],
    },
    approach: {
      title: 'Wie eine wiedererkennbare Bildsprache entsteht',
      intro: 'Eine einheitliche visuelle Präsenz ist das Ergebnis von Entscheidungen, die vor dem ersten Bild getroffen werden.',
      items: [
        { title: 'Bildsprache festlegen', desc: 'Licht, Farbigkeit, Bildausschnitte, Hintergründe und Bearbeitung. Wir halten sie in einem kurzen Bildleitfaden fest, damit spätere Produktionen dazu passen.' },
        { title: 'Motive planen', desc: 'Vor dem Shooting entsteht eine Liste der benötigten Motive, abgeleitet aus Website, Kanälen und geplanten Themen. So fehlen später keine Bilder.' },
        { title: 'Für das Format denken', desc: 'Ein Bild für einen Website-Header braucht Raum für Text, ein Bild für Instagram ein anderes Format. Wir fotografieren mit Blick auf die Einsatzorte.' },
        { title: 'Kurze Formate ernst nehmen', desc: 'Für Reels planen wir Einstieg, Ablauf und Schnitt vorab. Ein guter Kurzclip ist selten ein Zufall.' },
      ],
    },
    day: {
      title: 'Was an einem Content Day entstehen kann',
      intro: 'Ein Beispiel, wie ein Produktionstag aufgebaut sein kann. Der tatsächliche Ablauf richtet sich nach Ihren Motiven, Räumen und Personen.',
      slots: [
        { time: 'Vormittag', title: 'Porträts', desc: 'Businessporträts der Geschäftsleitung und des Teams vor einem mobilen Set.' },
        { time: 'Später Vormittag', title: 'Arbeitssituationen', desc: 'Fotos und kurze Videoszenen aus dem Betrieb, ungestellt.' },
        { time: 'Mittag', title: 'Produkte oder Details', desc: 'Produktbilder, Materialien und Details für Website und Social Media.' },
        { time: 'Nachmittag', title: 'Interview-Clips', desc: 'Drei bis vier kurze Aussagen von Fachpersonen zu häufigen Kundenfragen.' },
        { time: 'Später Nachmittag', title: 'Reels', desc: 'Geplante Kurzvideos nach vorbereitetem Ablauf, im Hochformat gedreht.' },
      ],
      note: 'Beispielablauf zur Veranschaulichung. Umfang und Reihenfolge legen wir in der Planung fest.',
    },
    distinction: {
      title: 'Einmalig oder regelmässig',
      intro: 'Beide Formen der Zusammenarbeit sind möglich. Sie unterscheiden sich vor allem in der Planung.',
      columns: [
        {
          title: 'Einzelnes Projekt',
          desc: 'Für einen klar umrissenen Bedarf.',
          points: ['Neue Website, neue Porträts, ein Produktlaunch oder ein Anlass', 'Planung, ein oder mehrere Shootingtage, Bearbeitung und Auslieferung', 'Abgeschlossen mit der Übergabe der Bilder'],
        },
        {
          title: 'Wiederkehrende Produktion',
          desc: 'Für Unternehmen, die laufend Inhalte brauchen.',
          points: ['Produktionstage in festen Abständen', 'Themen- und Motivplanung über mehrere Monate', 'Wachsende Bibliothek, die Ihr Team selbst nutzt'],
        },
      ],
    },
    process: {
      title: 'Ablauf eines Shootings oder Content Days',
      intro: 'Je besser die Motivliste, desto mehr lässt sich an einem Tag umsetzen.',
      steps: [
        { label: 'Briefing', title: 'Einsatzorte und Bedarf', desc: 'Wo werden die Bilder und Clips eingesetzt, welche Themen stehen an, und was fehlt heute?' },
        { label: 'Bildkonzept', title: 'Bildsprache und Motivliste', desc: 'Wir legen den Look fest und erstellen eine Liste der Motive, Personen und Clips mit Zeitplan.' },
        { label: 'Vorbereitung', title: 'Orte, Personen, Requisiten', desc: 'Räume, Kleidung, Produkte und Abläufe am Produktionstag. Personen vor der Kamera wissen, wann sie gebraucht werden.' },
        { label: 'Produktion', title: 'Shooting oder Content Day', desc: 'Fotos, Clips und Interviews nach Plan, mit Spielraum für Situationen, die sich vor Ort ergeben.' },
        { label: 'Bearbeitung', title: 'Auswahl, Retusche, Schnitt', desc: 'Sie erhalten eine Vorauswahl. Die gewählten Bilder werden bearbeitet, Clips geschnitten und untertitelt.' },
        { label: 'Übergabe', title: 'Exporte und Bibliothek', desc: 'Bilder und Clips in den vereinbarten Formaten, auf Wunsch geordnet in einer Bibliothek mit Schlagworten.' },
      ],
    },
    deliverables: {
      title: 'Was Sie erhalten können',
      intro: 'Was zur Lieferung gehört, legen wir je Projekt fest. Möglich sind:',
      items: [
        { title: 'Bearbeitete Fotografien', desc: 'Ausgewählte Bilder, farblich abgestimmt und retuschiert, in hoher Auflösung und in Web-Grössen.', format: '3:2 · 4:5 · 1:1' },
        { title: 'Freisteller', desc: 'Produktbilder mit freigestelltem Hintergrund für Shops und Marktplätze.' },
        { title: 'Reels und Kurzvideos', desc: 'Geschnittene Clips im Hochformat mit Untertiteln.', format: '9:16' },
        { title: 'Interview-Clips', desc: 'Einzelne Aussagen als eigenständige Clips.', format: '9:16 · 1:1 · 16:9' },
        { title: 'Bildleitfaden', desc: 'Eine kurze Beschreibung der Bildsprache für spätere Produktionen und Ihr Team.' },
        { title: 'Visuelle Content-Bibliothek', desc: 'Bilder und Clips geordnet nach Themen, mit Schlagworten und Nutzungsangaben.' },
      ],
      note: 'Anzahl Bilder, Bearbeitungstiefe und Formate vereinbaren wir je Projekt. Rohdaten sind nicht automatisch Teil der Lieferung.',
    },
    applications: {
      title: 'Wo die Bilder und Clips eingesetzt werden',
      items: [
        { title: 'Website', desc: 'Header, Teamseite, Leistungsseiten und Referenzen mit eigenen Bildern statt Stockfotos.' },
        { title: 'Social Media', desc: 'Regelmässige Beiträge, Reels und Stories auf Instagram, LinkedIn, TikTok und Facebook.' },
        { title: 'Kampagnen', desc: 'Motive für Anzeigen, Plakate und Broschüren.' },
        { title: 'Unternehmenskommunikation', desc: 'Medienmitteilungen, Geschäftsbericht, Präsentationen und interne Kanäle.' },
      ],
    },
    testimonial: {
      id: 'kathirsan-kathirgamanathan',
      context: 'Produktion von Videos und Fotos für Kathiago.',
    },
    media: [],
    cross: {
      title: 'Wenn Inhalte geplant und verbreitet werden sollen',
      intro: 'Fotos und Clips können Sie selbst veröffentlichen. Wenn Sie Unterstützung möchten, übernehmen andere Bereiche Teile davon.',
      items: [
        { to: 'marketing', href: '/marketing', title: 'Redaktionsplan und Verbreitung', desc: 'Marketing plant Themen, Veröffentlichungen und Werbebudget, damit die Inhalte die richtigen Menschen erreichen.' },
        { to: 'studios', href: '/studios/corporate-brand-films', title: 'Ein Film zum selben Thema', desc: 'Wenn aus Clips ein längerer Unternehmens- oder Markenfilm werden soll.' },
        { to: 'media', href: '/media/personal-branding', title: 'Personal Branding', desc: 'Wenn Porträts und Clips Teil einer Personenmarke sind, führt Media Positionierung und Redaktion, Studios produziert.' },
      ],
    },
    faq: [
      { q: 'Wie viele Bilder entstehen an einem Shootingtag?', a: 'Das hängt von Motiven, Personen, Orten und Bearbeitungstiefe ab. Ein Porträttag mit vielen Personen sieht anders aus als ein Tag mit aufwendigen Produktaufnahmen. Den Umfang legen wir in der Motivliste fest.' },
      { q: 'Was ist ein Content Day?', a: 'Ein Produktionstag, an dem Fotos, Reels und Interview-Clips nach einem vorbereiteten Plan entstehen. So entsteht an einem Tag Material für mehrere Wochen, und Ihr Team ist nur einmal gefordert.' },
      { q: 'Wovon hängen die Kosten ab?', a: 'Von Anzahl Produktionstagen, Orten und Personen, dem Aufwand für Licht und Set, der Anzahl bearbeiteter Bilder und Clips sowie der Bearbeitungstiefe. Bei regelmässiger Produktion planen wir mehrere Tage gemeinsam. Sie erhalten eine Offerte nach dem Briefing.' },
      { q: 'Wo wird fotografiert?', a: 'Meist bei Ihnen vor Ort. Für Porträts bringen wir bei Bedarf ein mobiles Set mit, Produktaufnahmen entstehen je nach Anforderung vor Ort oder in einem eingerichteten Raum.' },
      { q: 'Wie lange dauert die Bearbeitung?', a: 'Das hängt von Menge und Bearbeitungstiefe ab. Den Liefertermin vereinbaren wir im Projekt. Wenn Bilder für einen bestimmten Anlass oder Termin gebraucht werden, planen wir das ein.' },
      { q: 'Wie wählen wir die Bilder aus?', a: 'Sie erhalten eine Vorauswahl als Galerie und markieren die Bilder, die bearbeitet werden sollen. Wie viele Bilder bearbeitet werden, steht in der Offerte.' },
      { q: 'Dürfen wir die Bilder überall verwenden?', a: 'Die Nutzungsrechte für die vereinbarten Zwecke stehen in der Offerte. Für abgebildete Personen holen wir die Einverständnisse ein. Bei Werbung mit bezahlter Reichweite klären wir den Umfang vorab.' },
      { q: 'Lohnt sich eine regelmässige Produktion?', a: 'Wenn Sie laufend Inhalte für Social Media oder Website brauchen, meist ja. Mit festen Produktionstagen entsteht eine Bildsprache, die über die Zeit zusammenpasst, und die Planung wird mit jedem Mal einfacher.' },
    ],
    cta: {
      title: 'Welche Bilder fehlen Ihnen heute?',
      text: 'Schreiben Sie uns, wofür Sie Fotos oder Clips brauchen und ob es um ein einzelnes Projekt oder eine regelmässige Produktion geht. Wir schlagen Ihnen einen passenden Produktionstag vor.',
      label: 'Shooting anfragen',
    },
    seo: {
      title: 'Unternehmensfotografie & Social Content | performanceboost Studios',
      description:
        'Unternehmensfotografie, Businessporträts, Produktfotografie, Reels und Social-Media-Content aus Graubünden. Einzelne Shootings, Content Days und regelmässige Produktion.',
      serviceType: 'Unternehmensfotografie',
      keywords: ['Unternehmensfotografie', 'Businessfotografie', 'Produktfotografie', 'Content Production Schweiz', 'Social Media Content Produktion', 'Businessfotografie Graubünden'],
    },
    assetNeeds: [
      'Drei bis sechs freigegebene Fotos aus eigenen Shootings (Porträt, Betrieb, Produkt), mind. 1600 px',
      'Ein freigegebenes Reel oder Kurzvideo (9:16) als Beispiel',
      'Freigabe Kathiago für Bildmaterial aus der Zusammenarbeit',
    ],
  },
];

export const STUDIO_SERVICE_SLUGS = STUDIO_SERVICES.map((s) => s.slug);

export const isStudioServiceSlug = (slug: string) => STUDIO_SERVICE_SLUGS.includes(slug);

export function getStudioService(slug: string): StudioService {
  const s = STUDIO_SERVICES.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unbekannte Studios-Leistung: ${slug}`);
  return s;
}

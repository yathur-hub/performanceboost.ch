# performanceboost Studios: Leistungsseiten und Bereinigung

Stand: 06.12.2026 · Branch `feat/dachmarke-geschaeftsbereiche` · Status: umgesetzt, nicht deployt

## 1. Bestandsanalyse

- Studios hatte eine Übersichtsseite (`/studios`), aber keine Unterseiten. Das Menü listete vier Leistungen als reinen Text ohne Link.
- Es gibt kein freigegebenes eigenes Bild- oder Filmmaterial im Repo. Kundenstimmen mit Bezug zu Studios: Kathiago («Produktion von Videos und Fotos»), Marigin («Ad-Visuals»).
- Ein eigenes Softwareprodukt war nur in den noch nicht veröffentlichten Änderungen dieses Branches namentlich genannt (Technology-Leistung «Eigene Produkte», Technology-FAQ, Konzeptdokument). Auf `main` und live gab es keine Erwähnung und keine eigenen URLs, deshalb sind keine Weiterleitungen nötig.

## 2. URLs und Positionierung

| URL | H1 (gekürzt) | Suchintention | Abgrenzung |
|---|---|---|---|
| /studios | Filme und Bilder, die zeigen, wofür ein Unternehmen steht | Filmproduktion / Videoproduktion Graubünden (allgemein) | Übersicht, verweist auf die vier Seiten |
| /studios/corporate-brand-films | Unternehmensfilme und Markenfilme, die zeigen, wer Sie sind | Unternehmensfilm, Imagefilm, Markenfilm, Corporate Film | Identität und Menschen, keine Produktinszenierung |
| /studios/dokumentarische-unternehmensfilme | Business stories, documented. Dokumentarische Unternehmensfilme und Interviews | Dokumentarischer Unternehmensfilm, Business Documentary, Interviewproduktion, Kundenreferenzvideo | Eigene Ansicht (`DocumentariesView`), folgt Personen und Entwicklungen; Bilder sind mit KI erstellte Illustrationen, keine Referenzen |
| /studios/commercials-produktvideos | Werbefilme und Produktvideos, die zeigen, was ein Produkt kann | Werbefilm, Produktvideo, E-Commerce-Video, Social Ads | Produkt im Zentrum, Formate und Varianten |
| /studios/employer-branding-recruiting | Arbeitgeberfilme, in denen Ihre Mitarbeitenden selbst erzählen | Recruiting-Video, Arbeitgeberfilm, Mitarbeiterporträt | Arbeitgebersicht, Bewerbende als Publikum |
| /studios/fotografie-social-content | Fotos und kurze Videos mit einer Bildsprache, die man wiedererkennt | Unternehmensfotografie, Businessfotografie, Produktfotografie, Social Content | Foto und Kurzformate, einmalig oder wiederkehrend |

Kannibalisierung: «Filmproduktion Schweiz/Graubünden» bleibt bei /studios und Corporate & Brand Films. Produktvideos stehen nur auf Commercials, Porträtfotos nur auf Fotografie (Employer verweist für Fotos auf den Dreh, nicht als eigenes Thema). Mitarbeiterporträt als Film liegt bei Employer Branding.

## 3. Seitenaufbau

Gemeinsame Gestaltung (Linien und Typografie statt Kartenraster, Akzent Studios), Reihenfolge der Abschnitte pro Seite verschieden (`order` in `src/data/studioServices.ts`):

- **Corporate & Brand Films:** Einführung · Imagefilm, Markenfilm oder Porträt · Leistungen (Unternehmen und Marke, Menschen und Stimmen; Dokumentarisches seit 28.12.2026 auf Documentaries & Interviews) · Produktionshandwerk (Dramaturgie, Bildsprache, Licht, Ton, Interviewführung, Postproduktion) · Einsatzorte · Ablauf · Ergebnisse · Querverweise · FAQ (8)
- **Commercials & Produktvideos:** Einführung · Marken- und Werbefilme gegenüber Performance-Werbemitteln · Leistungen · Inszenierung von Produkten · Ablauf · Ergebnisse mit Formaten · Einsatzorte · Referenz Marigin · Querverweise · FAQ (8)
- **Employer Branding & Recruiting:** Einführung · Grundsätze «Echt statt inszeniert» · Leistungen · Einsatz entlang des Bewerbungswegs · Ablauf · Ergebnisse · Querverweise (Marketing, Technology) · FAQ (8)
- **Fotografie & Social Content:** Einführung · Leistungen (Fotografie, Social Content, Planung) · Bildsprache · Beispiel Content Day (gekennzeichnet) · Einmalig oder regelmässig · Ablauf · Ergebnisse · Einsatzorte · Referenz Kathiago · Querverweise · FAQ (8)

Jede Seite hat einen eigenen Ablauf in sechs Schritten, eigene Ergebnisse (als projektabhängig beschrieben) und einen eigenen Abschluss-CTA. Preise, Fristen und Vertragsbedingungen werden nicht genannt, nur ihre Einflussfaktoren.

Hero-Bild: `StudioFrame` zeigt Bildformate und Gestaltungshilfen (Kinoformat, Plattformformate, Hochformat mit Interviewaufbau, Kontaktbogen). Bewusst keine Fotos, die als eigene Arbeiten missverstanden werden könnten.

## 4. Conversion, SEO, Technik

- CTA öffnet das bestehende Formular mit der Strecke `studios` (Format, Zweck, Grösse, Zeitpunkt). n8n, Payload und Tracking unverändert. `cta_click` mit `cta_location` = `studios_<slug>_hero`.
- Je Seite: eigener Title, Meta Description, eine H1, Canonical, Open Graph, Breadcrumb (Startseite › Studios › Leistung), Schema `WebPage` + `Service` (mit OfferCatalog der Leistungen) + `BreadcrumbList` + `FAQPage`, Sitemap-Eintrag, Prerendering.
- Verlinkt aus: Mega-Menü (Studios), /studios (Leistungen), /leistungen (Studios-Block), Geschwisterseiten.
- `media`-Feld und `MediaGallery` sind für echtes Material vorbereitet; ohne Einträge erscheint der Abschnitt nicht.

## 5. Benötigte Foto- und Videoassets

| Seite | Bedarf |
|---|---|
| Corporate & Brand Films | Showreel-Ausschnitt oder Standbild (16:9), Foto einer Interviewsituation mit Licht und Kamera, Making-of im Betrieb, mindestens ein freigegebener Film |
| Commercials & Produktvideos | Standbild eines Produktfilms (16:9), dieselbe Produktion in 9:16/4:5/1:1, Set-Foto eines Produktdrehs, Freigabe Marigin für Bildmaterial |
| Employer Branding & Recruiting | Hochformat-Standbild eines Mitarbeitendenporträts, Interviewfoto im Betrieb mit Einverständnis, ein freigegebener Arbeitgeberfilm |
| Fotografie & Social Content | 3–6 freigegebene eigene Fotos (Porträt, Betrieb, Produkt), ein Reel (9:16), Freigabe Kathiago |
| /studios | Showreel (60–90 s) |

Einbindung: Einträge in `media` der jeweiligen Seite (`type`, `src`, `alt`, `aspect`, optional `poster`, `caption`). Dateien unter `public/images/studios/` oder als Video-Hosting-Link.

## 6. Offene Entscheidungen

1. Angaben bestätigen: Drehorte (Graubünden und übrige Schweiz), Porträts mit mobilem Set, Feedbackrunden und Nutzungsrechte «in der Offerte», Rohdaten nicht automatisch Teil der Lieferung.
2. Dürfen Marigin und Kathiago auf den Studios-Seiten als Referenz erscheinen? Ihre Zitate stehen heute schon wörtlich auf der Website.
3. Showreel produzieren oder aus bestehenden Arbeiten schneiden.

## 7. Eigene Softwareprodukte

Eigene Softwareprodukte werden auf der Website nicht namentlich genannt (Entscheid Inhaber, 06.12.2026). Die Technology-Leistung heisst «Eigene Werkzeuge» (ERP und automatische Anfrageübernahme), die FAQ nennt keinen Produktnamen. Abschlusssuche über `src`, `public`, `docs`, `index.html` und `dist`: keine Treffer. Ein Test verhindert die erneute Aufnahme. Das unabhängige Produkt-Repository und seine Systeme sind unverändert.

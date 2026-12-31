# Markenclaim «Engineering business growth.»

Stand: 06.12.2026 · vom Inhaber freigegeben · Branch `feat/dachmarke-geschaeftsbereiche` · nicht deployt

> **Nachtrag 31.12.2026** (Branch `feat/wachstumsabteilung`, nicht veröffentlicht): Der Claim bleibt. Neu steht darunter die Kategorie «Die externe Wachstumsabteilung für ambitionierte Unternehmen.» Hero-Subheadline, Unternehmensbeschreibungen und Metadaten der Startseite in diesem Dokument sind damit überholt. Es gilt `BRAND` in `src/data/divisions.ts`, Begründung in `docs/wachstumsabteilung/01-strategie.md`.

## Verbindliche Texte

Alle Markentexte stehen zentral in `src/data/divisions.ts` → `BRAND`.

- **Claim:** Engineering business growth.
- **Hero-Headline:** Engineering / business growth. (zwei Zeilen, auf schmalen Bildschirmen dreizeilig)
- **Hero-Subheadline:** performanceboost verbindet Marketing, Vertrieb und Technologie mit eigener kreativer und technischer Umsetzungskompetenz. Von der strategischen Positionierung über die Content-Produktion und Kundengewinnung bis zur Entwicklung vernetzter Systeme und effizienter Geschäftsprozesse.
- **Eyebrow:** keine. Die Subheadline nennt Marketing, Vertrieb und Technologie bereits, und eine Eyebrow «MARKETING · SALES · TECHNOLOGY» hätte das nur wiederholt.

## Unternehmensbeschreibungen (`BRAND.descriptions`)

| Variante | Einsatz |
|---|---|
| `short` (ca. 25 Wörter) | WebSite-Schema, Kurzprofile |
| `standard` (ca. 65 Wörter) | Organization.description, «Über uns» Hero |
| `long` (ca. 150 Wörter, 2 Absätze) | «Über uns», Abschnitt «Warum Beratung und Umsetzung zusammengehören» |
| `footer` | Footer unter dem Claim |
| `social` | Open Graph und X/Twitter der Startseite |

Media ist in der kommerziellen Kernbotschaft nicht als Mittel zur Kundengewinnung genannt. Nur die lange Beschreibung erwähnt den Bereich, mit dem Hinweis auf seine redaktionelle Unabhängigkeit.

## Metadaten Startseite

- **Title:** performanceboost | Marketing, Vertrieb & Technologie (51 Zeichen)
- **Description:** performanceboost verbindet Marketing, Vertrieb und Technologie. Von der Strategie über Content-Produktion und Kundengewinnung bis zur technischen Umsetzung. (155 Zeichen)
- **og:title / twitter:title:** Engineering business growth. | performanceboost
- **og:description / twitter:description:** Wir verbinden Marketing, Vertrieb und Technologie mit eigener kreativer und technischer Umsetzungskompetenz. Von der Strategie bis zur operativen Realisierung.
- **og:image:** unverändert (`/images/og-image.png`, Logo-Marke ohne Claim, deshalb weiterhin passend)
- **Neu:** `twitter:title` und `twitter:description` werden auf allen Seiten ausgegeben. `Meta` hat dafür die optionalen Felder `ogTitle` und `ogDescription`.

## Strukturierte Daten

- **Organization (ProfessionalService):** `slogan` = Claim, `description` = `BRAND.descriptions.standard`. Name, Adresse, Kontakt, Logo, LinkedIn und `department` (vier Bereiche) sind unverändert. Eine Rechtsform ist nicht angegeben, weil keine verifizierte Angabe vorliegt.
- **WebSite:** `description` = Kurzbeschreibung, `url` mit abschliessendem Slash.
- Die übrigen Schemas (Service, FAQPage, BreadcrumbList) sind seitenbezogen und unverändert. Article und VideoObject gibt es mangels Inhalten keine.
- Eine `llms.txt` gibt es nicht. Ich habe bewusst keine angelegt.

## Geänderte Stellen

- **Startseite:** Hero, Statement, die zwei Absätze zur Positionierung, FAQ «Was ist performanceboost?».
- **Über uns:** H1 «Wir entwickeln Strategien und setzen sie selbst um.», Hero-Text, Abschnitt «Warum Beratung und Umsetzung zusammengehören».
- **Footer:** Claim und Beschreibung.
- **SEO:**
  - Titel, Description, Open Graph und Schema der Startseite
  - «Über uns» (vorher mit doppeltem Markennamen)
  - Arbeitsweise (doppelter Markenname)
  - AI Governance (Titel zu lang)
- **Statische Dateien:** `index.html` (Fallback-Titel und Description).
- **Grafik:** Die Hero-Grafik `DivisionMap` hat breitere Knoten und eine lesbare Bezeichnung in der Mitte, weil Unterzeilen überliefen.
- **Dokumentation:** Redaktionsleitfaden (Markenbegriffe), `01-konzept.md` (Claim als historisch markiert).

Die Seiten der Geschäftsbereiche und Leistungen sind unverändert. Sie hatten keinen Bezug zum alten Claim, und ihre Metadaten sind leistungsbezogen.

## Prüfungen

- **Code:** Typprüfung fehlerfrei, 46 von 46 Tests bestanden, Build mit 83 vorgerenderten Seiten, keine kaputten internen Links.
- **Metadaten:** keine doppelten Titel oder Descriptions unter den indexierbaren Seiten.
- **Verbotene Begriffe:** In `dist`, `public` und `index.html` gibt es keine Treffer für den alten Claim, AI-First-Scaling-Partner, Podcasts oder das ausgeschlossene Softwareprodukt.
- **Darstellung:** Hero bei 1440, 820, 390 und 320 px ohne horizontalen Überlauf. GTM-Snippet vorhanden, Tracking und Formulare unverändert.

## Einschränkungen und offene Punkte

- 25 Titel von Artikeln, MarTech-Themen und Branchenseiten sind länger als 70 Zeichen. Sie sind inhaltsbezogen und älter, deshalb habe ich sie nicht angepasst. Eine Kürzung lohnt sich als eigener SEO-Durchgang.
- Die Impressum-Description ist kurz (64 Zeichen), was für eine Rechtsseite unkritisch ist.
- Eine Rechtsform im Schema fehlt. Ergänzen, sobald sie verifiziert vorliegt.

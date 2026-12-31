# Änderungsprotokoll

Stand: 31.12.2026 · Vergleichsbasis: `main` (7292870)

## Neue Seiten

- `/wachstumsabteilung`: Definition, Verantwortlichkeiten, Integration, Steuerung, Operating Model, Modelle, Vergleich mit dem Agenturmandat, Eignung, FAQ
- `/wachstumsfelder`: fünf Felder als kurze Texte mit je einer animierten Grafik und Links auf die einzeln buchbaren Leistungen

## Angepasste Seiten

- **Startseite:** neu aufgebaut, siehe 01-strategie.md § 4
- **/ueber-uns:** H1 «Wir führen Wachstum, vom Plan bis zur Umsetzung.», Einstieg und Beschreibung
- **/referenzen:** Aufgabe, Beitrag und Ergebnis als wörtliche Auszüge, Links zu den Wachstumsfeldern. Kundenstimmen unverändert.
- **/leistungen:** neuer Einstieg, Einordnung und der frühere Startseiten-Abschnitt «Wie die Bereiche zusammenarbeiten»
- **Bereichsseiten Marketing, Studios, Technology:** eine Zeile zur Einordnung. Media bewusst ohne.
- **/ansatz, /performance-analyse, /kontakt:** kurze Einordnung oder Link

## Komponenten

- **Neu:** `GrowthPath` (Hero-Grafik der Startseite), `OperatingModel`, `ModelCards`, `FieldContext`, `ReferenceFacts`, `BeforeAfter`, `DepartmentMap` und `FieldsFlow` (Hero-Animationen), `FieldVisual` (`src/components/growth/`), `DivisionCollaboration`
- **Angepasst:** `Navbar`, `Footer`, `SystemBlocks` (Vergleich mit frei wählbaren Spaltentiteln), `ClientTestimonials` (grössere Klickflächen der Punkte)
- **Daten:** `src/data/growth.ts` neu, `BRAND` in `src/data/divisions.ts` angepasst

## URLs und Weiterleitungen

Zwei neue URLs, keine geänderten oder entfallenen, keine Weiterleitungen nötig.

## SEO

- Neue Title und Descriptions: Startseite, `/wachstumsabteilung`, `/wachstumsfelder`. Neue Description: `/ueber-uns`, `/kontakt`.
- Schema: `Service`, `FAQPage` und `BreadcrumbList` auf `/wachstumsabteilung`, `CollectionPage` mit `ItemList` und `BreadcrumbList` auf `/wachstumsfelder`
- Brotkrumen der Bereichsseiten nennen «Leistungen» statt «Geschäftsbereiche».
- Sitemap um zwei Einträge ergänzt

## Formulare und Tracking

- Neue Formularstrecke `growth`, Titel «Zusammenarbeit besprechen». Sie erscheint in GA4 als neuer `form_name`.
- Neue erste Auswahl in der allgemeinen Strecke: «Wachstum insgesamt oder laufende Zusammenarbeit»
- Zuordnung `general` / `consultation`, also bestehende Werte. `public/lead-taxonomy.json` ist unverändert.
- Bestehende Strecken, Feldnamen, Webhook und GTM-Container sind unverändert.

## Technik

- Links mit Sprungmarke funktionieren jetzt auch zwischen Seiten, beim Direktaufruf und mit der Zurück-Taste.
- Der Platzhalter beim Laden füllt den ganzen Bildschirm. Das behebt einen Layoutsprung des Footers, der schon vorher bestand.
- Fortschrittsbalken der Formulare haben einen Namen für Screenreader.
- Unterlängen im Hero-Titel werden nicht mehr abgeschnitten.

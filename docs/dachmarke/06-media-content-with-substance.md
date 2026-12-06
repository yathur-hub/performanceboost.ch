# Media: «Content with substance.» (Redaktion & Medienformate)

Stand: 06.12.2026 · vom Inhaber freigegeben · Branch `feat/dachmarke-geschaeftsbereiche` · nicht deployt

## Entscheid

Media positioniert sich nicht mehr als journalistischer Geschäftsbereich. Es arbeitet mit redaktionellen Methoden wie Recherche, Quellenprüfung, Interviewführung und Faktenprüfung, aber ohne journalistische Berufsbezeichnung.

## Verbindliche Texte

Die Texte stehen in `src/data/divisions.ts` im Media-Block.

- **Bezeichnung:** Redaktion & Medienformate (`tagline`, unter anderem in Menü, Eyebrow, Karten und Hero-Grafik)
- **Hero:** «Content with / substance.» (`hero.lines`, Englisch). Die Subheadline ist exakt übernommen.
- **Positionierung:** Die vorgegebene ausführliche Beschreibung steht auf `/media` in drei Absätzen. Die Varianten für Karten, Menü, Footer (`role`, `cardDesc`), «Über uns», Social und Schema leiten sich daraus ab.

## Leistungsarchitektur

1. Personal Branding & Thought Leadership: `/media/personal-branding` (Inhalt und Metadaten unverändert, nur die Abgrenzungstexte angepasst)
2. Recherche & Redaktion: `/media/recherche-redaktion`
3. Reportagen & Dokumentationen: `/media/reportagen-dokumentationen`
4. Publishing & Medienformate: `/media/publishing` (URL unverändert, Name angepasst)
5. Redaktionelle Qualitätsstandards: `/media/qualitaetsstandards` (ersetzt `/media/redaktionelle-grundsaetze`, mit 301)

## Media-Übersicht (`/media`)

Aufbau der Seite:
- Hero
- «Inhalte, die auf Recherche beruhen»
- Vier Leistungsbereiche
- «Wie Inhalte bei uns entstehen» (vier Schritte)
- Themen im Fokus
- «Media und die anderen Bereiche»: Media = Was, Studios = Wie, dazu Marketing und Technology
- Redaktionelle Qualitätsstandards (sieben Standards)
- Eigene Medienformate (als geplant gekennzeichnet)
- FAQ
- Zusammenspiel
- Kontakt

Die Beispielkarten erscheinen auf `/media` nicht mehr, weil die Leistungsseiten eigene Beispiele zeigen.

## Qualitätsstandards

Die sieben Standards sind:
- Fundierte Recherche
- Faktenorientierung
- Inhaltliche Tiefe
- Transparenz
- Authentizität
- Produktionsqualität
- Redaktionelle Verantwortung

Jeder Standard hat konkrete Unterpunkte. Die bisherigen Inhalte zu Kennzeichnung, Interessenkonflikten, Quellenschutz, Anhörung, KI und Korrekturen sind dort eingeordnet.

Der Bezug zum Schweizer Presserat ist ersatzlos entfernt. Die Standards sind ausdrücklich als «nicht extern zertifiziert» bezeichnet.

## Entfernte journalistische Selbstbezeichnungen

- **Bezeichnung des Bereichs:** «Journalismus und eigene Formate», «Personal Branding und Journalismus» → «Redaktion & Medienformate».
- **Leistungen:** «Journalistische Recherche» → «Themenrecherche». «Journalistische Interviews» → «Recherchebasierte Interviews». «Wirtschaftsjournalistische Beiträge» → «Beiträge zu Wirtschaft und Unternehmen». «Technologiejournalismus» → «Beiträge zu Technologie». «Videojournalismus» und «Journalistische Reportagen» → «Videoreportagen» und «Reportagen».
- **Abgrenzung:** «Journalistische Beiträge sind nicht käuflich» → «Eigene redaktionelle Formate sind nicht käuflich». «Nach journalistischer Relevanz» → «nach inhaltlicher Relevanz».
- **Personal Branding:** «Kein Journalismus» → «Auftrag bleibt Auftrag». Den Interessenkonflikt habe ich auf «eigene Formate von Media» umformuliert.
- **Weitere Seiten:**
  - Startseite (FAQ, Statement, Beispiel «Ein eigenes Medienformat»)
  - «Über uns» (Wert «Redaktionelle Sorgfalt»)
  - Arbeitsweise
  - Leistungsübersicht
  - Organisations-Schema (`knowsAbout`)
  - Meta-Description von `/leistungen`
- **SEO:** Keywords zu Journalismus entfernt, Keywords zu Redaktion, Recherche und Medienformaten ergänzt.
- **Weiterleitung `/journalismus`:** entfernt, weil sie Media mit Journalismus gleichsetzte.

**Bewusst beibehalten:**
- «redaktionell» als Methode
- «Reportage» und «Dokumentation» als Formate
- «Redaktion» in Formularoptionen («Redaktion, Interview oder Medienanfrage»)
- Kommentare im Code, die die Regel selbst beschreiben

Im ausgelieferten HTML ist kein «journalis» mehr enthalten. Ein Test prüft das an den Daten von Media und Personal Branding.

## SEO

- **`/media`:** Title «Media – Redaktion & Medienformate | performanceboost», Description und Open Graph wie vorgegeben. Die Bereichsseiten können jetzt eigene Open-Graph-Felder setzen (`seo.ogTitle`, `seo.ogDescription`).
- **Unterseiten:** Recherche & Redaktion, Reportagen und Publishing haben neue Descriptions und Keywords. Bei Personal Branding sind Title, Description und Open Graph unverändert.
- **Qualitätsstandards:** eigener Title, Description und Breadcrumb.
- **Schema:** Article, NewsArticle und VideoObject weiterhin nicht verwendet, weil keine eigenen Veröffentlichungen vorliegen.

## Offen

- Erste eigene Veröffentlichung (Voraussetzung für Article-Markup und einen Abschnitt «Veröffentlicht»).
- Eigene Adresse für Media (heute hallo@).

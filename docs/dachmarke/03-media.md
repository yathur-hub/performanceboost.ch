# performanceboost Media: Leistungsseiten, Grundsätze und Bereinigung

Stand: 06.12.2026 · Branch `feat/dachmarke-geschaeftsbereiche` · Status: umgesetzt, nicht deployt

## 1. Bestandsanalyse

- Media hatte nur die Übersichtsseite `/media`. Das Menü führte vier Einträge als reinen Text: «Recherche und Reportagen», «Interviews und Porträts», «Video und Podcast» und «Redaktionelle Grundsätze».
- Podcasts standen an vier Stellen in `src/data/divisions.ts`: Highlight «Video und Podcast», Leistung «Podcasts und eigene Formate», Ausblick «Video- und Podcastformate» und Menüeintrag. Dazu kamen «Audio» in der Positionierung und im Ablauf von Media sowie «Video, Audio oder beides» bei den Interviewformaten von Studios. Weitere Dateien, Komponenten oder URLs zu Podcasts gab es nicht.
- Ein eigenes Softwareprodukt war noch in `docs/dachmarke/02-studios.md` und im Namen eines Tests genannt. Beides liegt im öffentlichen Repository.
- «Die Redaktion» wurde als Organisationsbegriff verwendet. Bei einem inhabergeführten Unternehmen ohne Redaktionsteam ist das nicht glaubwürdig. Ersetzt durch «Media».
- Es gibt kein Bild- oder Filmmaterial und keine Veröffentlichungen von Media.

## 2. URLs

| URL | H1 | Suchintention | Abgrenzung |
|---|---|---|---|
| /media | Journalismus mit eigenem Anspruch. | Journalismus, Interviews, Reportagen (allgemein) | Übersicht, Themen, Abgrenzung zu Studios und Marketing |
| /media/recherche-redaktion | Sorgfältig recherchierte Beiträge zu Wirtschaft und Technologie. | Journalistische Recherche, Wirtschaftsjournalismus, Fachbeiträge | schriftliche Recherche und Beiträge |
| ~~/media/interviews~~ | aufgelöst 06.12. (siehe 05-personal-branding.md), 301 → /media/recherche-redaktion | – | – |
| /media/reportagen-dokumentationen | Reportagen und Dokumentationen über das, was tatsächlich geschieht. | Reportage, Videoreportage, Videojournalismus, Wirtschaftsdokumentation | Imagefilme und Unternehmensdokumentationen mit werblichem Ziel → Studios |
| /media/publishing | Redaktionelle Formate, die Wissen zugänglich machen. | Corporate Publishing, redaktionelle Inhalte, Publikationskonzepte | eigene Publikation und Corporate Publishing getrennt |
| /media/redaktionelle-grundsaetze | Redaktionelle Grundsätze | – | eigene Seite, weil 16 Grundsätze plus Anwendung den Rahmen der Übersicht sprengen und Beiträge später darauf verlinken |

Kannibalisierung: «Filmproduktion» und «Videoproduktion» bleiben bei Studios. Media optimiert auf Reportage und Videojournalismus, nicht auf Produktion. «Interviewbasierte Produktionen» und «Unternehmensdokumentationen» bei Studios sind ausdrücklich Auftragsproduktionen.

## 3. Seitenaufbau

Alle Seiten nutzen die gemeinsame Vorlage (`src/views/ServicePageView.tsx`, Daten `src/data/mediaServices.ts`), mit Serifenschrift für Media und eigener Reihenfolge der Abschnitte. Jede Seite enthält:

- Hero mit typografischer Skizze (`MediaFrame`: Spaltensatz mit Quellen, Transkript, Drehprotokoll, Seitenkopf) statt Fotos oder Schlagzeilen
- Einführung mit dem publizistischen Zweck und dem Publikum
- Tätigkeitsfelder in Gruppen, jede Tätigkeit mit eigenem Beschreibungstext
- eine Abgrenzung:
  - Recherche: Fakt, Einschätzung und Meinung
  - Interviews: vier Arten von Interviews
  - Reportagen: dokumentarisch oder werblich
  - Publishing: eigene Publikation oder Corporate Publishing
- die Herangehensweise des Bereichs und einen eigenen Ablauf in sieben Schritten
- Themen oder Fragestellungen, gekennzeichnet als «Beispiele, keine veröffentlichten Beiträge»
- mögliche Publikationsformate und einen Auszug aus den Grundsätzen mit Link auf die vollständige Seite
- Zusammenarbeit mit Studios (und bei Publishing mit Marketing, ausdrücklich nur für Corporate Publishing)
- 7 FAQ pro Seite
- einen Abschluss mit E-Mail für redaktionelle Anliegen und einem Formular nur für Auftragsarbeiten

Übersicht `/media`: Positionierung, Themen im Fokus, Abgrenzung Media/Studios/Marketing, Tätigkeitsfelder mit Links, Beispiele für Formate, redaktioneller Ablauf, Grundsätze (Auszug und Link), «Was im Aufbau ist», FAQ, Kontakt.

## 4. Redaktionelle Grundsätze

16 Grundsätze in vier Gruppen:
- Wahrheit und Sorgfalt
- Unabhängigkeit und Transparenz
- Schutz von Personen und Rechten
- Fehler und Technologie (KI, Korrekturen)

Sie orientieren sich an der «Erklärung der Pflichten und Rechte der Journalistinnen und Journalisten» des Schweizer Presserats. Die Seite hält ausdrücklich fest, dass keine Mitgliedschaft und keine externe Prüfung besteht. Dazu kommen ein Abschnitt zur Anwendung bei Journalismus und bei Auftragsarbeiten und ein Kontaktweg für Korrekturhinweise.

## 5. Kontakt und Formulare

- Themenvorschläge, Hinweise und Interviewanfragen gehen per E-Mail mit vorausgefülltem Betreff. Sie werden nicht an n8n gesendet und landen nicht im Cockpit.
- Die Strecke `media` im Formular hat neu fünf Anliegen:
  - Themenvorschlag oder Hinweis → E-Mail
  - Interview- oder Medienanfrage → E-Mail
  - Redaktionelle Auftragsarbeit oder Corporate Publishing → `publishing`
  - Reportage oder Dokumentation im Auftrag → `documentary` (neu)
  - Film- oder Videoproduktion → `studios`
- Alle `/media/*`-Seiten nutzen diese Strecke. n8n, Payload und Tracking sind unverändert.

## 6. SEO

Jede Seite hat einen eigenen Titel, eine eigene Description, genau eine H1, Canonical, Open Graph und Breadcrumb und steht in der Sitemap. Die Leistungsseiten tragen `WebPage`, `BreadcrumbList` und `FAQPage`, die Grundsatzseite `WebPage` und `BreadcrumbList`. Article-, NewsArticle-, VideoObject- und Service-Markup fehlen bewusst: Es gibt keine veröffentlichten Beiträge, und journalistische Inhalte werden nicht verkauft.

## 7. Was fehlt

- **Erste eigene Veröffentlichung:** Sie ist Voraussetzung für einen Abschnitt «Veröffentlicht» mit Article-Markup.
- **Autorenangaben:** Porträt und Kurzbiografie für die Autorenzeile.
- **Bildmaterial:** Fotos realer Interview- und Reportagesituationen mit Einverständnis der Abgebildeten.
- **Kanäle:** Wo erscheinen eigene Beiträge (eigene Rubrik auf performanceboost.ch, LinkedIn, Partner)?
- **Impressum:** Verantwortliche Person für journalistische Inhalte nennen, sobald publiziert wird.

## 8. Offene Entscheidungen

1. Eigene Adresse für Media (z. B. redaktion@ oder media@), heute hallo@.
2. Ob und wann eine Artikel-Rubrik gebaut wird. Bis zur ersten Veröffentlichung bewusst nicht umgesetzt.
3. Die Ansprüche in den Grundsätzen bestätigen, vor allem zu KI, Interessenkonflikten und Autorisierung.

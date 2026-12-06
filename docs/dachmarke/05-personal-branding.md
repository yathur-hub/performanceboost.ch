# Personal Branding & Thought Leadership (performanceboost Media)

Stand: 06.12.2026 · Branch `feat/dachmarke-geschaeftsbereiche` · nicht deployt

## Leistungsarchitektur von Media

1. **Personal Branding & Thought Leadership:** `/media/personal-branding` (neu, kommerziell, im Menü und auf `/media` an erster Stelle)
2. **Recherche & Redaktion:** `/media/recherche-redaktion` (enthält neu die journalistischen Interviews)
3. **Reportagen & Dokumentationen:** `/media/reportagen-dokumentationen`
4. **Publishing & redaktionelle Formate:** `/media/publishing`
5. **Redaktionelle Grundsätze:** `/media/redaktionelle-grundsaetze`

## Zusammenführung der Interview-Seite

`/media/interviews` existierte nur auf diesem Branch und war nie live, hatte also keine Rankings. Die Inhalte habe ich nach ihrer Suchintention aufgeteilt:
- **Persönlichkeits- und Unternehmerinterviews, Executive- und Expertenformate im Auftrag sowie Porträts** gehören zu Personal Branding (Kompetenzfelder Thought Leadership, Ghostwriting und Visual).
- **Unabhängige journalistische Interviews, Experteninterviews, Hintergrundgespräche, schriftliche Interviews und Videointerviews** gehören zu Recherche & Redaktion (neue Gruppe «Journalistische Interviews», Grundsatz zur Autorisierung, 2 neue FAQ).
- **Weiterleitung:** `/media/interviews` → 301 auf `/media/recherche-redaktion`, weil dort die journalistische Suchintention liegt. Ausdrücklich nicht auf Personal Branding. Dazu kommt `/personal-branding` → `/media/personal-branding`.

## Seite

- **Hero:**
  - Eyebrow «PERSONAL BRANDING & THOUGHT LEADERSHIP»
  - H1 «Build authority. / Become the reference.»
  - Subheadline exakt übernommen
  - CTAs «Personenmarke entwickeln» (Formular) und «Unser Ansatz» (springt zum Abschnitt)
  - Grafik: Positionierungsringe, typografisch, ohne Foto
- **Abschnitte:** Einführung und Bedeutung · sechs Kompetenzfelder · Zielgruppen · Wirkungskette mit acht Stufen und Hinweis auf Rückkopplung · Zusammenspiel der vier Bereiche · Ansatz in fünf Phasen · Formen der Zusammenarbeit (drei Rahmen und Einzelleistungen) · Messung · Verantwortung und Authentizität · 15 FAQ · Abschluss.
- **Je Kompetenzfeld:** Begründung, Leistungen, ein als «Beispiel» markierter Anwendungsfall und mögliche Ergebnisse. Bei Feldern mit Studios, Marketing oder Technology ist der beteiligte Bereich mit Link genannt.
- **Inhalte:** `src/data/personalBranding.ts` · Darstellung: `src/views/PersonalBrandingView.tsx`.

## SEO

- **Title:** Personal Branding Schweiz | performanceboost (44 Zeichen)
- **Description:** wie vorgegeben (147 Zeichen)
- **Open Graph und X/Twitter:** «Build authority. Become the reference. | performanceboost» mit der vorgegebenen Description
- **Schema:** WebPage, Service (mit Zielgruppen und den sechs Kompetenzfeldern als Angebotskatalog), BreadcrumbList, FAQPage (FAQ sichtbar auf der Seite)
- **Kannibalisierung:**
  - Personal Branding bei Marketing heisst jetzt «Verbreitung und Zielgruppenaufbau» und verlinkt auf die zentrale Seite.
  - «Personal Branding Photography» bei Studios bleibt als fotografische Teilleistung.
  - Studios-Seiten (Fotografie, Corporate & Brand Films) verlinken auf Personal Branding.

## Formular

- Neue Strecke `personalbranding` mit drei Fragen (Rolle, Ziele, heutige Präsenz). Sie läuft als normaler Lead über n8n ins Cockpit, weil die Leistung kommerziell ist.
- Die Media-Strecke hat als erste Option «Personal Branding».
- Redaktionelle Anliegen laufen weiterhin per E-Mail und nicht ins CRM.

## Abgrenzung zum Journalismus

- **Grundsätze:** Die Unabhängigkeit nennt jetzt ausdrücklich auch Kundinnen und Kunden aus dem Personal Branding. Ghostwriting erscheint im Namen der Person und nie als Beitrag von Media.
- **Seite Personal Branding:** Der Abschnitt «Verantwortung und Authentizität» behandelt echte Inhalte, die eigene Stimme, die Abgrenzung zum Journalismus, Interessenkonflikte, Rechte und KI.
- **Übersicht `/media`:** «Zwei Aufgaben, klar getrennt» und eine FAQ zum Verhältnis von Personal Branding und Journalismus.

## Was fehlt

- Eine freigegebene Porträtserie (begleitete Person oder Inhaber)
- Ein Ausschnitt aus einem Personal Brand Film oder Videointerview
- Ein Making-of eines Content Days
- Eine freigegebene Referenz aus einem Personal-Branding-Mandat. Heute steht bewusst kein Referenzabschnitt auf der Seite.

## Offene Entscheidungen

1. Soll die eigene Personenmarke des Inhabers als Praxisbeispiel genannt werden? Bisher nicht verwendet.
2. Die drei Formen der Zusammenarbeit und die Liste der Einzelleistungen bestätigen.
3. Optional ein Feld «Geschäftsbereich» im Cockpit, abgeleitet aus `qualification.flow`. Dafür braucht es eine Änderung in n8n und Ihre Freigabe.

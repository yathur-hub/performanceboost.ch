# Dachmarke performanceboost mit vier Geschäftsbereichen

Stand: 06.12.2026 · Branch `feat/dachmarke-geschaeftsbereiche` (Basis `main` e0469e0) · Status: umgesetzt, nicht deployt

Dieses Dokument hält Analyse, Zielbild, Migration und offene Punkte der Neupositionierung fest. Es ersetzt die Positionierung «AI-First-Scaling-Partner / agentic marketing, sales & processes» (docs/agentic-positioning/), deren Fachinhalte weiterverwendet werden.

---

## 1. Bestandsanalyse

**Positionierung vorher.** Claim «Boost your performance through agentic marketing, sales & processes.», Kategorie «AI-First-Scaling-Partner für Schweizer KMU». Drei Bereiche Agentic Marketing, Agentic Sales und Agentic Processes, dazu die Seite Governance (`/leistungen/ki-im-unternehmen`). Startseite mit Agenten-Netzwerk im Hero, Vergleich «Klassisch oder AI First» und Stufen der Automatisierung.

**Technik.** Vite/React-SPA mit eigenem Router (`src/lib/routes.ts`), Prerendering aller indexierbaren Routen (`scripts/prerender.mjs`), Hosting als Cloudflare Worker mit statischen Assets (`wrangler.jsonc`), Weiterleitungen in `public/_redirects`, Sitemap aus `indexablePaths()`. SEO-Kopf und Schema in `src/components/SEOHead.tsx`. Formular: Overlay mit Formularstrecke (`LeadFunnel`, `src/data/leadFlows.ts`) → n8n `contact-v3` → Data Table, Cockpit-ERP, Mail. Tracking über GTM (cta_click, form_*, generate_lead).

**Wo die alte Positionierung verankert war** (vor der Umstellung gezählt): `serviceAreas.ts` (37 Stellen), `ServiceAreaView` (20), `HomeView` (15), `RevenueSystemGraphic` (13), `challenges.ts` (11), `SEOHead` (9), `martechWissen.ts` (8), dazu Navbar, Footer, About, Leistungsübersicht, `index.html`, zwei Leistungstitel und der Redaktionsleitfaden.

**Zu erhalten.** Alle 14 Leistungsseiten, 14 Branchenseiten, Finanz- und Immobilien-Landingpages, Ratgeber, MarTech-Wissen, Labor, Werkzeuge, Skill-Factory, Kundenstimmen (wörtlich), Fachinhalte zu KI-Agenten und Governance, die vier Phasen, Formular- und Tracking-Integration.

**Risiken.** (1) Ranking der erst seit 14.11. bestehenden Bereichsseiten `/leistungen/marketing|sales|prozesse` → 301 auf die neuen Bereichsseiten. (2) Ketten in bestehenden Weiterleitungen → Ziele direkt umgestellt. (3) Formulare: n8n nimmt neue Strecken-IDs ohne Änderung an (Antworten in `message` und `qualification`). (4) Studios und Media haben kaum belegbare Referenzen → keine erfundenen Arbeiten, Ausblick klar als geplant markiert.

## 2. Strategisches Zielbild

### 2.1 Positionierung der Dachmarke

> performanceboost ist ein inhabergeführtes Unternehmen aus Graubünden mit vier Geschäftsbereichen: Marketing, Studios, Media und Technology. Wir entwickeln Strategien, erzählen Geschichten und bauen Systeme, für Unternehmen, Marken und eigene Formate.

KI, Automatisierung und Agenten sind Methoden innerhalb von Technology und Marketing, nicht die Identität der Marke.

### 2.2 Claim-Varianten

Bewertung 1 (schwach) bis 5 (stark).

| Variante | Verständlich | Differenzierung | Markenpassung | Wiedererkennung | Tragfähigkeit | Alle 4 Bereiche | Keine Agentursprache | Summe |
|---|---|---|---|---|---|---|---|---|
| Strategy. Creativity. Technology. | 5 | 2 | 3 | 2 | 4 | 3 (Media fehlt) | 2 | 21 |
| Where strategy, creativity and technology meet. | 4 | 1 | 3 | 2 | 4 | 3 | 1 | 18 |
| Strategy. Media. Technology. Performance. | 3 | 2 | 3 | 2 | 3 | 3 (Studios fehlt) | 2 | 18 |
| Connecting strategy, creativity and technology. | 4 | 1 | 3 | 2 | 4 | 3 | 1 | 18 |
| Built to make an impact. | 3 | 2 | 3 | 3 | 4 | 4 | 3 | 22 |
| Boost what matters. | 3 | 3 | 5 | 4 | 4 | 4 | 4 | 27 |
| **Strategy, stories & systems.** | **5** | **4** | **4** | **5** | **5** | **5** | **4** | **32** |

> **Nachtrag 06.12.2026:** Der Inhaber hat stattdessen **«Engineering business growth.»** als Claim festgelegt, mit verbindlicher Hero-Subheadline. Details in docs/dachmarke/04-markenclaim.md. Die folgende Bewertung ist historisch.

**Ursprünglich vorgeschlagen: «Strategy, stories & systems.»** Die drei Wörter bilden die Bereiche ab, ohne sie aufzuzählen: Strategy (Marketing), Stories (Studios und Media), Systems (Technology). Der Claim legt sich auf keine Technologie, Dienstleistung oder Zielgruppe fest. Er ist kurz, durch die Alliteration einprägsam und bleibt gültig, wenn Formate oder Produkte dazukommen. «Boost what matters.» ist die Reservevariante, falls der Markenname stärker mitklingen soll.

### 2.3 Markenarchitektur

Dachmarke `performanceboost` (Schreibweise unverändert, ein Logo) → vier gleichwertige Geschäftsbereiche als beschreibende Untermarken: *performanceboost Marketing · Studios · Media · Technology*. Es sind keine eigenen Gesellschaften und keine eigenen Logos. Jeder Bereich hat ein Zeichen (`DivisionMark`) und eine Akzentfarbe, die nur zur Markierung dient:

| Bereich | Rolle | Akzent |
|---|---|---|
| Marketing | positioniert, kommuniziert, verbreitet, misst | #8F92FF (Markenviolett hell) |
| Studios | konzipiert und produziert Film, Video, Foto | #E9B27A (warm) |
| Media | recherchiert, prüft, publiziert, redaktionell unabhängig | #E4DED2 (Papier), Serifenschrift |
| Technology | baut CRM, Daten, Automatisierung, Software, KI | #6FD3C2 (kühl) |

### 2.4 Informationsarchitektur

Navigation (Mega-Menü, Header bleibt minimal): **Geschäftsbereiche** (Marketing, Studios, Media, Technology mit je 4–5 Einträgen) · **Arbeitsweise** · **Referenzen** · **Wissen** (MarTech-Wissen, Labor, Werkzeuge, Ratgeber, Skill-Factory) · **Unternehmen** (Über uns, Alle Leistungen, Lösungen nach Branche, Kontakt). AI Governance liegt unter Technology.

Bezeichnung «Geschäftsbereiche» statt «Leistungen»: Sie macht die Dachmarke verständlich und passt zu Media, das keine Leistungen im kommerziellen Sinn verkauft. «Alle Leistungen» bleibt als Übersicht (`/leistungen`) für Besucher, die nach einer Tätigkeit suchen.

Neue Sitemap (Auszug, 72 URLs):

```
/                         Startseite (Dachmarke)
/marketing                performanceboost Marketing          neu
/studios                  performanceboost Studios            neu
/media                    performanceboost Media              neu
/technology               performanceboost Technology         neu
/leistungen               Alle Leistungen nach Bereich        überarbeitet
/leistungen/<14 Slugs>    Leistungsseiten                     unverändert, Breadcrumb → Bereich
/leistungen/ki-im-unternehmen  AI Governance (Technology)      Breadcrumb → Technology
/ansatz                   Arbeitsweise                        überarbeitet
/referenzen /ueber-uns /kontakt                               überarbeitet
/loesungen/...            Branchen, Herausforderungen, Landingpages  unverändert
/ressourcen /martech /werkzeuge /labor /skills                unverändert
```

### 2.5 Zuordnung der bisherigen Leistungen

| Bisher | Neu | Umsetzung |
|---|---|---|
| Agentic Marketing (Bereichsseite) | Marketing, Teile Technology | 301 → /marketing; Agenten-Abschnitt und Einordnung übernommen |
| Agentic Sales (Bereichsseite) | Technology | 301 → /technology; Agenten-Abschnitt «Im Vertrieb» übernommen |
| Agentic Processes (Bereichsseite) | Technology | 301 → /technology; «In Abläufen», Einordnung, eigene Praxis, Systemdiagramm übernommen |
| Governance | Technology (AI Governance) | Seite bleibt, Breadcrumb und Querverweise auf Technology |
| growth-strategy, demand-generation, lead-generation, data-analytics | Marketing | Breadcrumb/CTA über `SERVICE_DIVISION` |
| ecommerce-performance, dtc-growth-acquisition, paid-social-ecommerce, customer-retention | Marketing (Onlineshops) | dito |
| marketing-automation | Technology, verlinkt in Marketing | dito |
| revenue-operations, sales-enablement | Technology | Titel «Revenue Operations (RevOps)» ohne «Agentic» |
| ai-automation, ki-agenten, martech-stack | Technology | Titel «KI-Agenten & agentische Workflows» |
| SEO und GEO, CRO, Landingpages, Personal Branding, Content Distribution, Go-to-Market | Marketing | Leistungen ohne eigene Seite (Bereichsseite, /leistungen) |
| Webentwicklung, Softwareentwicklung, eigene Werkzeuge | Technology | dito |
| Film, Video, Foto, Content Production | Studios | neu, ohne Unterseiten |
| Journalismus, Publishing | Media | neu, redaktionelle Grundsätze |

### 2.6 Startseite

Hero (Claim, Einordnung, CTA «Projekt besprechen», «Geschäftsbereiche entdecken», Grafik `DivisionMap` mit wechselnden Beispielprojekten) · Positionierung (Statement + zwei Absätze) · Vier Geschäftsbereiche (gleichwertige Karten) · Zusammenspiel (vier illustrative Beispiele, ausdrücklich keine Kundenprojekte) · Kundenstimmen (unverändert) · Arbeitsweise je Bereich · Unternehmen und Inhaber · FAQ (9 Fragen) · Abschluss-CTA für alle Bereiche. Entfernt: Herausforderungs-Kartenstapel, Vergleich AI First, Systemdiagramm (jetzt auf /technology), Stufen der Automatisierung (bleiben auf AI Governance). Der Problem-Finder bleibt als Link unter den Bereichskarten.

### 2.7 Bereichsseiten

Ein Bauplan (`src/views/DivisionView.tsx`), Inhalte aus `src/data/divisions.ts`, mit eigenen Schwerpunkten:

- **Marketing:** Leistungen in vier Gruppen (Strategie, Kampagnen, Conversion und Messung, Onlineshops), Einordnung «Gemessen wird oft nur bis zum Klick», KI im Marketing, vier Phasen, Branchen, Checks und Ratgeber.
- **Studios:** Haltung «Nicht jeder Film braucht ein Conversion-Ziel», Produktionsablauf in vier Schritten, Rechte-Hinweis, Abschnitt Arbeitsproben (ehrlich: Showreel folgt nach Freigaben), Bildrahmen-Anmutung im Hero.
- **Media:** Serifenschrift, redaktionelle Grundsätze (Orientierung am Schweizer Presserat, ausdrücklich keine Mitgliedschaft), Trennung Redaktion/Auftragskommunikation, Formate als «geplant», kein Service-Schema, eigener Abschluss (E-Mail für Redaktionelles, Formular nur für Aufträge).
- **Technology:** Systemdiagramm, Leistungen in vier Gruppen inkl. Software und eigene Produkte, «Regel, KI oder Agent», Einordnung «Was zuerst automatisiert wird», eigene Praxis, vier Phasen.

### 2.8 Conversion-Konzept

- Allgemeine Strecke (Startseite, Kontakt, Übersichten) fragt zuerst «Worum geht es?» und verzweigt: Marketing, Studios, Technology, mehrere Bereiche (`combined`), Sonstiges (`other`) oder **Redaktion/Interview/Medienanfrage**.
- Bereichsseiten starten direkt in der passenden Strecke (`marketing`, `studios`, `technology`, `media`).
- **Redaktionelle Anliegen werden nicht an n8n gesendet.** Sie enden mit einem Hinweis und einem E-Mail-Link (`EDITORIAL_ROUTE`). So entstehen keine Verkaufs-Leads im Cockpit.
- Media-Strecke: Themenvorschlag/Hinweis und Interview-/Medienanfrage → E-Mail; Corporate Publishing → `publishing`; Filmproduktion → `studios`.
- n8n, Payload und Tracking sind unverändert. Neue `qualification.flow`-Werte: `studios`, `technology`, `combined`, `other`, `publishing`. Die Titel bestehender Strecken sind unverändert, ausser `general`: «Potenzial besprechen» → «Gespräch anfragen» (GA4 `form_name`). Die frühere allgemeine Strecke bleibt als `potential` erhalten.

## 3. Weiterleitungen (public/_redirects)

| Von | Nach | Typ | Hinweis |
|---|---|---|---|
| /leistungen/marketing | /marketing | 301 | neu |
| /leistungen/sales | /technology | 301 | neu |
| /leistungen/prozesse | /technology | 301 | neu |
| /leistungen/wachstum-marketing | /marketing | 301 | Ziel geändert (vorher /leistungen/marketing), keine Kette |
| /leistungen/sales-revenue-operations | /technology | 301 | dito |
| /leistungen/technologie-automation | /technology | 301 | dito |
| /leistungen/strategie | /ansatz | 301 | unverändert |
| /film, /filmproduktion, /videoproduktion | /studios | 301 | neu |
| /redaktion, /journalismus | /media | 301 | neu |
| /tech | /technology | 301 | neu |

Ein Test prüft, dass alle Ziele indexierbar sind und keine Ketten entstehen (`src/lib/__tests__/serviceAreas.test.ts`).

## 4. Offene Entscheidungen und fehlende Inhalte

1. *(erledigt 06.12.: Claim «Engineering business growth.»)*
2. *(erledigt 06.12.: eigene Softwareprodukte werden auf der Website nicht namentlich genannt)*
3. **Studios-Angaben bestätigen:** Drehorte «ganze Schweiz und bei Bedarf Ausland», Fotos am selben Drehtag, Nutzungsrechte in der Offerte.
4. **Showreel und Arbeitsproben** mit Freigaben der Beteiligten (Abschnitt «Arbeitsproben» auf /studios ist vorbereitet).
5. **Werdegang Film/Medien** von Yathur Nathan für «Über uns» (heute nur Marketing und Technik im Ich-Text, der vom Inhaber stammt).
6. **Media:** erste Formate, Kanal, eigene Adresse (z. B. redaktion@), Impressum für journalistische Inhalte (verantwortliche Person), Korrekturhinweis-Seite, sobald publiziert wird.
7. **n8n (optional, Freigabe nötig):** Feld «Geschäftsbereich» im Cockpit aus `qualification.flow` ableiten.
8. **Unverändert offen aus früheren Sessions:** Cloudflare managed robots.txt sperrt KI-Crawler (Entscheid 6.11.: erlauben), `www`-Weiterleitung, PR #23 (Footer-Fix) mergen.

## 5. Bekannte Einschränkungen

- Studios und Media haben noch keine eigenen Unterseiten. Das Datenmodell (`offerings`, `outlook`) ist dafür vorbereitet, Routen für Arbeiten oder Artikel kommen erst mit echten Inhalten.
- Die Bereichszeichen sind einfache SVG-Motive, keine gestalteten Logos.
- Die Serifenschrift für Media kommt aus den Systemschriften (keine zusätzliche Webfont-Ladung) und sieht je nach Betriebssystem leicht anders aus.
- Lösungs- und Branchenseiten wurden inhaltlich nicht umgeschrieben. Sie gehören fachlich zu Marketing und Technology und verweisen weiterhin korrekt.

## 6. Nächste Schritte

1. Inhaber-Review der Texte auf der Vorschau, Freigabe Claim und offene Punkte 2–3.
2. Branch pushen → Cloudflare-Vorschau → Test auf iPhone/Safari → PR → Merge nach Freigabe.
3. Nach Go-live: Sitemap in der Search Console neu einreichen, Indexierung für /, /marketing, /studios, /media, /technology beantragen, Weiterleitungen live prüfen.
4. Studios: Showreel und 2–3 freigegebene Produktionen ergänzen (Asset-Bedarf in docs/dachmarke/02-studios.md). Media: erstes Format veröffentlichen.

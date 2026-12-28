# Lead-Management: Formulare, n8n-Workflow, Taxonomie

Stand: 06.12.2026 · Branch `feat/dachmarke-geschaeftsbereiche`
Status: **live seit 06.12.2026** (Website PR #24, n8n v4 `Jq3lZWYkUofCYcoV` aktiv auf dem Pfad `contact-v3`, v3 `0TjAQdx4l3mD9dKT` deaktiviert, Version `9db70460`). Aktivierung nach Abschnitt 11, Abnahmetest siehe Abschnitt 10.

Ersetzt den Payload-Vertrag in `docs/lead-payload-v3.md` nicht. Schema 4.0 ergänzt ihn nur um zusätzliche Felder.

---

## 1. Bestandsaufnahme

### Formulare

| Formular | formId | Wo | Ziel |
|---|---|---|---|
| Anfrage-Strecke (`LeadFunnel`) | `qualifier` | Overlay auf allen Seiten, eingebettet auf `/kontakt` und auf den Leistungsseiten | n8n `contact-v3` |
| Finanzformular (`FinanceLeadForm`) | `finance` | Finanz-Landingpages unter `/loesungen/…` | n8n `contact-v3` |
| Kontaktformular (`ContactForm`) | `contact` | nirgends eingebunden (Altbestand) | n8n `contact-v3` |
| Redaktionelle Anliegen in der Media-Strecke | – | `/media/*` | Nur E-Mail mit vorausgefülltem Betreff. Geht nicht an n8n und nicht ins Cockpit. |

Alle Formulare senden `text/plain` mit JSON an `https://n8n.performanceboost.ch/webhook/performanceboost/contact-v3`. Die Endpoint-URL ist öffentlich, im Frontend stehen weder Secrets noch Schlüssel.

### Bisheriger Workflow v3 (seit 06.12.2026 deaktiviert, Rückfallebene)

- **«Kontaktformular | performanceboost.ch | v3 (contact-v3)»**: ID `0TjAQdx4l3mD9dKT`, inaktiv, unverändert
- Ablauf: Webhook → Parse & Validate → Route (invalid/spam/ok) → Qualifizierung → Backup in der Data Table `website_leads` → Antwort 200 → Cockpit-Formulareingang (`erp.performanceboost.ch`, Idempotency-Key = Lead-ID) → interne Mail an hallo@ → Status
- Was v3 fehlt:
  - Zuordnung zu Geschäftsbereich und Leistung
  - Eingangsbestätigung an die anfragende Person
  - eine Submission-ID aus dem Browser; deshalb erzeugt ein Doppelklick oder ein Browser-Retry zwei Leads
  - Testschutz: v3 kennt keine Testumgebung, jeder Testlauf erzeugt einen echten Cockpit-Lead und eine Mail

---

## 2. Zielarchitektur

```
Browser (LeadFunnel / FinanceLeadForm)
  │  v3-Felder + Envelope 4.0 {schemaVersion, submissionId, classification, source}
  ▼
n8n «Lead-Intake | performanceboost.ch | v4»
  1 Inbound          Parse & Validate → Route Result (invalid 400 / spam 200 still / ok)
                     Validierung, Schema-Prüfung, Spam, Klassifizierung gegen die Taxonomie
  2 Lead Processing  Qualifizierung → Find Submission → Duplicate Check → Store Lead Row → Respond 200
                     Idempotenz über submission_id, Backup vor jedem externen Aufruf
  3 Cockpit          ERP Payload → Cockpit live? → ERP Formulareingang (live) | ERP Dry-Run (test) → ERP Outcome
  4 Mails            Build Mails (eine Vorlage) → Mails live? → Notify hallo@ → Bestätigung senden? → Confirm Requester
                                                              | Mail Dry-Run (test)
  5 Status           Finalize Status → Update Lead Status (processed | partially_processed | failed)
```

In n8n sind die Module als Gruppen angelegt (Gruppen 2, 3 und 5). Die Gruppen 1 und 4 lassen sich nicht bilden, weil n8n nur Gruppen mit genau einem Eingang und einem Ausgang zulässt. Das CRM ist ausschliesslich das bestehende Cockpit, über dessen Formulareingang. Es gibt keine neuen CRM-Properties, Pipelines oder Lifecycle-Stages.

---

## 3. Taxonomie

- **Quelle:** `src/data/leadTaxonomy.ts`, abgeleitet aus den Daten der Leistungsseiten (`services.ts`, `serviceAreas.ts`, `studioServices.ts`, `mediaServices.ts`, `personalBranding.ts`). Nichts wird doppelt gepflegt.
- **Maschinenlesbar:** `public/lead-taxonomy.json` wird bei jedem Build neu erzeugt. Ein Test prüft, ob die Datei aktuell ist.
- **n8n:** Der Node «Parse & Validate» enthält einen Snapshot der Taxonomie (`const TAXONOMY = …`). `npm run taxonomy -- --n8n` gibt die Zeile aus. Wenn eine Leistungsseite neu dazukommt oder umbenannt wird, muss die Zeile dort ersetzt werden. Bis dahin werden unbekannte IDs nicht verworfen: Sie fallen auf den Geschäftsbereich zurück und werden mit «[PRÜFEN]» markiert. Am 28.12.2026 war der Snapshot identisch mit der Website (24 Leistungen, inkl. `dokumentarische-unternehmensfilme`).

**Geschäftsbereiche (`division_id`):** `marketing` Marketing · `studios` Studios · `media` Media · `technology` Technology · `general` Allgemein

**Anfragetypen (`inquiry_type`):** `project_inquiry` Projektanfrage · `consultation` Beratungsanfrage · `general_inquiry` Allgemeine Anfrage

**Leistungen (`service_id` = Slug der Leistungsseite):**

| service_id | Leistung | Bereich | Seite | Typ |
|---|---|---|---|---|
| `growth-strategy` | KI-gestützte Marketing- & Wachstumsstrategie | marketing | /leistungen/growth-strategy | project_inquiry |
| `demand-generation` | Performance Marketing mit KI-Agenten | marketing | /leistungen/demand-generation | project_inquiry |
| `lead-generation` | KI-gestützte Lead-Generierung & GEO | marketing | /leistungen/lead-generation | project_inquiry |
| `marketing-automation` | KI-gestütztes CRM & Marketing Automation | technology | /leistungen/marketing-automation | project_inquiry |
| `sales-enablement` | Sales Enablement mit KI-Recherche | technology | /leistungen/sales-enablement | project_inquiry |
| `revenue-operations` | Revenue Operations (RevOps) | technology | /leistungen/revenue-operations | project_inquiry |
| `ai-automation` | KI-Enablement: Einführung & Schulung | technology | /leistungen/ai-automation | project_inquiry |
| `ki-agenten` | KI-Agenten & agentische Workflows | technology | /leistungen/ki-agenten | project_inquiry |
| `martech-stack` | KI-fähiger MarTech-Stack | technology | /leistungen/martech-stack | project_inquiry |
| `data-analytics` | Tracking, Attribution & Reporting | marketing | /leistungen/data-analytics | project_inquiry |
| `ecommerce-performance` | E-Commerce Performance | marketing | /leistungen/ecommerce-performance | project_inquiry |
| `dtc-growth-acquisition` | Kundengewinnung für Online-Marken (D2C) | marketing | /leistungen/dtc-growth-acquisition | project_inquiry |
| `customer-retention` | Kundenbindung & Wiederkäufe | marketing | /leistungen/customer-retention | project_inquiry |
| `paid-social-ecommerce` | Meta & TikTok Ads für Online-Shops | marketing | /leistungen/paid-social-ecommerce | project_inquiry |
| `ki-im-unternehmen` | AI Governance | technology | /leistungen/ki-im-unternehmen | consultation |
| `corporate-brand-films` | Corporate & Brand Films | studios | /studios/corporate-brand-films | project_inquiry |
| `dokumentarische-unternehmensfilme` | Documentaries & Interviews | studios | /studios/dokumentarische-unternehmensfilme | project_inquiry |
| `commercials-produktvideos` | Commercials & Produktvideos | studios | /studios/commercials-produktvideos | project_inquiry |
| `employer-branding-recruiting` | Employer Branding & Recruiting | studios | /studios/employer-branding-recruiting | project_inquiry |
| `fotografie-social-content` | Fotografie & Social Content | studios | /studios/fotografie-social-content | project_inquiry |
| `personal-branding` | Personal Branding & Thought Leadership | media | /media/personal-branding | project_inquiry |
| `recherche-redaktion` | Recherche & Redaktion | media | /media/recherche-redaktion | project_inquiry |
| `reportagen-dokumentationen` | Reportagen & Dokumentationen | media | /media/reportagen-dokumentationen | project_inquiry |
| `publishing` | Publishing & Medienformate | media | /media/publishing | project_inquiry |

Podcasts sind keine Leistung und nicht auswählbar. Ein internes Softwareprodukt ist nicht Teil der Taxonomie.

### Zuordnungsregeln

Priorität, im Browser (`classifyLead`) und in n8n gleich:

1. **Leistungsseite** (`basis = service_page`): Der Pfad bestimmt Leistung und Bereich eindeutig. Was der Browser als `service_id` mitschickt, überschreibt die Seite nie.
2. **Wahl in der Strecke** (`user_choice`): Auf Seiten ohne eigene Leistung, z. B. `/kontakt` oder die Bereichsseiten, bestimmt die gewählte Strecke den Bereich und gegebenenfalls die Leistung. Beispiele: Personal Branding → media/personal-branding, Strategie → marketing/growth-strategy.
3. **Bereich der Seite** (`division_page`):
   - `/marketing`, `/studios`, `/media`, `/technology`
   - Lösungsseiten → marketing; Ausnahmen: Prozessautomatisierung und Vertrieb → technology
   - MarTech, Werkzeuge und Labor → technology
4. **Fallback** (`fallback`): `general`. Für alte Payloads ohne Schema in n8n `legacy_v3`, die Zuordnung kommt dann aus dem Pfad.

Anfragen über mehrere Bereiche haben `division_id = general` und `additional_divisions = [marketing, studios, …]`.

**Serverseitige Prüfung in n8n:**
- Unbekannte `service_id` oder `division_id` werden verworfen.
- Stimmt die Leistung nicht mit der Seite überein, gilt die Seite.
- Der Bereich wird an die Leistung angepasst.
- Ungültige `inquiry_type` werden neu abgeleitet.
- `additional_divisions` wird gefiltert.
- Jede Korrektur steht in `classification_warning`, die Mail bekommt den Präfix «[PRÜFEN]».

---

## 4. Payload-Schema 4.0

Additiv zu v3. Alle v3-Felder bleiben unverändert, siehe `docs/lead-payload-v3.md`. Neu dazu kommt:

```json
{
  "schemaVersion": "4.0",
  "submissionId": "3f0c…-uuid",
  "classification": {
    "division_id": "media", "division_label": "Media",
    "service_id": "personal-branding", "service_label": "Personal Branding & Thought Leadership",
    "inquiry_type": "project_inquiry", "additional_divisions": [],
    "page_division_id": "media", "page_service_id": "personal-branding", "basis": "service_page"
  },
  "source": {
    "channel": "website", "domain": "performanceboost.ch", "page_path": "/media/personal-branding",
    "page_title": "…", "referrer": null, "form_id": "qualifier", "form_type": "qualifier", "language": "de-CH"
  }
}
```

- **submissionId:** wird einmal pro Formularinstanz erzeugt (`crypto.randomUUID`) und bei einer Wiederholung beibehalten. Beim Finanzformular wird sie nach einem erfolgreichen Versand neu erzeugt. n8n akzeptiert `[A-Za-z0-9-]{8,64}`. Fehlt sie (v3-Client), erzeugt n8n `v3-…`.
- **schemaVersion:** fehlt sie, wird der Payload als v3 behandelt. `4.0` wird unterstützt, jede andere Version beantwortet n8n mit 400 `schemaVersion`.
- **Kompatibilität:**
  - Der produktive v3-Workflow ignoriert die neuen Felder. Die Website kann deshalb vor dem Workflow deployt werden.
  - Der v4-Workflow verarbeitet auch reine v3-Payloads (getestet).
- **Keine neuen Personendaten.** Ein Feld `is_test` aus dem Browser wird ignoriert.

Antworten von v4:

| Fall | HTTP | Body |
|---|---|---|
| angenommen | 200 | `{success:true, accepted:true, leadId, submissionId}` |
| bereits verarbeitet (gleiche submissionId) | 200 | `{success:true, duplicate:true, leadId, submissionId}` |
| ungültig | 400 | `{success:false, error:"validation", fields:[…]}` |
| Spam | 200 | `{success:true}` (still, nichts gespeichert) |
| Speicherfehler | 500 | `{success:false, error:"storage"}` |

---

## 5. Routing-Matrix

Es gibt heute ein Postfach, hallo@performanceboost.ch, und keine bestätigten Zuständigkeiten pro Bereich. Das Routing unterscheidet deshalb nur Betreff, Markierung und Bestätigungstext, nicht den Empfänger. Neue Empfänger oder Zuständigkeiten sind ein offener Entscheid (§ 13).

| Bereich | Leistung | Intern an | Betreff intern | Bestätigung, Betreff |
|---|---|---|---|---|
| media | personal-branding | hallo@ | `[performanceboost Media] Neue Anfrage – Personal Branding & Thought Leadership` | Vielen Dank für Ihre Personal-Branding-Anfrage |
| media | andere | hallo@ | `[performanceboost Media] Neue Anfrage – <Leistung>` | Vielen Dank für Ihre Anfrage an performanceboost Media |
| studios | alle | hallo@ | `[performanceboost Studios] Neue Anfrage – <Leistung>` | Vielen Dank für Ihre Produktionsanfrage |
| marketing | alle | hallo@ | `[performanceboost Marketing] Neue Anfrage – <Leistung bzw. Projektanfrage>` | Vielen Dank für Ihre Anfrage |
| technology | alle | hallo@ | `[performanceboost Technology] Neue Anfrage – <Leistung bzw. Anfragetyp>` | Vielen Dank für Ihre Anfrage |
| general | – | hallo@ | `[performanceboost] Neue Anfrage – <Anfragetyp>` | Vielen Dank für Ihre Anfrage |

Präfixe im internen Betreff:
- `[TEST]` bei Testanfragen
- `[COCKPIT FEHLER]` wenn das Cockpit nicht erreicht wurde
- `[PRÜFEN]` wenn die Zuordnung korrigiert wurde
- Segment-Präfixe aus v3, z. B. `[Leerstand-Check · Priorität hoch]`

Redaktionelle Anliegen (Themenvorschläge, Medienanfragen) laufen weiterhin per E-Mail und nicht über das Formular.

---

## 6. E-Mail-Vorlagen

Beide Mails werden im Node «Build Mails» aus einer Vorlage mit Textbausteinen pro Bereich und Leistung gebaut. Jede Nutzereingabe wird HTML-escaped. Der Betreff ist einzeilig, Steuerzeichen und Zeilenumbrüche werden schon in «Parse & Validate» entfernt.

**Interne Benachrichtigung** an hallo@, Reply-To = anfragende Person, mit diesen Abschnitten:
- Status-Banner: Cockpit gespeichert, Testlauf oder Fehler
- Hinweis «Zuordnung prüfen», falls die Zuordnung korrigiert wurde
- Anfrage: Bereich, Leistung, Typ, weitere Bereiche, Zuordnungsbasis, Eingang, Lead- und Submission-ID
- Kontakt
- Projekt: Nachricht und Antworten der Strecke
- Herkunft: Seite, Formular, UTM, First und Last Touch
- System

**Eingangsbestätigung** an die anfragende Person, transaktional, Text und HTML:

```
Guten Tag <Vorname> <Nachname>

Vielen Dank für Ihre Anfrage und Ihr Interesse an <Leistung> von performanceboost <Bereich>.

Ihre Nachricht ist bei uns eingegangen. Wir werden Ihre Angaben prüfen und uns persönlich bei Ihnen melden,
um <bereichsspezifischer Satz> zu besprechen.

Ihre Referenz: <Lead-ID>

Freundliche Grüsse
performanceboost
Engineering business growth.

performanceboost · Patschär 4 · 7306 Fläsch · performanceboost.ch
Diese E-Mail bestätigt den Eingang Ihrer Anfrage. Sie werden dadurch nicht in einen Newsletter aufgenommen.
```

Wann die Bestätigung **nicht** versendet wird:
- bei ENV ≠ production
- bei Testanfragen
- bei ungültiger Adresse
- bei Spam und Dubletten

Die Bestätigung enthält weder Werbung noch Links ausser zur Website, nennt keine Mitarbeitenden und keine Antwortfrist.

---

## 7. Tracking

- **Events:** `form_start`, `form_step_complete`, `form_submit`, `generate_lead`, `form_error`. Es gibt genau ein `generate_lead`, und zwar erst, wenn n8n bestätigt (`success === true`).
- **Neue Parameter** an allen Formular-Events: `division_id`, `service_id`, `inquiry_type`. Es sind nur IDs, keine Namen, E-Mails, Telefonnummern oder Nachrichten (geprüft in `leadTaxonomy.test.ts`).
- **Dublette:** Antwortet n8n auf eine wiederholte Submission-ID mit `duplicate:true`, löst das ebenfalls `generate_lead` aus. Das ist gewollt: Ging die erste Antwort im Netz verloren, wurde der Lead sonst nie gezählt. Ein Doppelklick ist im Formular gesperrt, weil der Button während des Versands deaktiviert ist.
- **GTM (umgesetzt 06.12.2026, Containerversion 9):** Variablen `DLV - division_id`, `DLV - service_id` und `DLV - inquiry_type`. Die Parameter gehen mit an generate_lead, form_start, form_step_complete, form_submit und form_error. Rollback: Version 8 wieder veröffentlichen.
- **GA4 (umgesetzt 06.12.2026):** benutzerdefinierte Dimensionen auf Ereignisebene «Geschäftsbereich» (`division_id`), «Leistung» (`service_id`) und «Anfragetyp» (`inquiry_type`). Conversion-Aktionen und Werbekonten sind unverändert.

---

## 8. Sicherheit und Datenschutz

| Thema | Befund | Massnahme |
|---|---|---|
| Secrets im Frontend | keine; die Webhook-URL ist öffentlich | unverändert |
| Webhook ohne Authentifizierung | Wer will, kann direkt an n8n posten (auch heute bei v3) | serverseitige Validierung und Klassifizierung, Längenlimits, 100-KB-Limit, Spamregeln. **Empfehlung:** Worker-Proxy (Abschnitt 13, Punkt 3) |
| Manipulation der Zuordnung | Hidden Fields sind frei änderbar | n8n prüft gegen die Taxonomie, die Seite schlägt die Browserangabe (Test 3) |
| Header-Injection | Zeilenumbrüche in Betreff oder Reply-To | Steuerzeichen werden entfernt, einzeilige Felder, Betreff mit `oneLine` |
| HTML/Script in Mails | Nachricht mit Markup | alles escaped |
| CORS | Origin-Liste: performanceboost.ch, localhost:3000, localhost:4173 | unbekannte Origins erhalten den Header für performanceboost.ch |
| Testschutz | v3 kennt keinen Test | `is_test` wird nur serverseitig bestimmt: ENV ≠ production, `@example.com`/`@example.org` oder Nachname `Claude-QA`. In der Testversion laufen Cockpit und Mails nur als Dry-Run, Daten landen in einer eigenen Tabelle. |
| Rate Limiting | keins | **Empfehlung:** Cloudflare-WAF-Regel auf `n8n.performanceboost.ch/webhook/performanceboost/*`, z. B. 10 POST pro Minute und IP (Freigabe nötig) |
| Aufbewahrung | n8n speichert alle Ausführungsdaten inkl. Personendaten, `website_leads` unbefristet | globale Aufbewahrung nicht geändert. **Empfehlung:** Ausführungsdaten nach 30 Tagen löschen, `website_leads` nach 24 Monaten (Entscheid nötig) |
| Bestätigungsmail | transaktional, keine Einwilligung nötig | keine Newsletter-Anmeldung, im Text erwähnt |

---

## 9. Idempotenz, Fehler, Status

- **Idempotenz:**
  - `Find Submission` sucht die `submission_id` in der Tabelle. Ist sie schon vorhanden, antwortet n8n mit 200 duplicate und tut sonst nichts.
  - Im Cockpit ist der Idempotency-Key die Submission-ID (in v3 war es die Lead-ID).
  - Eine neue Anfrage derselben Person hat eine neue Submission-ID und gilt nicht als Dublette.
- **Backup zuerst:** Die Zeile wird gespeichert, bevor das Cockpit oder ein Mailserver aufgerufen wird. Scheitert das Speichern, antwortet n8n mit 500, und das Formular zeigt einen Fehler mit dem E-Mail-Weg.
- **Fehlerausgänge** (`continueErrorOutput`):
  - Store Lead Row → Respond 500
  - ERP Formulareingang → ERP Outcome (`erp_failed`, Mail mit [COCKPIT FEHLER])
  - Notify → weiter zur Bestätigung
  - Confirm → Finalize
- **Status in der Tabelle:**
  - `status`: received → processed | partially_processed | failed
  - `crm_status`: erp_ok | erp_failed | erp_dry_run
  - `email_status` und `confirmation_status`: sent | failed | skipped | dry_run
  - Fehlertext in `crm_error`
- **Error-Workflow:** `VsFnnKk2DWxMlqep` (wie v3). Timeout 120 s, Zeitzone Europe/Zurich.

---

## 10. Tests

### Website
- `npx vitest run`: 58/58 grün, davon neu `src/lib/__tests__/leadTaxonomy.test.ts`. Geprüft werden:
  - eindeutige IDs
  - jede Leistungsseite in der Taxonomie
  - die Prioritäten der Zuordnung
  - kombinierte Anfragen
  - alle Strecken klassifizierbar
  - Envelope ohne Personendaten
  - `lead-taxonomy.json` aktuell
- `npm run lint` (tsc) sauber; `npm run build` mit 83 vorgerenderten Seiten

### n8n-Testversion

Manuelle Ausführung, Webhook gepinnt. Cockpit und Mails laufen bei ENV=test als Dry-Run, Daten in `website_leads_v4_test`. Es wurde nichts versendet und nichts ins Cockpit geschrieben.

| # | Fall | Erwartung | Ergebnis | Ausführung |
|---|---|---|---|---|
| 1 | Personal-Branding-Seite, Schema 4.0 | media/personal-branding, Betreff nach Vorgabe, Bestätigung «Personal-Branding-Anfrage», gespeichert, processed | ✓ | 111066 |
| 2 | gleiche submissionId erneut | 200 duplicate mit ursprünglicher Lead-ID, keine neue Zeile | ✓ | 111068 |
| 3 | manipuliert: Studios-Seite, `service_id=personal-branding`, `division_id=hacker`, ungültiger Typ, Zeilenumbruch + `Bcc:` im Firmennamen, `<script>` in der Nachricht, `is_test=false`, fremde Origin | Seite gilt (studios/corporate-brand-films), Warnung + [PRÜFEN], `evil` verworfen, Zeilenumbruch entfernt, Script escaped, trotzdem Test, CORS-Fallback | ✓ | 111069 |
| 4 | leerer Vorname, ungültige E-Mail | 400 `[firstName, email]`, nichts gespeichert | ✓ | 111071 |
| 5 | Honeypot gefüllt | 200 still, spamReason honeypot, nichts gespeichert | ✓ | 111072 |
| 6 | v3-Payload ohne Schema von `/leistungen/ki-agenten` | technology/ki-agenten über den Pfad, basis legacy_v3, Submission-ID `v3-…` | ✓ | 111073 |
| 7 | `schemaVersion 9.9` | 400 `[schemaVersion]` | ✓ | 111074 |
| 8 | kombinierte Anfrage von `/kontakt` | general + marketing, studios, technology | ✓ | 111075 |

Die Tabelle `website_leads_v4_test` enthält danach genau 4 Zeilen (Tests 1, 3, 6, 8), alle `is_test = true`, mit synthetischen Adressen unter `example.com`.

**Abnahmetest live (06.12.2026, Ausführung 111086):** POST an `contact-v4` mit `@example.com`. Antwort 200 nach 0,2 s; Cockpit-Eingang PROCESSED; interne Mail an hallo@ zugestellt; Bestätigung bei der Testadresse übersprungen; Status processed. Die Wiederholung mit derselben Submission-ID ergab `duplicate:true`. Nach der Umschaltung beantwortet `contact-v3` eine ungültige Schema-Version mit 400 `schemaVersion`, also läuft der Pfad über v4.

**Nicht live getestet:** Versand der Eingangsbestätigung an eine echte Adresse und die Fehlerausgänge bei echtem Cockpit- oder SMTP-Ausfall. Beim ersten echten Lead `confirmation_status` in `website_leads` prüfen.

---

## 11. Aktivierung (erledigt am 06.12.2026, freigegeben durch den Inhaber)

Variante A, empfohlen: v4 übernimmt den Pfad `contact-v3`. Die Website muss dafür nicht geändert werden.

1. **Tabelle:** In der produktiven Data Table `website_leads` diese Spalten ergänzen:
   - `submission_id`, `confirmation_status`, `schema_version`
   - `division_id`, `division_label`, `service_id`, `service_label`
   - `inquiry_type`, `additional_divisions`
   - `page_division_id`, `page_service_id`
   - `classification_basis`, `classification_warning`

   Alle Spalten sind Text, die bestehenden Zeilen bleiben unberührt.
2. **v4 umstellen:**
   - In «Parse & Validate» `const ENV = 'production'` setzen.
   - In «Find Submission», «Store Lead Row» und «Update Lead Status» die Tabelle `website_leads` wählen.
   - Den Webhook-Pfad zuerst auf `performanceboost/contact-v4` setzen, noch nicht auf v3.
   - Den Workflow umbenennen (ohne «TEST»).
3. **v4 aktivieren** auf dem eigenen Pfad `contact-v4`. v3 bleibt aktiv und bedient weiterhin die Website.
4. **Abnahmetest:** Ein POST an `contact-v4` mit einer Adresse unter `@example.com` (zählt als Test):
   - Die interne Mail kommt mit [TEST] an hallo@.
   - Es geht keine Bestätigung raus.
   - Im Cockpit entsteht ein Lead mit `isTest`, den man danach verwirft.

   Danach ein zweiter POST an eine eigene, echte Adresse mit dem Nachnamen `Claude-QA`.

   Die Bestätigung lässt sich nur mit einer Nicht-Testadresse prüfen. Dafür einmalig eine eigene Adresse verwenden und den Cockpit-Lead danach verwerfen.
5. **Umschalten:**
   - Eine der beiden Wege:
     - v3 deaktivieren und den Pfad in v4 auf `performanceboost/contact-v3` setzen (ein Schritt, keine Website-Änderung), oder
     - `CONTACT_WEBHOOK_URL` im Frontend auf `contact-v4` ändern und deployen.
   - Danach 48 h lang die Tabelle `website_leads` beobachten: Status und `classification_warning`.
6. **GTM** (separate Freigabe): Variablen und Dimensionen aus Abschnitt 7 anlegen, im Vorschaumodus testen und erst dann veröffentlichen.

Die Website (Envelope 4.0) kann vor oder nach dem Workflow deployt werden, die Reihenfolge ist egal.

## 12. Rollback

- **Workflow:** zuerst v4 (`Jq3lZWYkUofCYcoV`) deaktivieren (beide nutzen den Pfad `contact-v3`), dann v3 (`0TjAQdx4l3mD9dKT`) aktivieren. Ist v3 verändert worden, über die n8n-Versionshistorie auf Version `9db70460` zurücksetzen. Das ist der unveränderte Stand vom 06.12.
- **Website:** Die Envelope-Felder sind additiv. Ein Rollback ist nicht nötig, weil v3 sie ignoriert. Notfalls den Commit zurücknehmen.
- **Tabelle:** Die neuen Spalten stören v3 nicht. Sie können bleiben.

**Backup-Status:**
- Der produktive Workflow ist unverändert. Sein Stand ist in der n8n-Versionshistorie (Version `9db70460`) gesichert und über n8n wiederherstellbar.
- Die Testversion hat eine eigene Historie mit vier Versionen: Gerüst, Fehlerpfade, Code, Betreff.

## 13. Offene Entscheidungen

1. Freigabe der Aktivierung nach Abschnitt 11, inklusive Abnahmetest mit echtem Cockpit-Lead.
2. Eigene Empfänger pro Bereich, z. B. für Media oder Studios. Heute geht alles an hallo@.
3. Worker-Proxy: Der Browser postet an `/api/lead` auf performanceboost.ch. Der Cloudflare Worker prüft dort Origin und Rate-Limit und leitet mit einem geheimen Header an n8n weiter. Den Header prüft n8n mit Header-Auth. Der Webhook ist dann nicht mehr öffentlich nutzbar. Dafür braucht es ein Secret im Worker und ein Website-Deployment.
4. Aufbewahrungsfristen für Ausführungsdaten und `website_leads` (siehe Abschnitt 8).
5. ~~GTM-Erweiterung nach Abschnitt 7~~: erledigt am 06.12.2026.
6. Felder für Bereich und Leistung im Cockpit-Formulareingang. Heute stehen sie als Kopfblock in der Nachricht. Neue CRM-Felder nur mit Freigabe.
7. Testdaten löschen: 4 Zeilen in `website_leads_v4_test` (oder die Tabelle archivieren), Abnahmezeile `L20261206-fcl7a1nd4io` in `website_leads` und den zugehörigen Test-Lead im Cockpit (QA Abnahme AG, example.com).

## 14. Geänderte Dateien und Nodes

**Website (Branch `feat/dachmarke-geschaeftsbereiche`, nicht committet):**
- neu:
  - `src/data/leadTaxonomy.ts`
  - `src/lib/leadEnvelope.ts`
  - `scripts/generate-lead-taxonomy.ts`
  - `public/lead-taxonomy.json`
  - `src/lib/__tests__/leadTaxonomy.test.ts`
  - dieses Dokument
- geändert:
  - `src/components/LeadFunnel.tsx`: Submission-ID pro Instanz, Envelope im Payload, Klassifizierung im Tracking
  - `src/components/FinanceLeadForm.tsx`: dasselbe; neue Submission-ID nach Erfolg
  - `package.json`: Script `taxonomy`, im Build enthalten

**n8n:**
- neu: Workflow «Lead-Intake | performanceboost.ch | v4», ID `Jq3lZWYkUofCYcoV`, aktiv auf `contact-v3`, ENV `production`, Tabelle `website_leads`, 27 Nodes
- neu: Data Table `website_leads_v4_test`, ID `xOpjrkBJTnJLjnmT`
- **Nodes gegenüber v3 neu:**
  - Find Submission
  - Duplicate Check
  - Bereits verarbeitet?
  - Respond 200 Duplicate
  - Respond 500 Storage
  - Cockpit live?
  - ERP Dry-Run (Test)
  - Build Mails
  - Mails live?
  - Bestätigung senden?
  - Confirm Requester
  - Mail Dry-Run (Test)
- **Nodes gegenüber v3 geändert:**
  - Parse & Validate: Schema, Submission-ID, Klassifizierung, Testschutz, Links-Spam, Steuerzeichen
  - Qualifizierung: Antworten als Liste
  - ERP Payload: Kopfblock mit der Klassifizierung, Idempotency-Key = Submission-ID
  - ERP Outcome: Dry-Run-Status
  - Notify hallo@: Betreff und HTML aus «Build Mails»
  - Finalize Status: Bestätigungsstatus
  - Update Lead Status: neue Spalten
- **Geändert bei der Aktivierung:** Tabelle `website_leads` um 13 Textspalten erweitert (§ 11, Schritt 1), v3 deaktiviert.
- **Unverändert:** Workflow v3 selbst, Cockpit-Konfiguration, GTM, Credentials

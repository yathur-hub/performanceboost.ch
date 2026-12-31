# QA-Report

Stand: 31.12.2026 · geprüft am lokalen Produktions-Build mit Chromium (Playwright). Webhook abgefangen, GTM blockiert. Es wurde keine echte Anfrage gesendet.

## Ergebnisse

| Bereich | Umfang | Ergebnis |
|---|---|---|
| Typen, Tests, Build | `tsc`, 75 Tests (9 neu), 87 vorgerenderte Seiten | fehlerfrei |
| Alle Seiten | 87 Seiten bei 375, 768 und 1440 px: Status, eine H1, Canonical, Description, Überlauf, Konsolenfehler, «ß» | keine Befunde |
| Interne Links | 92 Ziele inkl. Sprungmarken | keine defekten |
| Titel | alle Seiten | keine doppelten |
| Menü | 1440 und 375 px: Öffnen, Aufklappen, Escape, Fokus zurück, Seitenwechsel, Sprungmarken im Direktaufruf | funktioniert |
| Formulare | 6 Wege: Zusammenarbeit (2 Seiten), allgemeine Strecke (Film, Wachstum), Marketing, Performance-Analyse | alle bis zum Absenden, Zuordnung korrekt |
| Interaktion | Operating Model mit Pfeiltasten, Hero-Grafik, Problem-Finder | funktioniert |
| Barrierefreiheit | axe (WCAG 2.2 AA) auf 12 Seiten, 1440 und 375 px | nach Korrektur keine Verstösse |
| Vergleich mit `main` | Title, Description, Canonical, H1, noindex, GTM auf allen bestehenden Seiten | nur die geplanten Änderungen |

## Leistung der Startseite

Gedrosselt (CPU 4×, 1.6 Mbit/s), je drei Messungen:

| | vorher | nachher |
|---|---|---|
| LCP 390 px | 1.73–1.77 s | 1.78–1.82 s |
| LCP 1440 px | 1.76–1.77 s | 1.78–1.80 s |
| CLS 390 px | 0.21 | 0.01 |
| CLS 1440 px | 0.20 | 0 |
| JavaScript gesamt (gzip) | 428 KB | 445 KB |

## Gefundene und behobene Punkte

- Footer sprang beim Laden (bestand schon vorher)
- Klickflächen der Kundenstimmen-Punkte zu klein (bestand schon vorher)
- Fortschrittsbalken ohne Namen für Screenreader (bestand schon vorher)
- Unterlänge des «g» im Hero abgeschnitten
- Zu schwacher Kontrast in der Agentur-Spalte des Vergleichs
- Zu lange Metadaten auf den beiden neuen Seiten

## Review aus Sicht einer Geschäftsleitung

| Frage | Beurteilung |
|---|---|
| In Sekunden klar, was performanceboost ist? | Ja, die Kategorie steht direkt unter dem Claim. |
| Unterschied zur Agentur? | Ja, Vergleich auf `/wachstumsabteilung` und FAQ auf der Startseite. |
| Welche Probleme werden gelöst? | Ja, sechs typische Situationen folgen direkt auf den Hero. |
| Wie läuft die langfristige Zusammenarbeit? | Ja, Verantwortlichkeiten, Steuerung und Ablauf sind beschrieben. |
| Einzelne Leistungen weiterhin buchbar? | Ja, auf Startseite, Leistungsseiten und im Formular genannt. |
| Stützen die Referenzen die Positionierung? | Teilweise. Sie belegen Breite und Zusammenarbeit, enthalten aber keine Zahlen. Siehe 04. |
| Ambitioniert, ohne Kapazität zu überzeichnen? | Ja, die FAQ «Wer arbeitet konkret für uns?» antwortet offen. |

Daraus angepasst: «Die meisten Unternehmen» wurde zu «Viele Unternehmen», weil es keinen Beleg gibt. «Alles entsteht bei Ihnen» wurde zu «Alles bleibt nachvollziehbar». Die Kompetenzen heissen «Vier Kompetenzen, eine Verantwortung».

## Offen

- Safari und echte Geräte (iPhone, Android) sind nicht geprüft.
- Der Empfang der neuen Formularstrecke im produktiven System ist nicht geprüft.
- Einzelleistungen liegen im Menü einen Klick tiefer als vorher.
- Nach einer Veröffentlichung: Sitemap in der Search Console neu einreichen.

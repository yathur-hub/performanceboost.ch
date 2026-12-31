# Positionierung «Externe Wachstumsabteilung»

Stand: 31.12.2026 · Branch `feat/wachstumsabteilung` · lokal umgesetzt, nicht veröffentlicht

## 1. Analyse der bisherigen Positionierung

| Beobachtung | Folge für eine Geschäftsleitung |
|---|---|
| Die Startseite erklärte vier Geschäftsbereiche und ihre Zusammenarbeit. | Der Besuch beginnt mit der Organisation von performanceboost statt mit der eigenen Situation. |
| Die Hero-Subheadline verband Marketing, Vertrieb, Technologie und Umsetzung. | Richtig, aber ohne Kategorie. Naheliegend ist die Einordnung als Agentur. |
| Das Menü listete rund zwanzig Einzelleistungen. | Der Eindruck eines Anbieters einzelner Leistungen entsteht schon in der Navigation. |
| Laufende Zusammenarbeit kam nur als vierte Projektphase unter «Arbeitsweise» vor. | Wie eine langfristige Zusammenarbeit funktioniert, blieb offen. |
| Referenzen zeigten Zitate mit Themen-Schlagworten. | Aufgabe, Beitrag und Ergebnis waren nur beim genauen Lesen erkennbar. |

Erhalten bleiben: Claim, Designsystem, vier Bereiche, Performance-Analyse als Einstieg, alle Leistungsseiten, Formulare und Tracking.

## 2. Neue Positionierung

- **Kategorie:** Externe Wachstumsabteilung (External Growth Department)
- **Claim:** Engineering business growth. (unverändert)
- **Einordnung im Hero:** Die externe Wachstumsabteilung für ambitionierte Unternehmen.
- **Leistungsversprechen:** Strategischer Aufbau, operative Umsetzung und kontinuierliche Weiterentwicklung integrierter Wachstumsstrukturen.
- **Zielgruppe:** Geschäftsleitungen und Inhaber etablierter Schweizer KMU
- **Abgrenzung:** Eine Agentur beginnt beim Briefing. Eine Wachstumsabteilung beginnt beim Geschäftsziel, setzt die Prioritäten und koordiniert alle Beteiligten.

Der Begriff steht auf Startseite, `/wachstumsabteilung`, «Über uns», im Menü und im Footer. Leistungsseiten verweisen mit einer Zeile darauf. Die Landingpages für einzelne Branchen bleiben ohne den Begriff, weil sie eine einzelne Frage beantworten.

## 3. Messaging-Architektur

| Ebene | Aussage | Ort |
|---|---|---|
| Kategorie | Externe Wachstumsabteilung | Hero, `/wachstumsabteilung`, Metadaten |
| Problem | Viele Unternehmen haben Marketing, Vertrieb und Software. Es fehlt jemand, der daraus ein System macht. | Startseite, Situation |
| Lösung | Planung, Umsetzung und Verbesserung an einer Stelle | Startseite, `/wachstumsabteilung` |
| Vorgehen | Growth Operating Model | Startseite (kurz), `/wachstumsabteilung` (ausführlich) |
| Einstieg | Drei Zusammenarbeitsmodelle | Startseite, `/wachstumsabteilung` |
| Beleg | Wörtliche Aussagen von Kundinnen und Kunden | Startseite, `/referenzen` |

Alle Markentexte stehen in `src/data/divisions.ts` (`BRAND`), alle Texte zum Modell in `src/data/growth.ts`.

## 4. Informationsarchitektur

Menü: Wachstumsabteilung · Wachstumsfelder · Performance-Analyse (hervorgehoben) · Kompetenzen · Ergebnisse · Insights · Unternehmen.

- **Wachstumsabteilung** und **Wachstumsfelder** sind je ein Menüpunkt. Ihre Abschnitte stehen nicht im Menü (Entscheid Inhaber, 31.12.2026).
- **Wachstumsfelder** ordnen nach der Aufgabe im Unternehmen: Strategie und Positionierung, Nachfrage und Kundengewinnung, Vertrieb und Revenue Operations, Marke und Kommunikation, Technologie, Daten und Prozesse.
- **Darstellung:** `/wachstumsfelder` erzählt jedes Feld in zwei kurzen Absätzen statt in Listen. Eine animierte Grafik zeigt den Zustand «Heute» und «Danach».
- **Kompetenzen** sind Marketing, Studios, Media und Technology. Alle Leistungen bleiben einzeln buchbar und klappen im Menü pro Kompetenz auf.
- **Media** ist Teil der Kompetenzen. Eigene redaktionelle Formate gehören zu keinem Wachstumsfeld.

Reihenfolge der Startseite: Hero, Situation, Growth Operating Model, Wachstumsfelder, Zusammenarbeitsmodelle, Kompetenzen, Technologie, Referenzen, Insights, Abschluss. Vor dem Abschluss stehen weiterhin die häufigen Fragen, der Problem-Finder ist bei den Wachstumsfeldern verlinkt.

## 5. Zusammenarbeitsmodelle

| Modell | Situation | Ergebnis | Form |
|---|---|---|---|
| Growth Assessment | Unklar, wo Wachstum hängen bleibt | Priorisierte Wachstumsroadmap | Abgeschlossener Auftrag, durchgeführt als Performance-Analyse |
| Growth Enablement | Klar, was fehlt, es muss aufgebaut werden | Funktionierende Strukturen, die das Team bedienen kann | Projekt mit vereinbartem Umfang |
| External Growth Department | Wachstum soll laufend geführt werden | Funktion, die plant, umsetzt und dazulernt | Langfristige, integrierte Zusammenarbeit |

Preise, Laufzeiten, Kapazitäten und Reaktionszeiten sind bewusst nicht genannt.

## 6. Growth Operating Model

Analyse → Priorisierung → Umsetzung → Messung → Bewertung → Optimierung, danach beginnt die Runde neu. Jeder Schritt nennt, was danach vorliegt und wer entscheidet. Das Modell steuert die Zusammenarbeit als Ganzes. Die vier Phasen unter `/ansatz` beschreiben weiterhin das einzelne Projekt.

## 7. Wichtigste Entscheide

1. **Claim bleibt, Kategorie kommt darunter.** Der Claim allein erklärt nicht, was performanceboost ist.
2. **Zwei neue Seiten statt vieler.** `/wachstumsabteilung` und `/wachstumsfelder` decken alles Neue ab. Modelle, Verantwortlichkeiten und Steuerung sind Abschnitte mit eigener Sprungmarke.
3. **Keine geänderten URLs.** Alle bestehenden Seiten bleiben erreichbar, Weiterleitungen sind nicht nötig.
4. **Growth Assessment ist die Performance-Analyse.** Zwei ähnliche Einstiege nebeneinander hätten verwirrt.
5. **Funktion statt Kopfzahl.** Die Seite sagt offen, dass der Inhaber das Mandat führt und selbst mitarbeitet.
6. **KI als Teil der Arbeitsweise.** Sie erscheint dort, wo sie Zeit spart oder Daten verbindet, immer mit menschlicher Freigabe.
7. **Referenzen nur mit wörtlichen Auszügen.** Ein Test prüft, dass jeder Auszug in der Kundenstimme vorkommt.

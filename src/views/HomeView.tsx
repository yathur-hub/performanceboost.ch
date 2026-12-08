/**
 * Startseite der Dachmarke performanceboost (Neupositionierung 12/2026, docs/dachmarke/01-konzept.md, Kapitel 6;
 * Claim «Engineering business growth.» und Hero-Subheadline freigegeben 06.12.2026, Texte in BRAND).
 *
 * Dramaturgie: Hero (Claim, Einordnung, vier Bereiche als Grafik) · Positionierung · Vier Geschäftsbereiche ·
 * Zusammenspiel (illustrative Beispiele) · Kundenstimmen · Arbeitsweise je Bereich · Unternehmen und Inhaber · FAQ ·
 * Abschluss-CTA für alle Bereiche.
 * KI und Agenten erscheinen hier als Methode (Technology, Marketing), nicht als Identität der Marke.
 */
import React, { useState, lazy, Suspense } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
const ProblemFinder = lazy(() => import('../components/home/ProblemFinder'));
import { ClientTestimonials } from '../components/home/ClientTestimonials';
import { SITE } from '../config/site';
import Link from '../components/Link';
import { trackEvent } from '../lib/analytics';
import { Container, CtaButton, FaqList, SectionHeading } from '../components/bp/Blocks';
import { BRAND, COLLABORATION_EXAMPLES, DIVISIONS, getDivision, type DivisionId } from '../data/divisions';
import { PHASES } from '../data/approach';
import { BLOCKERS } from '../data/performanceAnalysis';
import { ScrollStatement } from '../components/system/SystemBlocks';
import { DivisionMap } from '../components/divisions/DivisionMap';
import { DivisionMark } from '../components/divisions/DivisionMark';

interface HomeViewProps {
  onNavigate: (path: string) => void;
}

const DIFFERENCES = [
  { title: 'Inhabergeführt', desc: 'Yathur Nathan führt das Unternehmen und arbeitet selbst an Ihren Projekten, ohne Account Manager dazwischen.' },
  { title: 'Einzeln oder zusammen', desc: 'Sie beauftragen einen Bereich oder mehrere. Bei gemeinsamen Projekten haben Sie eine Ansprechperson.' },
  { title: 'Selbst gebaut und betrieben', desc: 'Unser eigener Betrieb läuft auf den Systemen, die wir empfehlen, von der Anfrage bis zur Rechnung.' },
];

/** Arbeitsweise je Bereich, kompakt. Vier Phasen nur dort, wo sie fachlich passen (Marketing, Technology). */
const WAYS_OF_WORKING: { divisions: DivisionId[]; title: string; intro: string; steps: { label: string; title: string }[]; recurringFrom?: number }[] = [
  {
    divisions: ['marketing', 'technology'],
    title: 'Marketing und Technology',
    intro: 'Vier Phasen, Einstieg dort, wo Ihr Unternehmen heute steht.',
    steps: PHASES.map((p) => ({ label: p.label, title: p.title })),
    recurringFrom: 2,
  },
  {
    divisions: ['studios'],
    title: 'Studios',
    intro: 'Der Ablauf einer Film- und Fotoproduktion.',
    steps: getDivision('studios').method.steps.map((s) => ({ label: s.label, title: s.title })),
  },
  {
    divisions: ['media'],
    title: 'Media',
    intro: 'Der redaktionelle Ablauf, unabhängig von Kundenaufträgen.',
    steps: getDivision('media').method.steps.map((s) => ({ label: s.label, title: s.title })),
  },
];

const FAQ = [
  {
    q: 'Was ist performanceboost?',
    a: 'performanceboost ist ein inhabergeführtes Unternehmen mit Sitz in Fläsch, Graubünden. Es verbindet Marketing, Vertrieb und Technologie mit eigener kreativer und technischer Umsetzungskompetenz: Wir beraten zu Strategie und Positionierung und setzen selbst um, von Kampagnen und Filmen bis zu CRM, Software und automatisierten Abläufen.',
  },
  {
    q: 'Welche Geschäftsbereiche gibt es?',
    a: 'performanceboost Marketing plant und betreibt Kampagnen, SEO, Landingpages und Tracking. performanceboost Studios produziert Filme, Videos und Fotos. performanceboost Media entwickelt recherchierte Inhalte, redaktionelle Medienformate und Personenmarken. performanceboost Technology baut CRM, Automatisierungen, Schnittstellen, Websites und Software.',
  },
  {
    q: 'Können einzelne Leistungen unabhängig beauftragt werden?',
    a: 'Ja. Jeder Bereich lässt sich einzeln beauftragen, etwa nur eine Filmproduktion, nur eine Google-Ads-Kampagne oder nur die Einrichtung eines CRM. Wenn ein Vorhaben mehr braucht, arbeiten die Bereiche im selben Projekt.',
  },
  {
    q: 'Produziert performanceboost auch eigenständige Filme?',
    a: 'Ja. Studios realisiert auch Filme ohne Werbeziel, etwa Porträts, Dokumentationen oder Filme für einen Anlass. Nicht jeder Film muss Anfragen oder Verkäufe bringen.',
  },
  {
    q: 'Wie arbeiten die Geschäftsbereiche zusammen?',
    a: 'Je nach Projekt. Für eine Lancierung kann Studios den Film produzieren, Marketing die Kampagne planen und Technology dafür sorgen, dass Anfragen im CRM landen. Viele Projekte betreffen aber nur einen Bereich. Media arbeitet redaktionell unabhängig und nutzt bei Bedarf die Produktion von Studios.',
  },
  {
    q: 'Welche Rolle spielen KI und Automatisierung?',
    a: 'Sie sind Werkzeuge, kein Selbstzweck. In Technology und Marketing setzen wir Automatisierung und KI-Agenten dort ein, wo sie Arbeit verlässlich abnehmen, mit klaren Rechten und Freigaben. Oft ist eine einfache Regel die bessere Lösung. Was veröffentlicht wird oder Geld kostet, entscheidet ein Mensch.',
  },
  {
    q: 'Wie unterscheidet sich Media von kommerzieller Content Production?',
    a: 'In eigenen Formaten entscheidet Media nach inhaltlicher Relevanz, was publiziert wird, unabhängig von Kundenaufträgen. Inhalte, die ein Unternehmen bezahlt, sind Auftragskommunikation. Sie entstehen bei Studios oder Marketing, werden gekennzeichnet und erscheinen nie als redaktioneller Beitrag.',
  },
  {
    q: 'Für welche Unternehmen und Projekte eignet sich performanceboost?',
    a: 'Vor allem für Schweizer KMU, Dienstleister, B2B-Unternehmen und Onlineshops, die neue Kunden gewinnen, ihre Geschichte erzählen oder ihre Systeme verbinden möchten. Studios arbeitet auch für Organisationen und Einzelpersonen mit eigenständigen Filmprojekten.',
  },
  {
    q: 'Wie läuft eine Zusammenarbeit ab?',
    a: 'Am Anfang steht ein kostenloses Gespräch von 30 Minuten. Danach erhalten Sie eine schriftliche Offerte mit Umfang, Ergebnis und Festpreis. Marketing- und Technology-Projekte folgen unseren vier Phasen, Filmproduktionen dem Ablauf von der Konzeption bis zur Postproduktion.',
  },
];

export default function HomeView({ onNavigate }: HomeViewProps) {
  const [showProblemFinder, setShowProblemFinder] = useState(false);
  const scrollToDivisions = () =>
    document.getElementById('geschaeftsbereiche')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

  return (
    <div className="space-y-16 md:space-y-28 pb-24 text-slate-800" id="home-view">
      {/* 1 HERO: Claim über die volle Breite, darunter Einordnung und die vier Bereiche als Grafik */}
      <section className="pbx pbx-hero relative pt-[8.5rem] sm:pt-40 md:pt-44 pb-16 sm:pb-24 overflow-hidden" data-rv-skip>
        <Container className="relative z-10">
          {/* Ab lg zweispaltig: Grafik beginnt auf Höhe des Claims */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            <div className="lg:col-span-6">
          <h1 lang="en" className="pbx-h1 pbx-h1--split max-w-[15ch] lg:max-w-none">
            <span className="pbx-line"><span style={{ ['--d' as string]: '80ms' }}>{BRAND.claimLines[0]}</span></span>
            <span className="pbx-line"><span className="pbx-accent" style={{ ['--d' as string]: '200ms' }}>{BRAND.claimLines[1]}</span></span>
          </h1>
            <div className="mt-10 sm:mt-14">
              <p className="pbx-lead pbx-seq lg:max-w-[34rem]" style={{ ['--d' as string]: '520ms' }}>
                {BRAND.heroSubheadline}
              </p>
              <div className="pbx-seq mt-9 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-x-6 sm:gap-y-2" style={{ ['--d' as string]: '640ms' }}>
                {/* Haupteinstieg: Performance-Analyse (eigene Seite, nicht direkt das Formular). Studios/Media fragen über «Projekt besprechen» an. */}
                <Link
                  href="/performance-analyse"
                  data-cta="home_hero_analyse"
                  onClick={() => trackEvent('cta_click', { cta_location: 'home_hero', cta_target: '/performance-analyse', page_slug: 'home' })}
                  className="btn-press w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 max-sm:min-h-[50px] font-display font-semibold max-sm:text-[15px] whitespace-nowrap px-7 py-3.5 max-sm:py-3 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#686CFA]/40 bg-[#686CFA] hover:bg-[#5a5fe0] text-white"
                >
                  Performance-Analyse <ArrowRight className="w-5 h-5 max-sm:w-4 max-sm:h-4" aria-hidden="true" />
                </Link>
                <CtaButton label="Projekt besprechen" location="home_hero" pageSlug="home" variant="light" />
                <button type="button" onClick={scrollToDivisions} data-cta="hero_secondary" className="pbx-link cursor-pointer whitespace-nowrap">
                  Geschäftsbereiche entdecken <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
            </div>
            <div className="lg:col-span-6 flex lg:justify-end">
              <DivisionMap />
            </div>
          </div>
        </Container>
      </section>

      {/* 2 POSITIONIERUNG */}
      <section className="pbx" data-rv-skip>
        <Container>
          <div className="h-px mb-16 sm:mb-24 bg-line" />
          <ScrollStatement
            className="max-w-5xl"
            text="Wir entwickeln die Strategie und setzen sie selbst um. Positionierung, Kampagnen, Filme, Websites, CRM und Automatisierungen entstehen bei denselben Menschen, die den Plan gemacht haben."
          />
          <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl">
            <p className="text-body text-slate-700 leading-relaxed">
              Wachstum entsteht selten an einer einzigen Stelle. Ein Unternehmen gewinnt neue Kunden, wenn Angebot und Positionierung klar
              sind, Inhalte überzeugen, der Vertrieb Anfragen schnell bearbeitet und die Systeme dahinter zusammenarbeiten. In vielen
              Unternehmen liegen diese Teile bei verschiedenen Dienstleistern. Wir betrachten Marketing, Vertrieb und Technologie
              gemeinsam und setzen um, was wir empfehlen.
            </p>
            <p className="text-body text-slate-700 leading-relaxed">
              Gleichzeitig ist jeder Bereich ein eigenes Handwerk. Ein Film kann für sich stehen, ein CRM-Projekt braucht keinen Film,
              und redaktionelle Arbeit folgt ihren eigenen Regeln. Deshalb sind Marketing, Studios, Media und Technology eigenständige
              Geschäftsbereiche unter einer Marke, einzeln beauftragbar und bei Bedarf im selben Projekt.
            </p>
          </div>
        </Container>
      </section>

      {/* 3 VIER GESCHÄFTSBEREICHE */}
      <section id="geschaeftsbereiche" className="scroll-mt-28">
        <Container className="space-y-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-line/80 pb-6">
            <SectionHeading
              title="Vier Geschäftsbereiche"
              intro="Gleichwertig, eigenständig und unter einer Marke. Wählen Sie den Bereich, der zu Ihrem Vorhaben passt."
            />
            <Link href="/leistungen" className="text-xs font-bold text-[#686CFA] hover:text-accent-strong inline-flex items-center gap-1.5 shrink-0">
              Alle Leistungen im Überblick <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {DIVISIONS.map((d) => (
              <li key={d.id} className="dv-card" style={{ ['--division' as string]: d.accent } as React.CSSProperties}>
                <Link
                  href={d.path}
                  className="group flex flex-col h-full rounded-3xl border border-line/80 bg-surface p-7 sm:p-9 transition-all duration-300 hover:border-[var(--division)] hover:shadow-[var(--shadow-premium-md)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#686CFA]/30"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span>
                      <span className="block text-xs font-semibold text-slate-500">performanceboost</span>
                      <span lang="en" className="block mt-0.5 text-3xl font-display font-semibold text-slate-900">{d.label}</span>
                      <span className="block mt-1 text-sm" style={{ color: d.accent }}>{d.tagline}</span>
                    </span>
                    <DivisionMark id={d.id} className="w-14 h-14 shrink-0 transition-transform duration-500 group-hover:-translate-y-1" />
                  </span>
                  <span className="mt-6 text-body-sm text-slate-600 leading-relaxed">{d.cardDesc}</span>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {d.highlights.map((h) => (
                      <li key={h} className="text-[12px] font-semibold text-slate-600 bg-canvas border border-line rounded-full px-2.5 py-1">
                        {h}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#686CFA]">
                    Zu {d.name} <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-body-sm text-slate-500 leading-relaxed">
            Sie wissen, was in Marketing oder Vertrieb hakt, aber nicht, wo Sie anfangen sollen?{' '}
            <button type="button" onClick={() => setShowProblemFinder(true)} className="font-semibold text-accent-strong hover:text-white underline underline-offset-4 cursor-pointer">
              Welches Problem möchten Sie lösen?
            </button>
          </p>
        </Container>
      </section>

      {/* 4 ZUSAMMENSPIEL */}
      <section className="bg-surface border-y border-line/40 py-20 md:py-28">
        <Container className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="text-2xl sm:text-3.5xl font-display font-semibold text-slate-900 tracking-tight text-balance">
                Wie die Bereiche zusammenarbeiten
              </h2>
              <p className="text-body text-slate-700 leading-relaxed">
                Media recherchiert und vermittelt Themen. Studios produziert Filme und Bilder. Marketing bringt kommerzielle Inhalte zu
                den richtigen Menschen und misst, was sie bewirken. Technology baut die Systeme und Daten, auf denen das läuft.
              </p>
              <p className="text-body-sm text-slate-500 leading-relaxed">
                Das ist keine feste Reihenfolge. Jeder Bereich arbeitet auch allein. Media bleibt dabei redaktionell unabhängig, auch wenn
                es für ein Format die Produktion von Studios nutzt.
              </p>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">Beispiele zur Veranschaulichung, keine Kundenprojekte</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COLLABORATION_EXAMPLES.map((ex) => (
                  <li key={ex.title} className="rounded-3xl border border-line/80 bg-canvas/60 p-6 flex flex-col">
                    <ul className="flex flex-wrap gap-1.5" aria-label="Beteiligte Bereiche">
                      {ex.divisions.map((id) => {
                        const d = getDivision(id);
                        return (
                          <li key={id} className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 border border-line rounded-full pl-1.5 pr-2.5 py-0.5">
                            <span className="w-1.5 h-1.5 rounded-full" style={{ background: d.accent }} aria-hidden="true" /> {d.label}
                          </li>
                        );
                      })}
                    </ul>
                    <h3 className="mt-4 font-display font-semibold text-slate-900 leading-snug">{ex.title}</h3>
                    <p className="mt-2 text-body-sm text-slate-600 leading-relaxed">{ex.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 5 KUNDENSTIMMEN (unverändert) */}
      <ClientTestimonials />

      {/* 5b EINSTIEG: PERFORMANCE-ANALYSE */}
      <section>
        <Container>
          <div className="rounded-[2rem] border border-[#CBCBFC] bg-[#686CFA]/[0.04] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-accent-strong">Performance-Analyse</p>
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-slate-900 tracking-tight text-balance">Wachstum, das man planen kann.</h2>
              <p className="text-body text-slate-700 leading-relaxed">
                In drei Wochen zeigen wir, wo Ihr Wachstum hängen bleibt, was es Sie kostet und was zuerst zu tun ist.
              </p>
              <Link href="/performance-analyse" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#686CFA] hover:text-accent-strong">
                Zur Performance-Analyse <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="lg:col-span-5 space-y-3">
              {BLOCKERS.map(({ title: t }, i) => (
                <li key={t} className="flex gap-3 bg-surface border border-line/80 rounded-2xl px-4 py-3">
                  <span className="text-[11px] font-mono font-bold text-[#686CFA] pt-0.5">0{i + 1}</span>
                  <span className="text-sm font-semibold text-slate-800">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 6 ARBEITSWEISE */}
      <section>
        <Container className="space-y-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <SectionHeading
              title="Wie wir arbeiten"
              intro="Jeder Bereich hat seinen eigenen Ablauf. Gemeinsam ist allen, dass Umfang, Ergebnis und Preis vor dem Start feststehen."
            />
            <Link href="/ansatz" className="text-xs font-bold text-[#686CFA] hover:text-accent-strong inline-flex items-center gap-1.5 shrink-0">
              Mehr zur Arbeitsweise <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {WAYS_OF_WORKING.map((w) => (
              <div key={w.title} className="bg-surface border border-line/80 rounded-3xl p-7 flex flex-col">
                <span className="flex items-center gap-2">
                  {w.divisions.map((id) => (
                    <React.Fragment key={id}>
                      <DivisionMark id={id} className="w-8 h-8" />
                    </React.Fragment>
                  ))}
                </span>
                <h3 lang="en" className="mt-4 font-display font-semibold text-slate-900">{w.title}</h3>
                <p className="mt-1 text-body-sm text-slate-500 leading-relaxed">{w.intro}</p>
                <ol className="mt-5 space-y-3">
                  {w.steps.map((s, i) => (
                    <li key={s.label} className="flex gap-3">
                      <span className="text-[11px] font-mono font-bold text-[#686CFA] pt-0.5">0{i + 1}</span>
                      <span>
                        <span lang="en" className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">{s.label}</span>
                        <span className="block text-sm font-semibold text-slate-800">{s.title}</span>
                      </span>
                      {w.recurringFrom !== undefined && i >= w.recurringFrom && (
                        <RotateCcw className="w-3.5 h-3.5 text-slate-400 ml-auto mt-1 shrink-0" aria-label="wiederkehrend" />
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7 UNTERNEHMEN UND INHABER */}
      <section>
        <Container>
          <div className="bg-surface border border-line/65 p-8 md:p-12 rounded-[2rem] grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <img
                loading="lazy"
                decoding="async"
                src={SITE.portraitUrl} srcSet={SITE.portraitSrcSet} sizes="(min-width: 1024px) 288px, (min-width: 768px) 256px, 224px"
                alt="Yathur Nathan, Gründer und Inhaber von performanceboost"
                width={320}
                height={320}
                className="w-56 h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 object-cover rounded-[1.5rem] border border-slate-200"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:col-span-8 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-slate-900 leading-tight">
                Ein Unternehmen aus Graubünden, geführt von seinem Gründer.
              </h2>
              <p className="text-body text-slate-600 leading-relaxed">
                performanceboost wurde von Yathur Nathan gegründet und wird von ihm geführt. Er kommt aus dem Performance Marketing, baut die
                Technik dahinter selbst und produziert Filme und Fotos. Diese Verbindung aus Strategie, Kreativität und Technologie ist der
                Grund für die vier Geschäftsbereiche.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {DIFFERENCES.map((d) => (
                  <li key={d.title} className="border-t border-slate-200 pt-4">
                    <h3 className="text-sm font-bold text-slate-900 font-display leading-snug">{d.title}</h3>
                    <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">{d.desc}</p>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold">
                <Link href="/ueber-uns" className="text-[#686CFA] inline-flex items-center gap-1.5">
                  Mehr über uns <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link href="/referenzen" className="text-[#686CFA] inline-flex items-center gap-1.5">
                  Alle Referenzen <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link href="/martech" className="text-[#686CFA] inline-flex items-center gap-1.5">
                  MarTech-Wissen <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link href="/labor" className="text-[#686CFA] inline-flex items-center gap-1.5">
                  Labor: was wir selbst bauen <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 8 FAQ */}
      <section>
        <Container className="max-w-4xl space-y-8">
          <SectionHeading align="center" title="Häufige Fragen" />
          <FaqList items={FAQ} />
        </Container>
      </section>

      {/* 9 ABSCHLUSS-CTA */}
      <section>
        <Container>
          <div className="w-full bg-deep text-white rounded-3xl p-8 sm:p-12 md:p-14 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 shadow-[var(--shadow-premium-lg)]">
            <div className="space-y-4 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-white leading-tight">Was möchten Sie als Nächstes angehen?</h2>
              <p className="text-body text-slate-300 leading-relaxed">
                Eine Kampagne, ein Film, ein CRM oder ein Projekt, das mehrere Bereiche braucht. Schildern Sie uns Ihr Vorhaben in wenigen
                Schritten. Sie erhalten innert eines Arbeitstags eine persönliche Antwort und einen Vorschlag für ein kostenloses Gespräch.
              </p>
              <p className="text-sm text-slate-300">
                Redaktionelle Anliegen und Medienanfragen bitte an{' '}
                <a href={`mailto:${SITE.email}`} className="font-semibold text-white underline underline-offset-2">
                  {SITE.email}
                </a>
              </p>
            </div>
            <div className="shrink-0">
              <CtaButton label="Projekt besprechen" location="home_footer" pageSlug="home" variant="accent" />
            </div>
          </div>
        </Container>
      </section>

      <Suspense fallback={null}>
        <AnimatePresence>
          {showProblemFinder && <ProblemFinder onClose={() => setShowProblemFinder(false)} onNavigate={onNavigate} />}
        </AnimatePresence>
      </Suspense>
    </div>
  );
}

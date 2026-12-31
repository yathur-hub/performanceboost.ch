/**
 * /performance-analyse: Haupteinstieg in die Zusammenarbeit. Bezahltes Paket mit Festpreis (Preis nicht öffentlich),
 * Leitidee «Wachstum, das man planen kann». Texte: src/data/performanceAnalysis.ts.
 * Alle CTAs öffnen das Overlay; resolveFlow liefert auf diesem Pfad die Strecke `analyse` (src/data/leadFlows.ts).
 */
import React from 'react';
import Link from '../components/Link';
import { Check, X } from 'lucide-react';
import { Breadcrumb, Container, CtaButton, FaqList, SectionHeading } from '../components/bp/Blocks';
import { LeadCtaSection } from '../components/bp/Conversion';
import { Visual3D } from '../components/Visual3D';
import {
  ANALYSIS_CLOSING,
  ANALYSIS_FAQ,
  ANALYSIS_HERO,
  ANALYSIS_PROBLEM,
  BLOCKERS,
  BLOCKERS_FOOTNOTE,
  DELIVERABLES,
  FIT,
  NEXT_OPTIONS,
  NOT_FREE,
  SCOPE,
  STEPS,
  STEPS_EFFORT,
  WHY_US,
} from '../data/performanceAnalysis';

const PAGE = 'performance_analyse';

export default function PerformanceAnalysisView() {
  return (
    <div className="space-y-16 md:space-y-28 pb-24 text-slate-800" id="performance-analyse">
      {/* 1 EINSTIEG */}
      <section className="pt-36 md:pt-40 pb-4 bg-surface/60">
        <Container className="space-y-7">
          <Breadcrumb items={[{ label: 'Startseite', href: '/' }, { label: 'Performance-Analyse' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="hero-enter lg:col-span-8 max-w-4xl space-y-6">
              <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-accent-strong">Performance-Analyse</p>
              <h1 className="text-[2rem] sm:text-5xl font-display font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">
                {ANALYSIS_HERO.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">{ANALYSIS_HERO.intro}</p>
              <div className="pt-2">
                <CtaButton label={ANALYSIS_HERO.cta} location={`${PAGE}_hero`} pageSlug="performance-analyse" />
              </div>
            </div>
            <div className="hidden lg:flex lg:col-span-4 justify-end rocket-in">
              <Visual3D id="speedometer" sizes="(min-width: 1280px) 340px, 28vw" className="w-full max-w-[320px] h-auto" priority />
            </div>
          </div>
        </Container>
      </section>

      {/* 2 PROBLEM */}
      <section>
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-4xl font-display font-semibold text-slate-900 tracking-tight text-balance">{ANALYSIS_PROBLEM.title}</h2>
          </div>
          <div className="lg:col-span-7 space-y-4">
            {ANALYSIS_PROBLEM.paragraphs.map((p) => (
              <p key={p} className="text-body text-slate-700 leading-relaxed">{p}</p>
            ))}
          </div>
        </Container>
      </section>

      {/* 3 DIE DREI BLOCKADEN */}
      <section>
        <Container className="space-y-8">
          <SectionHeading title="Drei Blockaden, die wir immer wieder finden." />
          <ol className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {BLOCKERS.map((b, i) => (
              <li key={b.title} className="bg-surface border border-line/80 rounded-3xl p-7 flex flex-col">
                <span className="text-[11px] font-bold font-mono text-[#686CFA]">0{i + 1}</span>
                <p className="mt-4 text-lg font-display font-semibold text-slate-900 leading-snug">{b.symptom}</p>
                <h3 className="mt-4 text-sm font-bold text-accent-strong">{b.title}</h3>
                <p className="mt-2 text-body-sm text-slate-600 leading-relaxed">{b.desc}</p>
              </li>
            ))}
          </ol>
          <p className="text-body text-slate-700 leading-relaxed max-w-3xl border-l-2 border-[#686CFA] pl-4">{BLOCKERS_FOOTNOTE}</p>
        </Container>
      </section>

      {/* 4 WAS WIR ANSCHAUEN */}
      <section className="bg-surface border-y border-line/40 py-16 md:py-24">
        <Container className="space-y-8">
          <SectionHeading title={SCOPE.title} intro={SCOPE.intro} />
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SCOPE.items.map((it) => (
              <li key={it.title} className="border-t-2 border-[#686CFA] pt-5">
                <h3 className="font-display font-semibold text-slate-900 leading-snug">{it.title}</h3>
                <p className="mt-2 text-body-sm text-slate-600 leading-relaxed">{it.desc}</p>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500">{SCOPE.tools}</p>
        </Container>
      </section>

      {/* 5 ABLAUF */}
      <section>
        <Container className="space-y-8">
          <SectionHeading title="Drei Wochen, klar strukturiert." />
          <ol className="relative grid grid-cols-1 md:grid-cols-3 gap-5">
            {STEPS.map((s, i) => (
              <li key={s.week} className="relative bg-surface border border-line/80 rounded-3xl p-7">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#686CFA] text-white text-sm font-bold font-mono flex items-center justify-center">{i + 1}</span>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">{s.week}</span>
                </div>
                <h3 className="mt-4 font-display font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-body-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
          <p className="text-body-sm text-slate-600">{STEPS_EFFORT}</p>
        </Container>
      </section>

      {/* 6 WAS SIE ERHALTEN */}
      <section>
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading title={DELIVERABLES.title} />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <ul className="space-y-4">
              {DELIVERABLES.items.map((d) => (
                <li key={d.title} className="flex gap-3">
                  <Check className="w-5 h-5 text-[#686CFA] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-body text-slate-700 leading-relaxed">
                    <span className="font-semibold text-slate-900">{d.title}</span> {d.desc}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-body text-slate-900 font-semibold">{DELIVERABLES.outro}</p>
          </div>
        </Container>
      </section>

      {/* 7 WARUM NICHT GRATIS */}
      <section>
        <Container>
          <div className="rounded-[2rem] bg-deep text-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight text-balance">{NOT_FREE.title}</h2>
              <p className="text-lg text-[#CBCBFC] font-display font-semibold">{NOT_FREE.lead}</p>
            </div>
            <div className="lg:col-span-7 space-y-4">
              {NOT_FREE.paragraphs.map((p) => (
                <p key={p} className="text-body text-slate-300 leading-relaxed">{p}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 8 FÜR WEN */}
      <section>
        <Container className="space-y-8">
          <SectionHeading title="Für wen die Analyse passt" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-surface border border-line/80 rounded-3xl p-7">
              <p className="font-display font-semibold text-slate-900">Passt, wenn Sie …</p>
              <ul className="mt-4 space-y-3">
                {FIT.yes.map((t) => (
                  <li key={t} className="flex gap-3 text-body-sm text-slate-700 leading-relaxed">
                    <Check className="w-4.5 h-4.5 text-[#686CFA] shrink-0 mt-0.5" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-surface/60 border border-line/60 rounded-3xl p-7">
              <p className="font-display font-semibold text-slate-900">Passt nicht, wenn Sie …</p>
              <ul className="mt-4 space-y-3">
                {FIT.no.map((t) => (
                  <li key={t} className="flex gap-3 text-body-sm text-slate-600 leading-relaxed">
                    <X className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 9 WARUM WIR */}
      <section>
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <SectionHeading title={WHY_US.title} />
          </div>
          <div className="lg:col-span-7 space-y-4">
            {WHY_US.paragraphs.map((p) => (
              <p key={p} className="text-body text-slate-700 leading-relaxed">{p}</p>
            ))}
          </div>
        </Container>
      </section>

      {/* 10 NACH DER ANALYSE */}
      <section>
        <Container className="space-y-8">
          <SectionHeading title={NEXT_OPTIONS.title} />
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {NEXT_OPTIONS.items.map((o, i) => (
              <li key={o.title} className="bg-surface border border-line/80 rounded-3xl p-7">
                <span className="w-fit text-[11px] font-bold font-mono bg-[#686CFA]/5 text-[#686CFA] px-3 py-1 rounded-lg border border-[#CBCBFC]/40">0{i + 1}</span>
                <h3 className="mt-4 font-display font-semibold text-slate-900">{o.title}</h3>
                <p className="mt-2 text-body-sm text-slate-600 leading-relaxed">{o.desc}</p>
              </li>
            ))}
          </ol>
          <p className="text-body text-slate-700 leading-relaxed max-w-3xl">{NEXT_OPTIONS.outro}</p>
          <p className="text-body-sm text-slate-600 leading-relaxed max-w-3xl">
            Die Performance-Analyse ist die erste Stufe unserer Zusammenarbeitsmodelle, das Growth Assessment. Wie es danach weitergehen kann,
            zeigt die Seite{' '}
            <Link href="/wachstumsabteilung" className="font-semibold text-accent-strong hover:text-white underline underline-offset-4">Externe Wachstumsabteilung</Link>.
          </p>
        </Container>
      </section>

      {/* 11 FAQ */}
      <section>
        <Container className="max-w-4xl space-y-8">
          <SectionHeading title="Häufige Fragen" />
          <FaqList items={ANALYSIS_FAQ} />
        </Container>
      </section>

      {/* 12 ABSCHLUSS */}
      <LeadCtaSection
        formLocation={PAGE}
        title={ANALYSIS_CLOSING.title}
        intro={ANALYSIS_CLOSING.intro}
        points={ANALYSIS_CLOSING.points}
        visual="speedometer"
        ctaLabel={ANALYSIS_HERO.cta}
        pointsTitle={ANALYSIS_CLOSING.pointsTitle}
        stepsTitle={ANALYSIS_CLOSING.stepsTitle}
        questionsText="Zu Ihrer Ausgangslage und dem, was Sie beschäftigt. Dauert rund zwei Minuten."
      />
    </div>
  );
}

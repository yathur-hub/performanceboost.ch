/**
 * /wachstumsabteilung: Kernangebot «Externe Wachstumsabteilung» (docs/wachstumsabteilung/01-strategie.md).
 * Hero · Definition · Verantwortlichkeiten · Integration · Steuerung · Growth Operating Model · Zusammenarbeitsmodelle ·
 * Abgrenzung zum Agenturmandat · Kundenstimme · Eignung · FAQ · Abschluss. Texte: src/data/growth.ts.
 * Anker: modelle, verantwortung, integration, steuerung.
 */
import React from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { Breadcrumb, Container, CtaButton, FaqList, SectionHeading, TestimonialQuote } from '../components/bp/Blocks';
import { LeadCtaSection } from '../components/bp/Conversion';
import { DepartmentMap } from '../components/growth/DepartmentMap';
import { ModelCards } from '../components/growth/ModelCards';
import { OperatingModel } from '../components/growth/OperatingModel';
import { ComparisonRows } from '../components/system/SystemBlocks';
import Link from '../components/Link';
import { trackEvent } from '../lib/analytics';
import { DEPARTMENT_PAGE as P, GROWTH_PATH, OPERATING_MODEL } from '../data/growth';

export default function GrowthDepartmentView() {
  return (
    <div className="space-y-20 md:space-y-32 pb-24 text-slate-800" id="wachstumsabteilung">
      <section className="pt-36 md:pt-40 pb-4 bg-surface/60">
        <Container className="space-y-7">
          <Breadcrumb items={[{ label: 'Startseite', href: '/' }, { label: 'Externe Wachstumsabteilung' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-10">
          <div className="hero-enter lg:col-span-7 space-y-6">
            <h1 className="text-[2.1rem] sm:text-6xl lg:text-5xl xl:text-6xl font-display font-semibold tracking-tight text-slate-900 leading-[1.06] text-balance">{P.hero.title}</h1>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">{P.hero.intro}</p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-6 pt-2">
              <CtaButton label={P.closing.cta} location="wachstumsabteilung_hero" pageSlug="wachstumsabteilung" variant="accent" />
              <Link
                href="/performance-analyse"
                onClick={() => trackEvent('cta_click', { cta_location: 'wachstumsabteilung_hero', cta_target: '/performance-analyse', page_slug: 'wachstumsabteilung' })}
                className="pbx-link whitespace-nowrap"
              >
                Mit der Performance-Analyse beginnen <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5"><DepartmentMap /></div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-5"><SectionHeading title={P.definition.title} /></div>
          <div className="lg:col-span-7 space-y-5">
            {P.definition.paragraphs.map((t) => (
              <p key={t.slice(0, 40)} className="text-body text-slate-700 leading-relaxed">{t}</p>
            ))}
          </div>
        </Container>
      </section>

      <section id="verantwortung" className="scroll-mt-28">
        <Container className="space-y-10">
          <SectionHeading title={P.responsibilities.title} intro={P.responsibilities.intro} />
          <div className="grid grid-cols-1 md:grid-cols-3 rounded-3xl border border-line overflow-hidden">
            {P.responsibilities.columns.map((c, i) => (
              <div key={c.title} className={`p-7 sm:p-8 border-line max-md:border-b max-md:last:border-b-0 md:border-r md:last:border-r-0 ${i === 2 ? 'bg-[#686CFA]/[0.1]' : i === 1 ? 'bg-[#686CFA]/[0.04]' : 'bg-surface'}`}>
                <h3 className="text-lg font-display font-semibold text-slate-900">{c.title}</h3>
                <div role="list" className="mt-5 space-y-3">
                  {c.items.map((it) => (
                    <p key={it} role="listitem" className="text-body-sm text-slate-700 leading-relaxed border-t border-line pt-3">{it}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="integration" className="scroll-mt-28">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5"><SectionHeading title={P.integration.title} intro={P.integration.intro} /></div>
          <dl className="lg:col-span-7">
            {P.integration.items.map((it) => (
              <div key={it.title} className="border-t border-line py-6 first:border-t-0 first:pt-0 last:pb-0">
                <dt className="text-lg font-display font-semibold text-slate-900">{it.title}</dt>
                <dd className="mt-2 text-body text-slate-600 leading-relaxed">{it.desc}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="steuerung" className="scroll-mt-28 bg-surface border-y border-line/40 py-20 md:py-28">
        <Container className="space-y-10">
          <SectionHeading title={P.steering.title} intro={P.steering.intro} />
          {/* Drei Ebenen, von der Richtung zum Ergebnis eingerückt */}
          <ol className="space-y-3">
            {P.steering.levels.map((l, i) => (
              <li key={l.title} className={`rounded-2xl border border-line bg-canvas/60 p-6 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 ${['', 'lg:ml-12', 'lg:ml-24'][i]}`}>
                <div className="md:col-span-4">
                  <p className="text-xs font-semibold text-accent-strong">{l.label}</p>
                  <h3 className="mt-1 text-lg font-display font-semibold text-slate-900">{l.title}</h3>
                </div>
                <p className="md:col-span-8 text-body-sm text-slate-600 leading-relaxed">{l.desc}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container className="space-y-10">
          <SectionHeading title={OPERATING_MODEL.title} intro={OPERATING_MODEL.intro} />
          <OperatingModel detailed />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 text-body-sm text-slate-500 leading-relaxed">
            <p><span className="font-semibold text-slate-700">{OPERATING_MODEL.exampleNote}.</span> {OPERATING_MODEL.exampleGoal}</p>
            <p>
              {OPERATING_MODEL.relation}{' '}
              <Link href="/ansatz" className="font-semibold text-accent-strong hover:text-white underline underline-offset-4">Zur Arbeitsweise</Link>
            </p>
          </div>
        </Container>
      </section>

      <section id="modelle" className="scroll-mt-28">
        <Container className="space-y-10">
          <SectionHeading title="Drei Arten, mit uns zu arbeiten" intro="Sie können mit einer Analyse beginnen, einzelne Strukturen aufbauen lassen oder uns die laufende Führung übergeben." />
          <ModelCards here={GROWTH_PATH} />
        </Container>
      </section>

      <section className="pbx">
        <Container className="space-y-10">
          <SectionHeading title={P.comparison.title} intro={P.comparison.intro} />
          <ComparisonRows rows={P.comparison.rows} classicLabel={P.comparison.classic} nextLabel={P.comparison.ours} />
        </Container>
      </section>

      <section>
        <Container className="max-w-5xl">
          <h2 className="sr-only">Stimme aus der Zusammenarbeit</h2>
          <TestimonialQuote id="simon-karrica" sentences={9} />
        </Container>
      </section>

      <section>
        <Container className="space-y-10">
          <SectionHeading title={P.fit.title} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            {([['Passt gut, wenn', P.fit.yes, true], ['Passt weniger, wenn', P.fit.no, false]] as const).map(([title, items, ok]) => (
              <div key={title}>
                <h3 className="text-lg font-display font-semibold text-slate-900">{title}</h3>
                <div role="list" className="mt-4 space-y-3">
                  {items.map((it) => (
                    <p key={it} role="listitem" className="flex gap-3 text-body-sm text-slate-700 leading-relaxed">
                      {ok ? <Check className="w-4.5 h-4.5 text-[#686CFA] shrink-0 mt-0.5" aria-hidden="true" /> : <X className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />}
                      <span>{it}</span>
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Link href="/leistungen" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#686CFA] hover:text-accent-strong">
            Einzelne Leistungen ansehen <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </Container>
      </section>

      <section>
        <Container className="max-w-4xl space-y-8">
          <SectionHeading title="Häufige Fragen" />
          <FaqList items={P.faq} />
        </Container>
      </section>

      <LeadCtaSection formLocation="wachstumsabteilung" title={P.closing.title} intro={P.closing.intro} ctaLabel={P.closing.cta} />
    </div>
  );
}

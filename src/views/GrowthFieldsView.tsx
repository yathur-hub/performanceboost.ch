/**
 * /wachstumsfelder: fünf Felder aus Sicht der Geschäftsleitung als kurze Texte mit je einer animierten Grafik und Links auf
 * die bestehenden Leistungsseiten. Eine Seite statt fünf, damit die Leistungsseiten ihre Suchintention behalten.
 * Anker je Feld: strategie, nachfrage, vertrieb, marke, infrastruktur. Texte: src/data/growth.ts.
 */
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Breadcrumb, Container, SectionHeading } from '../components/bp/Blocks';
import { LeadCtaSection } from '../components/bp/Conversion';
import Link from '../components/Link';
import { FieldsFlow } from '../components/growth/FieldsFlow';
import { FieldVisual } from '../components/growth/FieldVisual';
import { FIELDS_PAGE as P, GROWTH_FIELDS, GROWTH_PATH } from '../data/growth';

export default function GrowthFieldsView() {
  return (
    <div className="space-y-20 md:space-y-32 pb-24 text-slate-800" id="wachstumsfelder">
      <section className="pt-36 md:pt-40 pb-4 bg-surface/60">
        <Container className="space-y-7">
          <Breadcrumb items={[{ label: 'Startseite', href: '/' }, { label: 'Wachstumsfelder' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-8">
            <div className="hero-enter lg:col-span-6 space-y-6">
              <h1 className="text-[2rem] sm:text-5xl font-display font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{P.hero.title}</h1>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">{P.hero.intro}</p>
            </div>
            <div className="lg:col-span-6"><FieldsFlow /></div>
          </div>
        </Container>
      </section>

      {GROWTH_FIELDS.map((f, i) => (
        <section key={f.id} id={f.id} className="scroll-mt-28">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-16 items-center">
              <div className={`lg:col-span-6 space-y-5 ${i % 2 ? 'lg:order-2' : ''}`}>
                <h2 className="text-2xl sm:text-4xl font-display font-semibold text-slate-900 tracking-tight text-balance">{f.title}</h2>
                <p className="font-serif italic text-xl sm:text-2xl text-accent-strong leading-snug text-balance">«{f.problem}»</p>
                <p className="text-body text-slate-600 leading-relaxed">{f.problemText}</p>
                <p className="text-body text-slate-700 leading-relaxed">{f.approach}</p>
                <p className="text-sm text-slate-600 leading-loose pt-2">
                  Einzeln buchbar:{' '}
                  {f.links.map((l, k) => (
                    <React.Fragment key={l.href}>
                      <Link href={l.href} className="font-semibold text-[#8F92FF] underline decoration-[#686CFA]/40 underline-offset-4 hover:text-white">{l.label}</Link>
                      {k < f.links.length - 1 && '\u00a0· '}
                    </React.Fragment>
                  ))}
                  {f.note && <span className="block text-xs text-slate-500 leading-relaxed mt-2">{f.note}</span>}
                </p>
              </div>
              <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-1' : ''}`}><FieldVisual field={f} /></div>
            </div>
          </Container>
        </section>
      ))}

      <section className="bg-surface border-y border-line/40 py-16 md:py-24">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-5"><SectionHeading title={P.link.title} /></div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-body text-slate-700 leading-relaxed">{P.link.text}</p>
            <Link href={GROWTH_PATH} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#686CFA] hover:text-accent-strong">
              Wie wir als externe Wachstumsabteilung arbeiten <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <LeadCtaSection
        formLocation="wachstumsfelder"
        title="In welchem Feld verlieren Sie heute am meisten?"
        intro="Im Erstgespräch ordnen wir gemeinsam ein, wo der Engpass liegt und ob eine Analyse, ein Projekt oder eine laufende Zusammenarbeit sinnvoll ist."
        ctaLabel="Ausgangslage besprechen"
      />
    </div>
  );
}

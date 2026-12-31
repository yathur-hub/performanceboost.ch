/** /referenzen: bestehende Kundenstimmen, wörtlich. Keine Kennzahlen, keine erfundenen Fallstudien. */
import { Visual3D } from '../components/Visual3D';
import React from 'react';
import { TESTIMONIALS_DATA } from '../components/home/ClientTestimonials';
import { Breadcrumb, Container, SectionHeading } from '../components/bp/Blocks';
import { DIVISIONS, type DivisionId } from '../data/divisions';
import { DivisionTeaser } from '../components/divisions/DivisionTeaser';
import { LeadCtaSection } from '../components/bp/Conversion';
import Link from '../components/Link';
import { ReferenceFacts } from '../components/growth/ReferenceFacts';
import { FIELDS_PATH, REFERENCE_FACTS, getField } from '../data/growth';

/** Geschäftsbereiche, die der Wortlaut der jeweiligen Kundenstimme belegt (aus src/data/divisions.ts `testimonials`). */
const divisionsOf = (id: string): DivisionId[] => DIVISIONS.filter((d) => d.testimonials.includes(id)).map((d) => d.id);

export default function ReferencesView() {
  return (
    <div className="space-y-16 md:space-y-28 pb-24 text-slate-800" id="references-view">
      <section className="pt-36 md:pt-40 pb-4 bg-surface/60">
        <Container className="space-y-7">
          <Breadcrumb items={[{ label: 'Startseite', href: '/' }, { label: 'Referenzen' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="hero-enter lg:col-span-8 max-w-3xl space-y-6">
            <h1 className="text-[2rem] sm:text-5xl font-display font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">
              Was unsere Kundinnen und Kunden sagen.
            </h1>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Unternehmerinnen und Unternehmer beschreiben, welche Aufgabe sie hatten, was wir beigetragen haben und was daraus entstanden
              ist. Alle Aussagen sind unverändert und namentlich gezeichnet, auch die kurzen Auszüge über den Zitaten.
            </p>
          </div>
          <div className="hidden lg:flex lg:col-span-4 justify-center rocket-in">
            <Visual3D id="trophy" priority sizes="220px" className="h-72 w-auto animate-float" />
          </div>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {TESTIMONIALS_DATA.map((t) => (
              <li key={t.id} className="bg-surface border border-line/80 rounded-3xl p-7 sm:p-9 flex flex-col gap-6 shadow-[var(--shadow-premium-sm)]">
                <div className="flex items-center gap-4">
                  {t.imageUrl ? (
                    <img
                      src={t.imageUrl}
                      alt={`Porträt ${t.name}`}
                      loading="lazy"
                      decoding="async"
                      width={56}
                      height={56}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-full object-cover border border-slate-200"
                    />
                  ) : (
                    <span className="w-14 h-14 rounded-full bg-[#686CFA]/10 text-accent-strong font-display font-bold flex items-center justify-center" aria-hidden="true">
                      {t.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}
                    </span>
                  )}
                  <div>
                    <h2 className="font-display font-semibold text-slate-900">{t.company}</h2>
                    <p className="text-xs text-slate-500">
                      {t.name}, {t.role}
                    </p>
                  </div>
                </div>
                <ReferenceFacts id={t.id} />
                <blockquote className="text-body-sm text-slate-700 leading-relaxed">«{t.quote}»</blockquote>
                {divisionsOf(t.id).length > 0 && (
                  <p className="text-xs text-slate-500">
                    Beteiligte Kompetenzen:{' '}
                    {divisionsOf(t.id).map((id, i) => {
                      const d = DIVISIONS.find((x) => x.id === id)!;
                      return (
                        <React.Fragment key={id}>
                          {i > 0 && ', '}
                          <Link href={d.path} className="font-semibold hover:text-accent-strong" style={{ color: d.accent }}>{d.label}</Link>
                        </React.Fragment>
                      );
                    })}
                  </p>
                )}
                <div className="mt-auto flex flex-wrap gap-2" aria-label="Wachstumsfelder" role="group">
                  {(REFERENCE_FACTS[t.id]?.fields ?? []).map((id) => (
                    <Link key={id} href={`${FIELDS_PATH}#${id}`} className="inline-flex items-center min-h-11 text-xs font-semibold text-slate-700 border border-line rounded-full px-3.5 hover:border-[#686CFA]/60 hover:text-white transition-colors">
                      {getField(id).short}
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section>
        <Container className="space-y-8">
          <SectionHeading title="Die Kompetenzen dahinter" intro="Vier Bereiche, einzeln buchbar oder zusammen als externe Wachstumsabteilung. Für Media liegen noch keine Referenzen vor, die ersten Formate sind in Vorbereitung." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DIVISIONS.map((d) => (
              <React.Fragment key={d.id}>
                <DivisionTeaser division={d} text={d.cardDesc} />
              </React.Fragment>
            ))}
          </div>
        </Container>
      </section>

      <LeadCtaSection formLocation="referenzen" title="Was möchten Sie als Nächstes angehen?" ctaLabel="Ausgangslage besprechen" />
    </div>
  );
}

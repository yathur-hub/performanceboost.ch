/**
 * Seite eines Geschäftsbereichs: /marketing, /studios, /media, /technology (Dachmarke, docs/dachmarke/01-konzept.md).
 * Inhalte aus src/data/divisions.ts; Fachabschnitte zu KI und Agenten aus src/data/serviceAreas.ts (Marketing, Technology).
 *
 * Gemeinsamer Aufbau, eigene Schwerpunkte:
 * Hero · Positionierung · Leistungen · [KI im Bereich: Marketing/Technology] · Anwendungsfälle (illustrativ) · Arbeitsweise ·
 * [Redaktionelle Qualitätsstandards: Media] · [Ausblick/Arbeitsproben: Studios, Media] · [eigene Praxis: Technology] · Referenzen ·
 * [Checks/Ratgeber, Branchen: Marketing/Technology] · FAQ · Zusammenspiel mit den anderen Bereichen · Abschluss.
 * Media hat einen eigenen Abschluss: redaktionelle Anliegen per E-Mail, Aufträge über die Formularstrecke.
 */
import React from 'react';
import { ArrowRight, Bot, ShieldCheck, RotateCcw, Mail, Clock } from 'lucide-react';
import { getDivision, DIVISIONS, type Division, type DivisionId } from '../data/divisions';
import { MEDIA_SERVICES } from '../data/mediaServices';

const MEDIA_TOPICS = MEDIA_SERVICES.find((m) => m.slug === 'publishing')!.applications.items;
import { AREAS, OWN_PRACTICE, type ServiceArea } from '../data/serviceAreas';
import { SOLUTIONS_SECTORS } from '../data/solutionsData';
import { TESTIMONIALS_DATA } from '../components/home/ClientTestimonials';
import { Breadcrumb, Container, CtaButton, FaqList, ResourceLinks, SectionHeading, ToolLinks } from '../components/bp/Blocks';
import { LeadCtaSection } from '../components/bp/Conversion';
import { DivisionMark } from '../components/divisions/DivisionMark';
import { DivisionTeaser } from '../components/divisions/DivisionTeaser';
import { BrandVisual } from '../components/BrandVisual';
import { VISUAL_BY_DIVISION } from '../components/Visual3D';
import { RevenueSystemGraphic } from '../components/home/RevenueSystemGraphic';
import Link from '../components/Link';
import { FieldContext } from '../components/growth/FieldContext';
import { SITE } from '../config/site';
import { trackEvent } from '../lib/analytics';

/** Fachabschnitte «KI und Agenten» aus den früheren Bereichen (Wortlaut beibehalten). */
const AGENTIC_SOURCES: Partial<Record<DivisionId, ServiceArea['id'][]>> = {
  marketing: ['marketing'],
  technology: ['sales', 'prozesse'],
};
const AGENTIC_GROUP_LABEL: Record<string, string> = { marketing: 'Im Marketing', sales: 'Im Vertrieb', prozesse: 'In Abläufen' };

export default function DivisionView({ id }: { id: DivisionId }) {
  const d = getDivision(id);
  const others = DIVISIONS.filter((x) => x.id !== id);
  const isMedia = id === 'media';
  const agenticAreas = (AGENTIC_SOURCES[id] ?? []).map((aid) => AREAS.find((a) => a.id === aid)).filter((a): a is ServiceArea => Boolean(a?.agentic));
  const insight = id === 'marketing' ? AREAS.find((a) => a.id === 'marketing')?.insight : id === 'technology' ? AREAS.find((a) => a.id === 'prozesse')?.insight : undefined;
  const testimonials = d.testimonials.map((tid) => TESTIMONIALS_DATA.find((t) => t.id === tid)).filter((t): t is (typeof TESTIMONIALS_DATA)[number] => Boolean(t));
  const style = { ['--division' as string]: d.accent } as React.CSSProperties;

  return (
    <div className={`division division-${id} space-y-16 md:space-y-28 pb-24 text-slate-800`} id={`division-${id}`} style={style}>
      {/* HERO */}
      <section className="pt-36 md:pt-40 pb-4 bg-surface/60 division-hero">
        <Container className="space-y-7">
          <Breadcrumb items={[{ label: 'Startseite', href: '/' }, { label: 'Leistungen', href: '/leistungen' }, { label: d.label }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="hero-enter lg:col-span-8 max-w-4xl space-y-6">
              <p className="inline-flex items-center gap-3">
                <DivisionMark id={id} className="w-11 h-11" />
                <span className="text-sm font-semibold text-slate-500">
                  performanceboost <span lang="en" className="division-label font-display">{d.label}</span>
                  <span className="hidden sm:inline text-slate-400"> · {d.tagline}</span>
                </span>
              </p>
              <h1
                lang={d.hero.lang}
                className={`division-h1 font-display font-semibold tracking-tight text-slate-900 text-balance ${d.hero.lines ? 'text-[2.6rem] sm:text-6xl leading-[1.02]' : 'text-[2rem] sm:text-5xl leading-[1.1]'}`}
              >
                {d.hero.lines ? d.hero.lines.map((l, i) => <span key={l} className={`block ${i > 0 ? 'text-[var(--division)]' : ''}`}>{l}</span>) : d.hero.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">{d.hero.intro}</p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 pt-2">
                <CtaButton label={d.cta.label} location={`bereich_${id}_hero`} pageSlug={id} />
                {/* Kein Hash-Link: ein Hash-Wechsel löst popstate aus und würde die Scroll-Wiederherstellung der App starten. */}
                <button
                  type="button"
                  onClick={() => document.getElementById('leistungen')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
                  className="pbx-link whitespace-nowrap cursor-pointer"
                >
                  {isMedia ? 'Leistungsbereiche ansehen' : 'Leistungen ansehen'} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="hidden lg:flex lg:col-span-4 justify-center">
              <DivisionMark id={id} className="w-64 h-64 division-emblem" framed={false} />
            </div>
          </div>
        </Container>
      </section>

      {/* POSITIONIERUNG */}
      <section>
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading title={d.positioning.title} />
          </div>
          <div className="lg:col-span-7 space-y-5">
            {d.positioning.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="text-body text-slate-700 leading-relaxed">{p}</p>
            ))}
          </div>
        </Container>
      </section>

      {/* SYSTEMDIAGRAMM (Technology): Marketing, Vertrieb und Ergebnis um Systeme und Abläufe */}
      {id === 'technology' && (
        <section>
          <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-32">
              <SectionHeading title="Marketing und Vertrieb brauchen dieselbe Grundlage" />
              <p className="text-body text-slate-700 leading-relaxed">
                Der Vertrieb kann nur abschliessen, was das Marketing an passenden Anfragen bringt, und das Marketing wird nur besser,
                wenn es erfährt, welche Anfragen zu Aufträgen werden. Getragen wird beides von Systemen, Daten und Abläufen. Wählen Sie
                einen Knoten, um zu sehen, was dort passiert und wer entscheidet.
              </p>
            </div>
            <div className="lg:col-span-7 min-w-0">
              <RevenueSystemGraphic />
            </div>
          </Container>
        </section>
      )}

      {/* LEISTUNGEN */}
      <section id="leistungen" className="scroll-mt-28">
        <Container className="space-y-10">
          <SectionHeading title={isMedia ? 'Vier Leistungsbereiche' : `Leistungen von ${d.name}`} intro={d.cardDesc} />
          {d.offerings.map((g) => (
            <div key={g.label} className="space-y-4">
              <h3 className="division-group text-sm font-bold uppercase tracking-wider text-slate-500 font-display">{g.label}</h3>
              <ul className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${d.id === 'studios' && g.items.length === 4 ? '' : 'lg:grid-cols-3'}`}>
                {g.items.map((o) => (
                  <li key={o.title}>
                    {o.href ? (
                      <Link
                        href={o.href}
                        className="division-card group flex flex-col h-full bg-surface border border-line/80 rounded-2xl p-6 transition-colors hover:border-[var(--division)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#686CFA]/30"
                      >
                        <span className="font-display font-semibold text-slate-900 leading-snug group-hover:text-white">{o.title}</span>
                        <span className="mt-2 text-body-sm text-slate-600 leading-relaxed">{o.desc}</span>
                        <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-bold text-accent-strong">
                          Mehr erfahren <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </Link>
                    ) : (
                      <div className="division-card flex flex-col h-full bg-surface/60 border border-line/60 rounded-2xl p-6">
                        <span className="font-display font-semibold text-slate-900 leading-snug">{o.title}</span>
                        <span className="mt-2 text-body-sm text-slate-600 leading-relaxed">{o.desc}</span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>

      {/* EINORDNUNG MIT INFOGRAFIK (Marketing, Technology) */}
      {insight && (
        <section>
          <Container className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="md:col-span-5 lg:col-span-4 max-w-sm md:max-w-none mx-auto w-full">
              <BrandVisual id={insight.visual} sizes="(min-width: 1024px) 400px, (min-width: 768px) 40vw, 92vw" />
            </div>
            <div className="md:col-span-7 lg:col-span-8 space-y-4 max-w-2xl">
              <SectionHeading title={insight.title} />
              <p className="text-body text-slate-600 leading-relaxed">{insight.text}</p>
            </div>
          </Container>
        </section>
      )}

      {/* KI UND AGENTEN IM BEREICH (Marketing, Technology) */}
      {agenticAreas.length > 0 && (
        <section className="bg-surface border-y border-line/40 py-16 md:py-24">
          <Container className="space-y-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <SectionHeading
                title={id === 'technology' ? 'Regel, KI oder Agent: was wohin gehört' : 'Wo KI und Agenten im Marketing mitarbeiten'}
                intro={
                  id === 'technology'
                    ? 'Wir wählen pro Schritt die einfachste Lösung, die verlässlich funktioniert. Agenten übernehmen Vorarbeit, Ihr Team entscheidet und gibt frei.'
                    : agenticAreas[0].agentic!.intro
                }
              />
              <Link href="/leistungen/ki-im-unternehmen" className="text-xs font-bold text-[#686CFA] hover:text-accent-strong inline-flex items-center gap-1.5 shrink-0">
                AI Governance: Regeln für Agenten <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
            {agenticAreas.map((a) => (
              <div key={a.id} className="space-y-4">
                {agenticAreas.length > 1 && <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 font-display">{AGENTIC_GROUP_LABEL[a.id]}</h3>}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {a.agentic!.items.map((it) => (
                    <div key={it.task} className="rounded-3xl border border-line/80 bg-canvas/50 p-7 flex flex-col">
                      <span className="w-9 h-9 rounded-xl bg-[#686CFA]/10 text-[#686CFA] flex items-center justify-center">
                        <Bot className="w-4.5 h-4.5" aria-hidden="true" />
                      </span>
                      <h4 className="mt-4 font-display font-semibold text-slate-900">{it.task}</h4>
                      <p className="mt-2 text-body-sm text-slate-600 leading-relaxed">{it.desc}</p>
                      <p className="mt-auto pt-4 flex gap-2 text-xs font-semibold text-slate-800 leading-relaxed">
                        <ShieldCheck className="w-4 h-4 text-[#686CFA] shrink-0" aria-hidden="true" /> {it.human}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Container>
        </section>
      )}

      {/* ANWENDUNGSFÄLLE (illustrativ, nicht bei Media: dort zeigen die Leistungsseiten Beispiele) */}
      {!isMedia && (
      <section>
        <Container className="space-y-8">
          <div className="space-y-3">
            <SectionHeading title={isMedia ? 'Beispiele für Formate' : 'Wofür Unternehmen uns beauftragen'} />
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {isMedia ? 'Beispiele zur Veranschaulichung, keine veröffentlichten Beiträge' : 'Beispiele zur Veranschaulichung, keine Kundenprojekte'}
            </p>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {d.useCases.map((u) => (
              <li key={u.title} className="division-usecase bg-surface border border-line/80 rounded-3xl p-7 space-y-2">
                <h3 className="font-display font-semibold text-slate-900 leading-snug">{u.title}</h3>
                <p className="text-body-sm text-slate-600 leading-relaxed">{u.desc}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      )}

      {/* ARBEITSWEISE */}
      <section>
        <Container className="space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <SectionHeading title={d.method.title} intro={d.method.intro} />
            {(id === 'marketing' || id === 'technology') && (
              <Link href="/ansatz" className="text-xs font-bold text-[#686CFA] hover:text-accent-strong inline-flex items-center gap-1.5 shrink-0">
                Mehr zur Arbeitsweise <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {d.method.steps.map((s, i) => (
              <li key={s.label} className="division-step rounded-3xl border border-line/80 bg-surface p-6">
                <span className="flex items-center justify-between">
                  <span className="division-num text-[11px] font-bold font-mono">0{i + 1}</span>
                  {d.method.recurringFrom !== undefined && i >= d.method.recurringFrom && (
                    <RotateCcw className="w-4 h-4 text-slate-400" aria-label="wiederkehrend" />
                  )}
                </span>
                <p lang="en" className="mt-3 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">{s.label}</p>
                <h3 className="mt-1 font-display font-semibold text-slate-900 leading-snug">{s.title}</h3>
                <p className="mt-2 text-body-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
          {d.method.note && <p className="text-body-sm text-slate-500 leading-relaxed max-w-3xl">{d.method.note}</p>}
        </Container>
      </section>

      {/* MEDIA: Themen im Fokus und Abgrenzung zu Studios und Marketing */}
      {isMedia && (
        <>
          <section>
            <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
              <div className="lg:col-span-4">
                <SectionHeading title="Themen im Fokus" intro="Ein Ausgangspunkt, keine abschliessende Liste." />
              </div>
              <dl className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-10">
                {MEDIA_TOPICS.map((t) => (
                  <div key={t.title} className="border-t border-line py-5">
                    <dt className="division-serif text-lg text-slate-900">{t.title}</dt>
                    <dd className="mt-1.5 text-body-sm text-slate-600 leading-relaxed">{t.desc}</dd>
                  </div>
                ))}
              </dl>
            </Container>
          </section>
          <section>
            <Container className="space-y-8">
              <SectionHeading
                title="Media und die anderen Bereiche"
                intro="Media verantwortet, welche Inhalte entwickelt, untersucht und vermittelt werden. Studios verantwortet, wie sie kreativ und audiovisuell umgesetzt werden. Das ist eine Orientierung, keine starre Trennung. Beide lassen sich einzeln beauftragen."
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { id: 'media' as const, title: 'Media · Was', points: ['Inhaltliche Konzeption und Themen', 'Recherche, Quellen und Interviews', 'Redaktionelle Aufbereitung', 'Personenmarken und Thought Leadership', 'Medienformate und Publikation'] },
                  { id: 'studios' as const, title: 'Studios · Wie', points: ['Kreativkonzeption und Gestaltung', 'Filmproduktion und Fotografie', 'Licht, Ton und Kamera', 'Postproduktion', 'Audiovisuelle Auftragsproduktionen'] },
                  { id: 'marketing' as const, title: 'Marketing und Technology', points: ['Verbreitung und Zielgruppen', 'Kampagnen und Social Selling', 'Websites und digitale Publikationen', 'Newsletter, CRM und Anfrageprozesse'] },
                ].map((c) => (
                  <div key={c.id} className="border-t-2 pt-5 space-y-3" style={{ borderColor: getDivision(c.id).accent }}>
                    <h3 lang="en" className="flex items-center gap-3 text-xl font-display font-semibold text-slate-900">
                      <DivisionMark id={c.id} className="w-8 h-8" /> {c.title}
                    </h3>
                    <ul className="space-y-2">
                      {c.points.map((pt) => (
                        <li key={pt} className="text-body-sm text-slate-600 leading-relaxed">{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="text-body-sm text-slate-500 leading-relaxed max-w-3xl">
                Ein Beispiel: Ein recherchebasiertes Videointerview verantwortet Media inhaltlich, Studios übernimmt die Produktion. Ein Markenfilm
                mit Interviews bleibt eine Produktion von Studios, auch wenn dabei redaktionelle Gesprächstechniken zum Einsatz kommen.
              </p>
            </Container>
          </section>
        </>
      )}

      {/* REDAKTIONELLE QUALITÄTSSTANDARDS (Media) */}
      {d.principles && (
        <section id="qualitaetsstandards" className="scroll-mt-28 bg-surface border-y border-line/40 py-16 md:py-24">
          <Container className="space-y-8">
            <SectionHeading title={d.principles.title} intro={d.principles.intro} />
            <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
              {d.principles.items.map((p) => (
                <div key={p.title} className="border-t border-line pt-5">
                  <dt className="division-serif text-lg text-slate-900">{p.title}</dt>
                  <dd className="mt-2 text-body-sm text-slate-600 leading-relaxed">{p.desc}</dd>
                </div>
              ))}
            </dl>
            {d.principles.note && <p className="text-xs text-slate-500 leading-relaxed max-w-3xl">{d.principles.note}</p>}
            <Link href="/media/qualitaetsstandards" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#686CFA] hover:text-accent-strong">
              Qualitätsstandards im Detail <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </Container>
        </section>
      )}

      {/* AUSBLICK / ARBEITSPROBEN */}
      {d.outlook && (
        <section>
          <Container className="space-y-8">
            <SectionHeading title={d.outlook.title} intro={d.outlook.intro} />
            {d.outlook.items.length > 0 && (
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {d.outlook.items.map((o) => (
                  <li key={o.title} className="rounded-3xl border border-dashed border-line-strong p-7 space-y-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {o.status}
                    </span>
                    <h3 className="font-display font-semibold text-slate-900">{o.title}</h3>
                    <p className="text-body-sm text-slate-600 leading-relaxed">{o.desc}</p>
                  </li>
                ))}
              </ul>
            )}
          </Container>
        </section>
      )}

      {/* EIGENE PRAXIS (Technology) */}
      {id === 'technology' && (
        <section>
          <Container className="space-y-8">
            <SectionHeading title={OWN_PRACTICE.title} intro={OWN_PRACTICE.intro} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {OWN_PRACTICE.items.map((it) => (
                <div key={it.title} className="bg-surface border border-line/80 rounded-3xl p-7 sm:p-8 space-y-2">
                  <h3 className="font-display font-semibold text-slate-900">{it.title}</h3>
                  <p className="text-body-sm text-slate-600 leading-relaxed">{it.desc}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* REFERENZEN (nur bestehende, wörtliche Kundenstimmen) */}
      {testimonials.length > 0 && (
        <section>
          <Container className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <SectionHeading title="Was Kundinnen und Kunden sagen" />
              <Link href="/referenzen" className="text-xs font-bold text-[#686CFA] hover:text-accent-strong inline-flex items-center gap-1.5 shrink-0">
                Alle Referenzen <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {testimonials.slice(0, 2).map((t) => (
                <li key={t.id}>
                  <figure className="h-full bg-surface border border-line/80 rounded-3xl p-7 sm:p-8 flex flex-col gap-5">
                    <blockquote className="text-body-sm text-slate-700 leading-relaxed">«{t.quote}»</blockquote>
                    <figcaption className="mt-auto text-sm">
                      <span className="font-semibold text-slate-900">{t.name}</span>
                      <span className="text-slate-500">, {t.role}, {t.company}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* CHECKS UND RATGEBER (Marketing, Technology) */}
      {Boolean(d.tools?.length || d.resources?.length) && (
        <section>
          <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {d.tools?.length ? (
              <div className="lg:col-span-7 space-y-6">
                <SectionHeading title="Passende Checks aus der Skill-Factory" />
                <ToolLinks ids={d.tools} />
              </div>
            ) : null}
            {d.resources?.length ? (
              <div className="lg:col-span-5 space-y-4">
                <h2 className="text-lg font-display font-semibold text-slate-900">Aus dem Ratgeber</h2>
                <ResourceLinks slugs={d.resources} />
              </div>
            ) : null}
          </Container>
        </section>
      )}

      {/* BRANCHEN (Marketing) */}
      {id === 'marketing' && (
        <section>
          <Container className="space-y-6">
            <SectionHeading title="Kundengewinnung für Ihre Branche" intro="Für jede Branche beschreiben wir die typischen Hürden bei der Neukundengewinnung, unser Vorgehen und einen passenden Rechner." />
            <ul className="flex flex-wrap gap-2.5">
              {Object.values(SOLUTIONS_SECTORS).map((sector) => (
                <li key={sector.slug}>
                  <Link
                    href={`/loesungen/${sector.slug}`}
                    className="inline-block text-sm font-semibold text-slate-700 bg-surface border border-slate-200 rounded-full px-4 py-2 hover:border-[#686CFA]/50 hover:text-accent-strong transition-colors"
                  >
                    {sector.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* FAQ */}
      <section>
        <Container className="max-w-4xl space-y-8">
          <SectionHeading title={`Fragen zu ${d.label}`} />
          <FaqList items={d.faq} />
        </Container>
      </section>

      {/* ZUSAMMENSPIEL */}
      <section>
        <Container className="space-y-8">
          <SectionHeading
            title="Eigenständig, und bei Bedarf zusammen"
            intro={`${d.label} lässt sich einzeln beauftragen. Wenn ein Vorhaben mehr braucht, arbeiten die Bereiche im selben Projekt, mit einer Ansprechperson.`}
          />
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {others.map((o) => (
              <li key={o.id}>
                <DivisionTeaser division={o} text={d.crossLinks.find((c) => c.to === o.id)?.text ?? o.role} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* EINORDNUNG IN DIE WACHSTUMSABTEILUNG: bewusst nicht bei Media (redaktionelle Unabhängigkeit) */}
      {!isMedia && <FieldContext />}

      {/* ABSCHLUSS */}
      {isMedia ? <MediaContact d={d} /> : <LeadCtaSection formLocation={`bereich_${id}`} title={d.cta.title} intro={d.cta.text} ctaLabel={d.cta.label} visual={VISUAL_BY_DIVISION[id]} />}
    </div>
  );
}

/** Abschluss der Media-Seite: redaktionelle Anliegen per E-Mail (kein CRM-Lead), Aufträge über die Strecke «Anfrage an Media». */
function MediaContact({ d }: { d: Division }) {
  return (
    <section id="lead-cta" className="scroll-mt-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-deep text-white rounded-3xl p-8 sm:p-10 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-display font-semibold leading-tight">{d.cta.title}</h2>
            <p className="text-body text-slate-300 leading-relaxed">{d.cta.text}</p>
            <a
              href={`mailto:${SITE.email}?subject=${encodeURIComponent('Redaktion: ')}`}
              onClick={() => trackEvent('cta_click', { cta_location: 'bereich_media_redaktion', cta_target: 'mailto', page_slug: 'media' })}
              className="btn-press inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-full bg-[#686CFA] hover:bg-[#5a5fe0] text-white font-display font-semibold"
            >
              <Mail className="w-4 h-4" aria-hidden="true" /> {SITE.email}
            </a>
            <p className="text-xs text-slate-400 leading-relaxed">
              Bitte senden Sie vertrauliche Unterlagen nicht ungefragt. Wir melden uns und besprechen mit Ihnen einen geeigneten Weg.
            </p>
          </div>
          <div className="bg-surface border border-line/80 rounded-3xl p-8 sm:p-10 space-y-5">
            <h2 className="text-xl sm:text-2xl font-display font-semibold text-slate-900 leading-tight">Inhalte im Auftrag</h2>
            <p className="text-body-sm text-slate-600 leading-relaxed">
              Für Corporate Publishing, Filme oder Fachbeiträge im Auftrag Ihres Unternehmens nutzen Sie bitte die Anfrage. Diese Inhalte
              sind Auftragskommunikation und werden als solche gekennzeichnet.
            </p>
            <CtaButton label="Auftrag anfragen" location="bereich_media_auftrag" pageSlug="media" variant="light" />
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Leistungsseite unter einem Geschäftsbereich: Studios (/studios/<slug>, src/data/studioServices.ts) und
 * Media (/media/<slug>, src/data/mediaServices.ts). Gemeinsame Gestaltung (editorial: Linien und Typografie statt
 * Kartenraster), Reihenfolge der Abschnitte pro Seite über `order`, damit die Seiten unterschiedlich aufgebaut sind.
 * Media: Serifenschrift (division-media), Hero ohne Vertriebs-Versprechen, Abschluss mit E-Mail für redaktionelle Anliegen
 * (kein CRM-Lead) und optional Formular für Auftragsarbeiten.
 */
import { VISUAL_BY_DIVISION } from '../components/Visual3D';
import React from 'react';
import { ArrowRight, ArrowDown, Mail } from 'lucide-react';
import { STUDIO_SERVICES } from '../data/studioServices';
import { MEDIA_SERVICES } from '../data/mediaServices';
import type { ServicePage, StudioSectionKey } from '../data/servicePages';
import { getDivision } from '../data/divisions';
import { SITE } from '../config/site';
import { trackEvent } from '../lib/analytics';
import { MediaFrame } from '../components/divisions/MediaFrame';
import { TESTIMONIALS_DATA } from '../components/home/ClientTestimonials';
import { Breadcrumb, Container, CtaButton, FaqList, SectionHeading } from '../components/bp/Blocks';
import { HeroTrust, LeadCtaSection } from '../components/bp/Conversion';
import { DivisionMark } from '../components/divisions/DivisionMark';
import { StudioFrame } from '../components/divisions/StudioFrame';
import Link from '../components/Link';

const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

type StudioService = ServicePage;
const PAGES = { studios: STUDIO_SERVICES, media: MEDIA_SERVICES } as const;

export default function ServicePageView({ division: divisionId, slug }: { division: 'studios' | 'media'; slug: string }) {
  const all = PAGES[divisionId];
  const s = all.find((x) => x.slug === slug)!;
  const division = getDivision(divisionId);
  const isMedia = divisionId === 'media';
  const siblings = all.filter((x) => x.slug !== slug);

  const sections: Record<StudioSectionKey, React.ReactNode> = {
    intro: <Intro s={s} />,
    offerings: <Offerings s={s} />,
    distinction: s.distinction ? <Distinction s={s} /> : null,
    applications: <Applications s={s} />,
    approach: <Approach s={s} />,
    day: s.day ? <Day s={s} /> : null,
    process: <Process s={s} />,
    deliverables: <Deliverables s={s} />,
    media: s.media.length ? <MediaGallery s={s} /> : null,
    principles: s.principles ? <PagePrinciples s={s} /> : null,
    outlook: s.outlook ? <Outlook s={s} /> : null,
    reference: s.testimonial ? <Reference s={s} /> : null,
    cross: <Cross s={s} />,
    faq: (
      <section>
        <Container className="max-w-4xl space-y-8">
          <SectionHeading title={`Fragen zu ${s.name}`} />
          <FaqList items={s.faq} />
        </Container>
      </section>
    ),
  };

  return (
    <div
      className={`division division-${divisionId} space-y-16 md:space-y-28 pb-24 text-slate-800`}
      id={`${divisionId}-${slug}`}
      style={{ ['--division' as string]: division.accent } as React.CSSProperties}
    >
      {/* HERO */}
      <section className="pt-36 md:pt-40 pb-10 bg-surface/60 division-hero">
        <Container className="space-y-7">
          <Breadcrumb items={[{ label: 'Startseite', href: '/' }, { label: division.label, href: division.path }, { label: s.name }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="hero-enter lg:col-span-7 space-y-6">
              <p className="inline-flex items-center gap-3">
                <DivisionMark id={divisionId} className="w-10 h-10" />
                <span className="text-sm font-semibold text-slate-500">
                  performanceboost <span lang="en" className="division-label">{division.label}</span> <span className="text-slate-400">·</span>{' '}
                  <span lang="en" className="text-slate-700">{s.name}</span>
                </span>
              </p>
              <h1 className="division-h1 text-[2rem] sm:text-5xl font-display font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{s.hero.title}</h1>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">{s.hero.intro}</p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 pt-2">
                {s.contact ? (
                  <EditorialMailButton label={s.hero.ctaLabel} subject={s.contact.subject} location={`${divisionId}_${slug}_hero`} />
                ) : (
                  <CtaButton label={s.hero.ctaLabel} location={`${divisionId}_${slug}_hero`} pageSlug={slug} />
                )}
                <button type="button" onClick={() => scrollToId('ablauf')} className="pbx-link whitespace-nowrap cursor-pointer">
                  {isMedia ? 'So entsteht ein Beitrag' : 'So läuft eine Produktion ab'} <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              {isMedia ? (
                <p className="text-sm text-slate-500">
                  Eigene redaktionelle Formate sind nicht käuflich, Auftragsarbeiten gekennzeichnet.{' '}
                  <Link href="/media/qualitaetsstandards" className="font-semibold text-accent-strong hover:text-white underline underline-offset-4">
                    Qualitätsstandards
                  </Link>
                </p>
              ) : (
                <HeroTrust />
              )}
            </div>
            <div className="lg:col-span-5">
              {isMedia ? (
                <MediaFrame variant={s.frame as 'column' | 'transcript' | 'logbook' | 'masthead'} className="max-w-[520px] mx-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.45)]" />
              ) : (
                <StudioFrame variant={s.frame as 'cinema' | 'formats' | 'portrait' | 'contact'} className="max-w-[520px] mx-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.45)]" />
              )}
            </div>
          </div>
        </Container>
      </section>

      {s.order.map((key) => (
        <React.Fragment key={key}>{sections[key]}</React.Fragment>
      ))}

      {/* WEITERE STUDIOS-LEISTUNGEN */}
      <section>
        <Container className="space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <SectionHeading title={isMedia ? 'Weitere Leistungsbereiche von Media' : 'Weitere Leistungen von Studios'} />
            <Link href={division.path} className="text-xs font-bold text-[#686CFA] hover:text-accent-strong inline-flex items-center gap-1.5 shrink-0">
              Zu {division.name} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-3 border-t border-line">
            {siblings.map((x) => (
              <li key={x.slug} className="border-b md:border-b-0 md:border-r last:border-r-0 border-line">
                <Link href={x.path} className="group block h-full p-6 md:p-7 hover:bg-surface transition-colors">
                  <span lang="en" className="block font-display font-semibold text-slate-900 group-hover:text-accent-strong transition-colors">{x.name}</span>
                  <span className="block mt-2 text-body-sm text-slate-600 leading-relaxed">{x.teaser}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#686CFA]">
                    Mehr erfahren <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {s.contact ? (
        <EditorialContact s={s} location={`${divisionId}_${slug}`} />
      ) : (
        <LeadCtaSection formLocation={`${divisionId}_${slug}`} title={s.cta.title} intro={s.cta.text} ctaLabel={s.cta.label} visual={VISUAL_BY_DIVISION[divisionId]} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------ */

function Intro({ s }: { s: StudioService }) {
  return (
    <section>
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-7 space-y-5">
          <SectionHeading title={s.intro.title} />
          {s.intro.paragraphs.map((p) => (
            <p key={p.slice(0, 32)} className="text-body text-slate-700 leading-relaxed">{p}</p>
          ))}
        </div>
        <aside className="lg:col-span-5 lg:pt-2">
          <div className="border-l-2 border-[var(--division)] pl-6 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 font-display">{s.intro.audienceTitle}</h3>
            <ul className="space-y-3">
              {s.intro.audience.map((a) => (
                <li key={a} className="text-body-sm text-slate-700 leading-relaxed">{a}</li>
              ))}
            </ul>
          </div>
        </aside>
      </Container>
    </section>
  );
}

function Offerings({ s }: { s: StudioService }) {
  return (
    <section>
      <Container className="space-y-10">
        <SectionHeading title={s.offerings.title} intro={s.offerings.intro} />
        <div className="space-y-12">
          {s.offerings.groups.map((g) => (
            <div key={g.label} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              <h3 className="division-group self-start lg:col-span-3 text-sm font-bold uppercase tracking-wider text-slate-500 font-display lg:pt-5">{g.label}</h3>
              <dl className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-x-10">
                {g.items.map((it) => (
                  <div key={it.title} className="border-t border-line py-5">
                    <dt className="font-display font-semibold text-slate-900 text-lg leading-snug">{it.title}</dt>
                    <dd className="mt-2 text-body-sm text-slate-600 leading-relaxed">{it.desc}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Distinction({ s }: { s: StudioService }) {
  const d = s.distinction!;
  return (
    <section className="bg-surface border-y border-line/40 py-16 md:py-24">
      <Container className="space-y-10">
        <SectionHeading title={d.title} intro={d.intro} />
        <div className={`grid grid-cols-1 gap-8 ${d.columns.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
          {d.columns.map((c) => (
            <div key={c.title} className="border-t-2 border-[var(--division)] pt-6 space-y-3">
              <h3 className="text-xl font-display font-semibold text-slate-900">{c.title}</h3>
              <p className="text-body-sm text-slate-700 leading-relaxed">{c.desc}</p>
              <ul className="space-y-2 pt-1">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3 text-body-sm text-slate-600 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--division)] shrink-0 mt-2" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {d.note && <p className="text-body-sm text-slate-500 leading-relaxed max-w-3xl">{d.note}</p>}
      </Container>
    </section>
  );
}

function Applications({ s }: { s: StudioService }) {
  return (
    <section>
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32 space-y-4">
            <SectionHeading title={s.applications.title} intro={s.applications.intro} />
            {s.applications.note && <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{s.applications.note}</p>}
          </div>
        </div>
        <ol className="lg:col-span-8">
          {s.applications.items.map((a, i) => (
            <li key={a.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-6">
              <span className="division-num font-mono text-sm font-bold pt-0.5">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="block font-display font-semibold text-slate-900 text-lg">{a.title}</span>
                <span className="block mt-1.5 text-body-sm text-slate-600 leading-relaxed">{a.desc}</span>
              </span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Approach({ s }: { s: StudioService }) {
  return (
    <section>
      <Container className="space-y-10">
        <SectionHeading title={s.approach.title} intro={s.approach.intro} />
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 ${s.approach.items.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {s.approach.items.map((a) => (
            <div key={a.title} className="space-y-2">
              <h3 className="font-display font-semibold text-slate-900 text-lg leading-snug flex items-center gap-3">
                <span className="w-6 h-px bg-[var(--division)]" aria-hidden="true" /> {a.title}
              </h3>
              <p className="text-body-sm text-slate-600 leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Day({ s }: { s: StudioService }) {
  const d = s.day!;
  return (
    <section className="bg-surface border-y border-line/40 py-16 md:py-24">
      <Container className="space-y-10">
        <SectionHeading title={d.title} intro={d.intro} />
        <ol className="grid grid-cols-1 md:grid-cols-5 gap-0 border-t border-line">
          {d.slots.map((slot, i) => (
            <li key={slot.time} className="relative border-b md:border-b-0 md:border-r last:border-r-0 border-line p-5 md:p-6 space-y-2">
              <span className="block font-mono text-[11px] font-bold uppercase tracking-wider division-num">{slot.time}</span>
              <span className="block font-display font-semibold text-slate-900">{slot.title}</span>
              <span className="block text-body-sm text-slate-600 leading-relaxed">{slot.desc}</span>
              <span className="hidden md:block absolute -top-[5px] left-6 w-2.5 h-2.5 rounded-full bg-[var(--division)]" aria-hidden="true" data-i={i} />
            </li>
          ))}
        </ol>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{d.note}</p>
      </Container>
    </section>
  );
}

function Process({ s }: { s: StudioService }) {
  return (
    <section id="ablauf" className="scroll-mt-28">
      <Container className="space-y-10">
        <SectionHeading title={s.process.title} intro={s.process.intro} />
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {s.process.steps.map((st, i) => (
            <li key={st.label} className="border-t-2 border-[var(--division)] pt-5">
              <span className="flex items-baseline gap-3">
                <span className="division-num font-mono text-2xl font-bold">{String(i + 1).padStart(2, '0')}</span>
                <span lang="en" className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">{st.label}</span>
              </span>
              <h3 className="mt-3 font-display font-semibold text-slate-900 text-lg">{st.title}</h3>
              <p className="mt-2 text-body-sm text-slate-600 leading-relaxed">{st.desc}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Deliverables({ s }: { s: StudioService }) {
  return (
    <section>
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
        <div className="lg:col-span-4 space-y-4">
          <SectionHeading title={s.deliverables.title} intro={s.deliverables.intro} />
        </div>
        <div className="lg:col-span-8 space-y-5">
          <dl>
            {s.deliverables.items.map((d) => (
              <div key={d.title} className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-line py-5">
                <dt className="font-display font-semibold text-slate-900">{d.title}</dt>
                {d.format ? <dd className="sm:row-span-2 font-mono text-[11px] font-bold tracking-wider text-slate-400 sm:text-right sm:pt-1">{d.format}</dd> : <dd className="hidden sm:block" />}
                <dd className="text-body-sm text-slate-600 leading-relaxed">{d.desc}</dd>
              </div>
            ))}
          </dl>
          <p className="text-body-sm text-slate-500 leading-relaxed border-t border-line pt-5">{s.deliverables.note}</p>
        </div>
      </Container>
    </section>
  );
}

/** Vorbereitet für freigegebenes eigenes Material (src/data/studioServices.ts `media`). */
function MediaGallery({ s }: { s: StudioService }) {
  return (
    <section>
      <Container className="space-y-8">
        <SectionHeading title="Arbeiten" />
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {s.media.map((m) => (
            <li key={m.src}>
              <figure className="space-y-3">
                <div className="overflow-hidden rounded-2xl border border-line bg-surface" style={{ aspectRatio: m.aspect }}>
                  {m.type === 'video' ? (
                    <video src={m.src} poster={m.poster} controls preload="metadata" className="w-full h-full object-cover" aria-label={m.alt} />
                  ) : (
                    <img src={m.src} alt={m.alt} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  )}
                </div>
                {m.caption && <figcaption className="text-xs text-slate-500">{m.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Reference({ s }: { s: StudioService }) {
  const t = TESTIMONIALS_DATA.find((x) => x.id === s.testimonial!.id);
  if (!t) return null;
  return (
    <section>
      <Container className="max-w-4xl">
        <figure className="border-l-2 border-[var(--division)] pl-6 sm:pl-10 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Aus der Zusammenarbeit · {s.testimonial!.context}</p>
          <blockquote className="text-lg sm:text-xl text-slate-800 leading-relaxed font-display">«{t.quote}»</blockquote>
          <figcaption className="flex items-center justify-between gap-4 flex-wrap text-sm">
            <span>
              <span className="font-semibold text-slate-900">{t.name}</span>
              <span className="text-slate-500">, {t.role}, {t.company}</span>
            </span>
            <Link href="/referenzen" className="text-xs font-bold text-[#686CFA] inline-flex items-center gap-1">
              Alle Referenzen <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

function Cross({ s }: { s: StudioService }) {
  return (
    <section>
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
        <div className="lg:col-span-4">
          <SectionHeading title={s.cross.title} intro={s.cross.intro} />
        </div>
        <ul className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {s.cross.items.map((c) => (
            <li key={c.href + c.title}>
              <Link href={c.href} className="group flex h-full gap-4 border-t border-line pt-5">
                <DivisionMark id={c.to} className="w-9 h-9 shrink-0" />
                <span>
                  <span className="block font-display font-semibold text-slate-900 group-hover:text-accent-strong transition-colors">{c.title}</span>
                  <span className="block mt-1.5 text-body-sm text-slate-600 leading-relaxed">{c.desc}</span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#686CFA]">
                    Mehr erfahren <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function PagePrinciples({ s }: { s: StudioService }) {
  const p = s.principles!;
  return (
    <section className="bg-surface border-y border-line/40 py-16 md:py-20">
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
        <div className="lg:col-span-4 space-y-4">
          <SectionHeading title={p.title} intro={p.intro} />
          <Link href="/media/qualitaetsstandards" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#686CFA] hover:text-accent-strong">
            Alle Qualitätsstandards <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
        <dl className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {p.items.map((it) => (
            <div key={it.title} className="border-t border-line pt-5">
              <dt className="division-serif text-lg text-slate-900">{it.title}</dt>
              <dd className="mt-2 text-body-sm text-slate-600 leading-relaxed">{it.desc}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

function Outlook({ s }: { s: StudioService }) {
  const o = s.outlook!;
  return (
    <section>
      <Container className="max-w-4xl">
        <div className="border-l-2 border-[var(--division)] pl-6 sm:pl-10 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-display font-semibold text-slate-900 tracking-tight">{o.title}</h2>
          <p className="text-body text-slate-600 leading-relaxed">{o.intro}</p>
        </div>
      </Container>
    </section>
  );
}

/** E-Mail statt Formular: redaktionelle Anliegen werden nicht als Vertriebs-Lead erfasst. */
function EditorialMailButton({ label, subject, location }: { label: string; subject: string; location: string }) {
  return (
    <a
      href={`mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`}
      onClick={() => trackEvent('cta_click', { cta_location: location, cta_target: 'mailto' })}
      className="btn-press w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-7 py-3.5 rounded-full bg-[#686CFA] hover:bg-[#5a5fe0] text-white font-display font-semibold whitespace-nowrap"
    >
      <Mail className="w-4.5 h-4.5" aria-hidden="true" /> {label}
    </a>
  );
}

function EditorialContact({ s, location }: { s: StudioService; location: string }) {
  const c = s.contact!;
  return (
    <section id="lead-cta" className="scroll-mt-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-deep text-white rounded-3xl p-8 sm:p-10 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-display font-semibold leading-tight">{s.cta.title}</h2>
            <p className="text-body text-slate-300 leading-relaxed">{s.cta.text}</p>
            <EditorialMailButton label={s.cta.label} subject={c.subject} location={`${location}_abschluss`} />
            <p className="text-xs text-slate-400 leading-relaxed">
              {SITE.email} · Bitte senden Sie vertrauliche Unterlagen nicht ungefragt. Wir melden uns und besprechen mit Ihnen einen geeigneten Weg.
            </p>
          </div>
          {c.commissionLabel && (
            <div className="lg:col-span-5 border border-line rounded-3xl p-8 sm:p-10 space-y-5">
              <h2 className="text-xl font-display font-semibold text-slate-900 leading-tight">Auftragsarbeiten</h2>
              <p className="text-body-sm text-slate-600 leading-relaxed">{c.commissionText}</p>
              <CtaButton label={c.commissionLabel} location={`${location}_auftrag`} pageSlug={s.slug} variant="light" />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

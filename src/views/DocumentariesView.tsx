/**
 * /studios/dokumentarische-unternehmensfilme (Documentaries & Interviews), Inhalte aus src/data/documentaries.ts.
 *
 * Gestaltungsregeln: wenige grosse Bilder ohne Rahmen, Schatten und runde Ecken; Text steht neben dem Bild, nur Hero und
 * Abschluss legen ihn darüber; Linien statt Karten. Stile mit Präfix `dx-` in src/styles/documentaries.css.
 */
import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronDown } from 'lucide-react';
import { DOCUMENTARIES as D, type InlineLink, type PageImage } from '../data/documentaries';
import { getDivision } from '../data/divisions';
import { Breadcrumb, Container, CtaButton } from '../components/bp/Blocks';
import Link from '../components/Link';

const DIR = '/images/studios/documentaries/';
const MOBILE = '(max-width: 767px)';
const avif = (i: Pick<PageImage, 'name' | 'widths'>) => i.widths.map((w) => `${DIR}${i.name}-${w}.avif ${w}w`).join(', ');
const webp = (i: Pick<PageImage, 'name' | 'fallback'>) => `${DIR}${i.name}-${i.fallback}.webp`;

/** Bild mit AVIF-Stufen, WebP-Rückfall und optional eigener mobiler Fassung. Füllt seinen Rahmen. */
function Picture({ image, sizes, eager = false }: { image: PageImage; sizes: string; eager?: boolean }) {
  const m = image.mobile;
  return (
    <picture>
      {m && <source media={MOBILE} type="image/avif" srcSet={avif(m)} sizes="100vw" />}
      {m && <source media={MOBILE} type="image/webp" srcSet={webp(m)} />}
      <source type="image/avif" srcSet={avif(image)} sizes={sizes} />
      <img
        src={webp(image)}
        alt={image.alt}
        width={image.w}
        height={image.h}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        className="dx-img"
        style={{ '--pos': image.position, '--pos-m': m?.position ?? image.position } as React.CSSProperties}
      />
    </picture>
  );
}

/** Setzt ein Wort des Textes als internen Link. */
function LinkedText({ text, link }: { text: string; link?: InlineLink }) {
  if (!link || !text.includes(link.label)) return <>{text}</>;
  const at = text.indexOf(link.label);
  return (
    <>
      {text.slice(0, at)}
      <Link href={link.href} className="dx-link">{link.label}</Link>
      {text.slice(at + link.label.length)}
    </>
  );
}

const Cta = ({ position }: { position: string }) => <CtaButton label={D.ctaLabel} location={`studios_${D.slug}_${position}`} pageSlug={D.slug} />;

function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  el.focus({ preventScroll: true });
}

export default function DocumentariesView() {
  const division = getDivision('studios');
  const [interview, documentary, customer, people] = D.formats;

  // Direktlinks auf ein Format (z. B. aus Offerten oder Anzeigen): erst nach dem Start der App scrollen
  useEffect(() => {
    const target = D.formats.find((f) => `#${f.id}` === window.location.hash);
    if (!target) return;
    const t = window.setTimeout(() => document.getElementById(target.id)?.scrollIntoView({ behavior: 'instant' }), 120);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="division division-studios dx text-slate-700" id="studios-documentaries" style={{ ['--division' as string]: division.accent } as React.CSSProperties}>
      {/* HERO */}
      <section className="dx-stage dx-stage--hero">
        <Picture image={D.hero.image} sizes="100vw" eager />
        <div className="dx-shade dx-shade--top" aria-hidden="true" />
        <Container className="dx-stage-text">
          <p className="dx-label text-slate-900">
            performanceboost <span className="division-label">{division.label}</span> · <span lang="en">{D.name}</span>
          </p>
          <h1 className="mt-5">
            <span className="dx-claim" lang="en">
              <span className="pbx-line"><span>{D.hero.claim[0]}</span></span>{' '}
              <span className="pbx-line"><span className="dx-claim-accent" style={{ '--d': '110ms' } as React.CSSProperties}>{D.hero.claim[1]}</span></span>
            </span>{' '}
            <span className="dx-h1b">{D.hero.title}</span>
          </h1>
          <p className="mt-4 max-w-[38rem] text-slate-850">{D.hero.intro}</p>
          <div className="mt-7"><Cta position="hero" /></div>
        </Container>
      </section>
      <div className="dx-perforation" aria-hidden="true" />
      <Container className="pt-5 pb-16 lg:pb-28">
        <Breadcrumb items={[{ label: 'Startseite', href: '/' }, { label: division.label, href: division.path }, { label: D.name }]} />
      </Container>

      {/* VIER FORMATE: je Format eine eigene Komposition */}
      <section className="pb-14 lg:pb-20">
        <Container className="dx-grid">
          <h2 className="dx-h2 lg:col-span-7">{D.formatsTitle}</h2>
          <ul className="lg:col-start-9 lg:col-span-4" aria-label="Formate">
            {D.formats.map((f) => (
              <li key={f.id}>
                <a
                  href={`#${f.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(f.id);
                  }}
                  className="dx-jump"
                >
                  <span lang="en">{f.title}</span> <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="dx-space" id={interview.id} tabIndex={-1} aria-labelledby={`${interview.id}-h`}>
        <Container className="dx-grid lg:items-end">
          <div className="dx-media dx-bleed aspect-video lg:col-span-7 xl:col-span-8"><Picture image={interview.images[0]} sizes="(min-width: 1024px) 62vw, 100vw" /></div>
          <FormatText f={interview} className="lg:col-span-5 xl:col-span-4" />
        </Container>
      </section>

      <section className="dx-space" id={documentary.id} tabIndex={-1} aria-labelledby={`${documentary.id}-h`}>
        <div className="dx-media dx-scope"><Picture image={documentary.images[0]} sizes="100vw" /></div>
        <Container className="dx-grid mt-7 md:mt-10">
          <div className="md:col-span-5">
            <FormatHead f={documentary} />
          </div>
          <div className="md:col-start-7 md:col-span-6">
            <FormatBody f={documentary} />
          </div>
        </Container>
      </section>

      <section className="dx-space" id={customer.id} tabIndex={-1} aria-labelledby={`${customer.id}-h`}>
        <Container className="dx-grid">
          <div className="dx-media dx-bleed aspect-[4/5] md:col-span-5"><Picture image={customer.images[0]} sizes="(min-width: 768px) 40vw, 100vw" /></div>
          <div className="md:col-span-7 lg:pt-20">
            <FormatText f={customer} className="lg:pl-12 md:pb-12" />
            <div className="dx-media aspect-[3/2] hidden md:block"><Picture image={customer.images[1]} sizes="(min-width: 768px) 55vw, 1px" /></div>
          </div>
        </Container>
      </section>

      <section className="dx-space" id={people.id} tabIndex={-1} aria-labelledby={`${people.id}-h`}>
        <Container className="dx-grid md:items-center">
          <div className="dx-media dx-bleed aspect-[4/5] md:order-2 md:col-start-7 md:col-span-6"><Picture image={people.images[0]} sizes="(min-width: 768px) 48vw, 100vw" /></div>
          <div className="md:order-1 md:row-start-1 md:col-start-1 md:col-span-5">
            <FormatText f={people} />
            <div className="dx-media aspect-square w-[62%] mt-12 hidden md:block"><Picture image={people.images[1]} sizes="(min-width: 768px) 26vw, 1px" /></div>
          </div>
        </Container>
      </section>

      <Occasions />

      {/* ANSATZ */}
      <section className="dx-space pt-0">
        <figure className="dx-figure" data-rv-skip>
          <div className="dx-media dx-wide"><Picture image={D.approach.image} sizes="100vw" /></div>
          <figcaption className="dx-note max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3">{D.imageNote}</figcaption>
        </figure>
        <Container className="mt-12 lg:mt-20">
          <div className="dx-grid">
            <h2 className="dx-h2 lg:col-span-6">{D.approach.title}</h2>
            <div className="lg:col-start-8 lg:col-span-5 space-y-4">
              {D.approach.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </div>
          <div className="dx-grid mt-12 lg:mt-20 lg:gap-y-14">
            {D.approach.items.map((it, i) => (
              <div key={it.title} className={`border-t border-line-strong pt-5 md:col-span-6 ${i % 2 ? 'lg:col-start-8 lg:col-span-5' : 'lg:col-span-6'}`}>
                <h3 className="dx-h3">{it.title}</h3>
                <p className="mt-2.5"><LinkedText text={it.text} link={it.link} /></p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* PROZESS */}
      <section className="dx-space" id="ablauf">
        <Container>
          <h2 className="dx-h2">{D.process.title}</h2>
          <ol className="mt-10 lg:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {D.process.steps.map((s, i) => (
              <li key={s.label} className="border-t-2 border-[var(--division)] pt-5">
                <span className="flex items-baseline gap-3">
                  <span className="division-num font-mono text-2xl font-bold">{String(i + 1).padStart(2, '0')}</span>
                  <span className="dx-label" lang={i ? 'en' : undefined}>{s.label}</span>
                </span>
                <h3 className="dx-h3 mt-3">{s.title}</h3>
                <p className="mt-2 text-body-sm">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <section className="dx-space">
        <Container className="dx-grid">
          <h2 className="dx-h2 dx-h2--sm lg:col-span-4">{D.faqTitle}</h2>
          <div className="lg:col-start-6 lg:col-span-7 border-b border-line">
            {D.faq.map((f) => (
              <details key={f.q} className="group border-t border-line">
                <summary className="flex justify-between items-center gap-4 min-h-14 py-4 cursor-pointer list-none font-semibold text-slate-900 hover:text-accent-strong transition-colors [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="pb-6 pr-8"><LinkedText text={f.a} link={f.link} /></p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* ABSCHLUSS: dieselbe Person wie im Hero, einen Moment später */}
      <section className="dx-stage dx-stage--end" id="lead-cta" data-rv-skip>
        <Picture image={D.cta.image} sizes="100vw" />
        <Container className="dx-stage-text">
          <h2 className="dx-h2 max-w-[44rem]">{D.cta.title}</h2>
          <p className="mt-5 max-w-[35rem] text-slate-850">{D.cta.text}</p>
          <div className="mt-8"><Cta position="cta" /></div>
        </Container>
      </section>
      <Container className="pt-6 pb-16 space-y-2">
        <p className="dx-note">
          Auch bei performanceboost:{' '}
          {D.related.map((r, i) => (
            <React.Fragment key={r.href}>
              {i > 0 && ' · '}
              <Link href={r.href} className="dx-link">{r.label}</Link>
            </React.Fragment>
          ))}
        </p>
        <p className="dx-note">Bilder auf dieser Seite: {D.imageNote}</p>
      </Container>
    </div>
  );
}

type Format = (typeof D.formats)[number];

const FormatHead = ({ f }: { f: Format }) => (
  <>
    <h3 className="dx-h2 dx-h2--format" id={`${f.id}-h`} lang="en">{f.title}</h3>
    <p className="dx-lead mt-3.5">{f.lead}</p>
  </>
);

const FormatBody = ({ f }: { f: Format }) => (
  <>
    <p>{f.text}</p>
    <p className="mt-4 text-slate-500 text-body-sm"><LinkedText text={f.use} link={f.useLink} /></p>
  </>
);

const FormatText = ({ f, className = '' }: { f: Format; className?: string }) => (
  <div className={className}>
    <FormatHead f={f} />
    <div className="mt-4"><FormatBody f={f} /></div>
  </div>
);

/**
 * Anlässe: Die Zeile in Bildschirmmitte oder unter der Maus bestimmt das Bild rechts. Alle Texte sind immer sichtbar,
 * die Zeilen sind bewusst keine Links. Unter 768 px ein einzelnes Bild über der Liste.
 */
function Occasions() {
  const o = D.occasions;
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!list.current || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.index))),
      { rootMargin: '-48% 0px -48% 0px' },
    );
    list.current.querySelectorAll('li').forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <section className="bg-surface py-20 lg:py-32 mb-0">
      <Container>
        <h2 className="dx-h2 max-w-[46rem]">{o.title}</h2>
        <p className="mt-5">{o.intro}</p>
        <div className="dx-media dx-bleed aspect-[3/2] mt-10 md:hidden"><Picture image={o.mobileImage} sizes="100vw" /></div>
        <div className="dx-grid mt-8 md:mt-14" data-rv-skip>
          <div className="md:col-span-7">
            <ul ref={list}>
              {o.items.map((it, i) => (
                <li key={it.title} data-index={i} onMouseEnter={() => setActive(i)} className={`dx-occasion ${i === active ? 'is-active' : ''}`}>
                  <h3 className="dx-h3 dx-h3--lg">{it.title}</h3>
                  <p className="mt-2 max-w-[34rem]">{it.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 lg:mt-10"><Cta position="anlaesse" /></div>
          </div>
          <div className="hidden md:block md:col-start-8 md:col-span-5 lg:col-start-9 lg:col-span-4">
            <div className="sticky top-28">
              <div className="dx-media aspect-[4/5]">
                {o.items.map((it, i) => (
                  <div key={it.title} className={`dx-swap ${i === active ? 'is-active' : ''}`} aria-hidden={i !== active}>
                    <Picture image={it.image} sizes="(min-width: 768px) 36vw, 1px" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

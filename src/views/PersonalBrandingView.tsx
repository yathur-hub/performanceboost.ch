/**
 * /media/personal-branding: Personal Branding & Thought Leadership (performanceboost Media).
 * Inhalte: src/data/personalBranding.ts. Gestaltung im Media-Stil (Serifen für Zwischentitel), Linien statt Kartenraster.
 * Kommerzielle Leistung: Abschluss über die Formularstrecke `personalbranding` (nicht die redaktionelle E-Mail).
 */
import React from 'react';
import { ArrowRight, ArrowDown, RotateCcw, Check } from 'lucide-react';
import { PERSONAL_BRANDING as PB } from '../data/personalBranding';
import { getDivision } from '../data/divisions';
import { Breadcrumb, Container, CtaButton, FaqList, SectionHeading } from '../components/bp/Blocks';
import { HeroTrust, LeadCtaSection } from '../components/bp/Conversion';
import { DivisionMark } from '../components/divisions/DivisionMark';
import Link from '../components/Link';

const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

export default function PersonalBrandingView() {
  const media = getDivision('media');
  return (
    <div
      className="division division-media space-y-16 md:space-y-28 pb-24 text-slate-800"
      id="media-personal-branding"
      style={{ ['--division' as string]: media.accent } as React.CSSProperties}
    >
      {/* HERO */}
      <section className="pt-36 md:pt-40 pb-10 bg-surface/60">
        <Container className="space-y-7">
          <Breadcrumb items={[{ label: 'Startseite', href: '/' }, { label: 'Media', href: '/media' }, { label: PB.navLabel }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="hero-enter lg:col-span-7 space-y-6">
              <p className="inline-flex items-center gap-3">
                <DivisionMark id="media" className="w-10 h-10" />
                <span lang="en" className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.18em] text-slate-500">{PB.hero.eyebrow}</span>
              </p>
              <h1 lang="en" className="division-h1 text-[2.4rem] sm:text-6xl font-display font-semibold tracking-tight text-slate-900 leading-[1.05]">
                <span className="block">{PB.hero.lines[0]}</span>
                <span className="block text-[var(--division)]">{PB.hero.lines[1]}</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">{PB.hero.subheadline}</p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 pt-2">
                <CtaButton label={PB.hero.primaryCta} location="media_personal_branding_hero" pageSlug="personal-branding" />
                <button type="button" onClick={() => scrollToId('ansatz')} className="pbx-link whitespace-nowrap cursor-pointer">
                  {PB.hero.secondaryCta} <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <HeroTrust />
            </div>
            <div className="lg:col-span-5">
              <PositioningRings />
            </div>
          </div>
        </Container>
      </section>

      {/* EINFÜHRUNG + BEDEUTUNG */}
      <section>
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-7 space-y-5">
            <SectionHeading title={PB.intro.title} />
            {PB.intro.paragraphs.map((p) => (
              <p key={p.slice(0, 30)} className="text-body text-slate-700 leading-relaxed">{p}</p>
            ))}
          </div>
          <aside className="lg:col-span-5 space-y-5">
            <h2 className="division-serif text-xl text-slate-900">{PB.importance.title}</h2>
            <p className="text-body-sm text-slate-600 leading-relaxed">{PB.importance.intro}</p>
            <dl className="space-y-4">
              {PB.importance.points.map((p) => (
                <div key={p.title} className="border-l-2 border-[var(--division)] pl-4">
                  <dt className="font-display font-semibold text-slate-900">{p.title}</dt>
                  <dd className="mt-1 text-body-sm text-slate-600 leading-relaxed">{p.desc}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </Container>
      </section>

      {/* SECHS KOMPETENZFELDER */}
      <section id="leistungen" className="scroll-mt-28">
        <Container className="space-y-10">
          <SectionHeading
            title="Sechs Kompetenzfelder"
            intro="Von der Positionierung bis zur Anbindung an Ihr Geschäft. Media führt, Studios, Marketing und Technology kommen dazu, wo es das Mandat verlangt."
          />
          <ol className="border-t border-line">
            {PB.dimensions.map((d) => {
              const partner = 'division' in d && d.division ? getDivision(d.division) : null;
              return (
                <li key={d.id} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 border-b border-line py-10">
                  <div className="lg:col-span-4 space-y-3">
                    <span className="division-num font-mono text-sm font-bold">{d.label}</span>
                    <h3 lang="en" className="division-serif text-2xl text-slate-900 leading-snug">{d.title}</h3>
                    <p className="text-body-sm text-slate-700 leading-relaxed">{d.lead}</p>
                    {partner && (
                      <p className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
                        <DivisionMark id={partner.id} className="w-6 h-6" /> Mit performanceboost {partner.label}
                      </p>
                    )}
                  </div>
                  <div className="lg:col-span-8 space-y-5">
                    <p className="text-body text-slate-700 leading-relaxed">{d.why}</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                      {d.services.map((s) => (
                        <li key={s} className="flex gap-2.5 text-body-sm text-slate-600 leading-relaxed">
                          <Check className="w-4 h-4 text-[var(--division)] shrink-0 mt-1" aria-hidden="true" /> {s}
                        </li>
                      ))}
                    </ul>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                      <p className="text-body-sm text-slate-600 leading-relaxed">
                        <span className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1">Beispiel</span>
                        {d.example}
                      </p>
                      <p className="text-body-sm text-slate-600 leading-relaxed">
                        <span className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1">Mögliche Ergebnisse</span>
                        {d.results}
                      </p>
                    </div>
                    {'link' in d && d.link && (
                      <Link href={d.link.href} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#686CFA] hover:text-accent-strong">
                        {d.link.label} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Beispiele zur Veranschaulichung, keine Kundenprojekte</p>
        </Container>
      </section>

      {/* ZIELGRUPPEN */}
      <section>
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading
              title="Für wen wir Personenmarken entwickeln"
              intro="Für Menschen, deren berufliche Wirkung davon abhängt, wie andere sie wahrnehmen, und die eine glaubwürdige, langfristig tragfähige Personenmarke aufbauen möchten."
            />
          </div>
          <dl className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {PB.audiences.map((a) => (
              <div key={a.title} className="border-t border-line py-5">
                <dt className="font-display font-semibold text-slate-900">{a.title}</dt>
                <dd className="mt-1.5 text-body-sm text-slate-600 leading-relaxed">{a.desc}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* WIRKUNGSKETTE */}
      <section className="bg-surface border-y border-line/40 py-16 md:py-24">
        <Container className="space-y-10">
          <SectionHeading title={PB.impact.title} intro={PB.impact.intro} />
          <ImpactChain />
        </Container>
      </section>

      {/* ZUSAMMENSPIEL DER BEREICHE */}
      <section>
        <Container className="space-y-10">
          <SectionHeading title={PB.collaboration.title} intro={PB.collaboration.intro} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PB.collaboration.roles.map((r, i) => {
              const d = getDivision(r.division);
              return (
                <div key={r.division} className="border-t-2 pt-5 space-y-3" style={{ borderColor: d.accent }}>
                  <p className="flex items-center gap-3">
                    <DivisionMark id={d.id} className="w-9 h-9" />
                    <span>
                      <span lang="en" className="block font-display font-semibold text-slate-900">{d.label}</span>
                      {i === 0 && <span className="block text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--division)]">Federführung</span>}
                    </span>
                  </p>
                  <h3 className="text-body-sm font-semibold text-slate-800">{r.title}</h3>
                  <ul className="space-y-1.5">
                    {r.points.map((p) => (
                      <li key={p} className="text-body-sm text-slate-600">{p}</li>
                    ))}
                  </ul>
                  <Link href={d.path} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#686CFA] hover:text-accent-strong">
                    Zu {d.label} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ANSATZ */}
      <section id="ansatz" className="scroll-mt-28">
        <Container className="space-y-10">
          <SectionHeading title={PB.method.title} intro={PB.method.intro} />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-10">
            {PB.method.phases.map((p, i) => (
              <li key={p.label} className="border-t-2 border-[var(--division)] pt-5">
                <span className="flex items-center justify-between">
                  <span className="division-num font-mono text-2xl font-bold">{String(i + 1).padStart(2, '0')}</span>
                  {i >= 3 && <RotateCcw className="w-4 h-4 text-slate-400" aria-label="wiederkehrend" />}
                </span>
                <p lang="en" className="mt-3 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">{p.label}</p>
                <h3 className="mt-1 font-display font-semibold text-slate-900">{p.title}</h3>
                <ul className="mt-3 space-y-1.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="text-body-sm text-slate-600 leading-relaxed">{pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ZUSAMMENARBEITSMODELLE */}
      <section>
        <Container className="space-y-10">
          <SectionHeading title={PB.models.title} intro={PB.models.intro} />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PB.models.items.map((m, i) => (
              <div key={m.title} className={`rounded-3xl p-7 sm:p-8 flex flex-col gap-3 ${i === 2 ? 'bg-deep text-white' : 'border border-line'}`}>
                <h3 lang="en" className={`division-serif text-xl ${i === 2 ? 'text-white' : 'text-slate-900'}`}>{m.title}</h3>
                <p className={`text-body-sm font-semibold ${i === 2 ? 'text-[#CBCBFC]' : 'text-accent-strong'}`}>{m.forWhom}</p>
                <p className={`text-body-sm ${i === 2 ? 'text-slate-300' : 'text-slate-600'}`}>{m.desc}</p>
                <ul className="mt-2 space-y-2">
                  {m.parts.map((p) => (
                    <li key={p} className={`flex gap-2.5 text-body-sm leading-relaxed ${i === 2 ? 'text-slate-200' : 'text-slate-700'}`}>
                      <Check className="w-4 h-4 text-[var(--division)] shrink-0 mt-1" aria-hidden="true" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row md:items-center gap-4 border-t border-line pt-6">
            <h3 className="font-display font-semibold text-slate-900 shrink-0">{PB.models.single.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {PB.models.single.items.map((s) => (
                <li key={s} className="text-[13px] font-semibold text-slate-700 border border-line rounded-full px-3 py-1">{s}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ERFOLGSMESSUNG */}
      <section>
        <Container className="space-y-10">
          <SectionHeading title={PB.measurement.title} intro={PB.measurement.intro} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PB.measurement.groups.map((g) => (
              <div key={g.title} className="border-t border-line pt-5">
                <h3 className="division-serif text-lg text-slate-900">{g.title}</h3>
                <ul className="mt-3 space-y-1.5">
                  {g.items.map((it) => (
                    <li key={it} className="text-body-sm text-slate-600">{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* VERANTWORTUNG */}
      <section className="bg-surface border-y border-line/40 py-16 md:py-24">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4 space-y-4">
            <SectionHeading title={PB.responsibility.title} intro={PB.responsibility.intro} />
            <Link href="/media/qualitaetsstandards" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#686CFA] hover:text-accent-strong">
              Redaktionelle Qualitätsstandards <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <dl className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {PB.responsibility.items.map((r) => (
              <div key={r.title} className="border-t border-line pt-4">
                <dt className="font-display font-semibold text-slate-900">{r.title}</dt>
                <dd className="mt-1.5 text-body-sm text-slate-600 leading-relaxed">{r.desc}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* FAQ */}
      <section>
        <Container className="max-w-4xl space-y-8">
          <SectionHeading title="Fragen zu Personal Branding" />
          <FaqList items={PB.faq} />
        </Container>
      </section>

      <LeadCtaSection formLocation="media_personal_branding" title={PB.cta.title} intro={PB.cta.text} ctaLabel={PB.cta.label} visual="fountain-pen" />
    </div>
  );
}

/** Hero-Grafik: Positionierung als Ringe um die Person. Typografisch, ohne Foto (kein freigegebenes Material vorhanden). */
function PositioningRings() {
  const accent = getDivision('media').accent;
  const rings = [
    { r: 74, label: 'Kompetenz · Haltung' },
    { r: 116, label: 'Themen · Kernbotschaften · Tonalität' },
    { r: 160, label: 'Zielgruppe · Kanäle · Netzwerk' },
  ];
  return (
    <svg viewBox="0 0 400 400" className="w-full max-w-[460px] mx-auto h-auto" aria-hidden="true" focusable="false">
      <defs>
        {rings.map((ring, i) => (
          <path key={i} id={`pb-ring-${i}`} d={`M ${200 - ring.r} 200 A ${ring.r} ${ring.r} 0 0 1 ${200 + ring.r} 200`} fill="none" />
        ))}
      </defs>
      {rings.map((ring, i) => (
        <circle key={ring.r} cx="200" cy="200" r={ring.r} fill="none" stroke={i === 0 ? accent : '#34354A'} strokeOpacity={i === 0 ? 0.8 : 1} strokeDasharray={i === 2 ? '3 6' : undefined} />
      ))}
      {rings.map((ring, i) => (
        <text key={`t${i}`} fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="1.2" fill="#9A9BB0">
          <textPath href={`#pb-ring-${i}`} startOffset="50%" textAnchor="middle">{ring.label.toUpperCase()}</textPath>
        </text>
      ))}
      <circle cx="200" cy="200" r="30" fill="#181923" stroke={accent} strokeWidth="1.5" />
      <circle cx="200" cy="192" r="8" fill="none" stroke={accent} strokeWidth="1.5" />
      <path d="M186 214 Q200 200 214 214" fill="none" stroke={accent} strokeWidth="1.5" />
      {[[200 + 160, 200], [200 - 116 * 0.7, 200 + 116 * 0.7], [200 + 74 * 0.7, 200 + 74 * 0.7]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill={accent} opacity={0.9 - i * 0.2} />
      ))}
      <text x="200" y="378" textAnchor="middle" fontFamily="Georgia, serif" fontSize="13" fill="#C9C9D6">Positionierung von innen nach aussen</text>
    </svg>
  );
}

/** Wirkungskette als Zeitstrahl: Desktop waagrecht in zwei Reihen, mobil senkrecht. Mit Rücklauf, weil nicht linear. */
function ImpactChain() {
  const steps = PB.impact.steps;
  return (
    <div className="space-y-6">
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 relative">
        {steps.map((s, i) => (
          <li key={s.title} className="relative pl-10 lg:pl-0 lg:pt-10">
            {/* Linie und Punkt */}
            <span className="absolute left-3 top-1 bottom-[-2rem] w-px bg-line lg:left-0 lg:right-[-1.5rem] lg:top-[11px] lg:bottom-auto lg:h-px lg:w-auto" aria-hidden="true" />
            <span className="absolute left-[7px] top-0 w-3 h-3 rounded-full border-2 border-[var(--division)] bg-canvas lg:left-0 lg:top-[5px]" aria-hidden="true" />
            <span className="division-num font-mono text-[11px] font-bold">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-1 font-display font-semibold text-slate-900">{s.title}</h3>
            <p className="mt-1.5 text-body-sm text-slate-600 leading-relaxed">{s.desc}</p>
          </li>
        ))}
      </ol>
      <p className="flex items-start gap-3 text-body-sm text-slate-500 leading-relaxed max-w-3xl border-t border-line pt-5">
        <RotateCcw className="w-4 h-4 text-[var(--division)] shrink-0 mt-1" aria-hidden="true" />
        Die Stufen beeinflussen sich gegenseitig. Rückmeldungen aus Gesprächen und Anfragen fliessen zurück in Positionierung und Themen. Ergebnisse sind nicht garantiert und brauchen Zeit.
      </p>
    </div>
  );
}

/**
 * Startseite: performanceboost als externe Wachstumsabteilung (docs/wachstumsabteilung/01-strategie.md).
 * Claim «Engineering business growth.» bleibt unverändert, Markentexte in BRAND, Modelltexte in src/data/growth.ts.
 *
 * Dramaturgie: Hero (Claim, Einordnung, Weg zum Wachstum) · Ausgangslage · Growth Operating Model · Wachstumsfelder ·
 * Zusammenarbeitsmodelle · Kundenstimmen · Kompetenzen (vier Bereiche, einzeln buchbar) · Unternehmen und Inhaber ·
 * Fachliche Substanz · FAQ · Performance-Analyse als Abschluss.
 */
import React, { useState, lazy, Suspense } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
const ProblemFinder = lazy(() => import('../components/home/ProblemFinder'));
import { ClientTestimonials } from '../components/home/ClientTestimonials';
import { SITE } from '../config/site';
import Link from '../components/Link';
import { trackEvent } from '../lib/analytics';
import { Container, CtaButton, FaqList, SectionHeading } from '../components/bp/Blocks';
import { BRAND, DIVISIONS } from '../data/divisions';
import { FIELDS_PATH, GROWTH_FIELDS, GROWTH_PATH, OPERATING_MODEL, SITUATION } from '../data/growth';
import { BLOCKERS } from '../data/performanceAnalysis';
import { ScrollStatement } from '../components/system/SystemBlocks';
import { DivisionMark } from '../components/divisions/DivisionMark';
import { GrowthPath } from '../components/growth/GrowthPath';
import { OperatingModel } from '../components/growth/OperatingModel';
import { ModelCards } from '../components/growth/ModelCards';

interface HomeViewProps {
  onNavigate: (path: string) => void;
}

const DIFFERENCES = [
  { title: 'Kurze Entscheidungswege', desc: 'Yathur Nathan führt das Unternehmen und arbeitet selbst an Ihren Projekten, ohne Account Manager dazwischen.' },
  { title: 'Plan und Umsetzung', desc: 'Wer die Strategie mit Ihnen entwickelt, setzt sie auch um. Kampagnen, Filme und Systeme entstehen bei uns.' },
  { title: 'Selbst gebaut und betrieben', desc: 'Unser eigener Betrieb läuft auf den Systemen, die wir empfehlen, von der Anfrage bis zur Rechnung.' },
];

const INSIGHTS = [
  { href: '/labor', title: 'Labor', desc: 'Was wir selbst bauen und betreiben, vom eigenen ERP bis zum Lead-Eingang ohne Abtippen, mit ehrlichem Reifegrad.' },
  { href: '/martech', title: 'MarTech-Wissen', desc: 'Wie CRM, Tracking, Daten und Automatisierung zusammenhängen, erklärt für Entscheidungen im Unternehmen.' },
  { href: '/ressourcen', title: 'Ratgeber', desc: 'Fachbeiträge und Leitfäden zu Kundengewinnung, Vertrieb und Abläufen in KMU.' },
  { href: '/skills', title: 'Skill-Factory', desc: 'Kostenlose Checks und Rechner, mit denen Sie Ihre eigene Situation einschätzen.' },
];

const FAQ = [
  {
    q: 'Was ist performanceboost?',
    a: 'performanceboost ist die externe Wachstumsabteilung für etablierte Schweizer Unternehmen, inhabergeführt und mit Sitz in Fläsch, Graubünden. Wir planen mit der Geschäftsleitung, wie das Unternehmen wachsen soll, und setzen die Massnahmen in Marketing, Vertrieb, Marke und Technologie selbst um.',
  },
  {
    q: 'Was macht eine externe Wachstumsabteilung anders als eine Agentur?',
    a: 'Eine Agentur erledigt vereinbarte Leistungen in ihrem Fachgebiet. Eine Wachstumsabteilung beginnt beim Geschäftsziel, legt fest, welche Massnahmen dafür am meisten bringen, setzt sie um und koordiniert alle Beteiligten. Gemessen wird an Zahlen aus Ihrem Geschäft, zum Beispiel an Aufträgen.',
  },
  {
    q: 'Für welche Unternehmen eignet sich das?',
    a: 'Für etablierte KMU, Dienstleister, B2B-Unternehmen und Onlineshops, die planbarer wachsen möchten und die nötigen Kompetenzen nicht alle selbst aufbauen wollen. Studios arbeitet auch für Organisationen und Einzelpersonen mit eigenständigen Filmprojekten.',
  },
  {
    q: 'Können einzelne Leistungen unabhängig beauftragt werden?',
    a: 'Ja. Eine Filmproduktion, eine Google-Ads-Kampagne oder die Einrichtung eines CRM lassen sich einzeln beauftragen, ohne längere Zusammenarbeit. Studios realisiert auch Filme ohne Werbeziel, etwa Porträts oder Dokumentationen.',
  },
  {
    q: 'Welche Rolle spielen KI und Automatisierung?',
    a: 'Sie nehmen Vorarbeit ab, zum Beispiel beim Einordnen von Anfragen oder beim Auswerten von Zahlen. Oft ist eine einfache Regel die bessere Lösung. Was veröffentlicht wird oder Geld kostet, entscheidet ein Mensch.',
  },
  {
    q: 'Welche Rolle hat Media?',
    a: 'Media entwickelt recherchierte Inhalte, redaktionelle Formate und Personenmarken. In eigenen Formaten entscheidet Media nach inhaltlicher Relevanz, unabhängig von Kundenaufträgen. Inhalte, die ein Unternehmen bezahlt, werden gekennzeichnet und erscheinen nie als redaktioneller Beitrag.',
  },
  {
    q: 'Wie beginnt eine Zusammenarbeit?',
    a: 'Mit einem kostenlosen Gespräch von 30 Minuten. Danach ist die Performance-Analyse der übliche erste Schritt. Bei einem klar umrissenen Projekt erhalten Sie direkt eine schriftliche Offerte mit Umfang, Ergebnis und Festpreis.',
  },
];

const linkClass = 'text-sm font-bold text-[#686CFA] hover:text-accent-strong inline-flex items-center gap-1.5 min-h-11 shrink-0';

export default function HomeView({ onNavigate }: HomeViewProps) {
  const [showProblemFinder, setShowProblemFinder] = useState(false);

  return (
    <div className="space-y-20 md:space-y-32 pb-24 text-slate-800" id="home-view">
      {/* 1 HERO: Claim, Einordnung und der Weg zum Wachstum als Grafik */}
      <section className="pbx pbx-hero relative pt-[8.5rem] sm:pt-40 md:pt-44 pb-16 sm:pb-24 overflow-hidden" data-rv-skip>
        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            <div className="lg:col-span-6">
              <h1 lang="en" className="pbx-h1 pbx-h1--split max-w-[15ch] lg:max-w-none">
                <span className="pbx-line"><span style={{ ['--d' as string]: '80ms' }}>{BRAND.claimLines[0]}</span></span>
                <span className="pbx-line"><span className="pbx-accent" style={{ ['--d' as string]: '200ms' }}>{BRAND.claimLines[1]}</span></span>
              </h1>
              <p className="pbx-seq mt-8 sm:mt-10 font-display font-semibold text-xl sm:text-2xl leading-snug text-slate-900 text-balance lg:max-w-[30rem]" style={{ ['--d' as string]: '420ms' }}>
                {BRAND.category}
              </p>
              <p className="pbx-lead pbx-seq mt-4 lg:max-w-[34rem]" style={{ ['--d' as string]: '520ms' }}>{BRAND.heroSubheadline}</p>
              <div className="pbx-seq mt-9 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-x-6 sm:gap-y-2" style={{ ['--d' as string]: '640ms' }}>
                <Link
                  href="/performance-analyse"
                  data-cta="home_hero_analyse"
                  onClick={() => trackEvent('cta_click', { cta_location: 'home_hero', cta_target: '/performance-analyse', page_slug: 'home' })}
                  className="btn-press w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 max-sm:min-h-[50px] font-display font-semibold max-sm:text-[15px] whitespace-nowrap px-7 py-3.5 max-sm:py-3 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#686CFA]/40 bg-[#686CFA] hover:bg-[#5a5fe0] text-white"
                >
                  Performance-Analyse <ArrowRight className="w-5 h-5 max-sm:w-4 max-sm:h-4" aria-hidden="true" />
                </Link>
                <Link
                  href={GROWTH_PATH}
                  data-cta="home_hero_modell"
                  onClick={() => trackEvent('cta_click', { cta_location: 'home_hero', cta_target: GROWTH_PATH, page_slug: 'home' })}
                  className="pbx-link max-sm:self-center whitespace-nowrap"
                >
                  So arbeiten wir zusammen <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 flex lg:justify-end">
              <GrowthPath />
            </div>
          </div>
        </Container>
      </section>

      {/* 2 GESCHÄFTLICHE AUSGANGSLAGE */}
      <section className="pbx" data-rv-skip>
        <Container>
          <div className="h-px mb-16 sm:mb-24 bg-line" />
          <ScrollStatement className="max-w-5xl" text={SITUATION.statement} />
          <div className="mt-16 sm:mt-24 space-y-10">
            <SectionHeading title={SITUATION.title} intro={SITUATION.intro} />
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-9">
              {SITUATION.items.map((it) => (
                <div key={it.title} className="border-t border-line pt-5">
                  <dt className="font-display font-semibold text-slate-900 leading-snug">{it.title}</dt>
                  <dd className="mt-2 text-body-sm text-slate-600 leading-relaxed">{it.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* 3 GROWTH OPERATING MODEL */}
      <section>
        <Container className="space-y-10">
          <SectionHeading title={OPERATING_MODEL.title} intro={OPERATING_MODEL.intro} />
          <OperatingModel />
        </Container>
      </section>

      {/* 4 WACHSTUMSFELDER: Problem, Hebel, Ergebnis */}
      <section className="bg-surface border-y border-line/40 py-20 md:py-28">
        <Container className="space-y-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <SectionHeading title="Fünf Felder, in denen wir Verantwortung übernehmen" intro="Geordnet nach dem, was in Ihrem Unternehmen passieren soll. Kanäle und Werkzeuge wählen wir danach." />
            <Link href={FIELDS_PATH} className={linkClass}>
              Alle Wachstumsfelder <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div role="list" className="border-b border-line">
            {GROWTH_FIELDS.map((f) => (
              <div role="listitem" key={f.id}>
                <Link
                  href={`${FIELDS_PATH}#${f.id}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-4 border-t border-line py-7 sm:py-8 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#686CFA]/30 rounded-sm"
                >
                  <span className="lg:col-span-5">
                    <span className="flex items-start justify-between gap-4 text-xl font-display font-semibold text-slate-900 leading-snug group-hover:text-accent-strong transition-colors">
                      {f.title}
                      <ArrowRight className="lg:hidden w-4 h-4 mt-1.5 shrink-0 text-[#686CFA]" aria-hidden="true" />
                    </span>
                    <span className="mt-1.5 block text-body-sm text-slate-500 leading-relaxed">«{f.problem}»</span>
                  </span>
                  <span className="lg:col-span-4 block">
                    <span className="block text-xs font-semibold text-accent-strong">Der Hebel</span>
                    <span className="mt-1 block text-body-sm text-slate-700 leading-relaxed">{f.lever}</span>
                  </span>
                  <span className="lg:col-span-3 block">
                    <span className="block text-xs font-semibold text-accent-strong">Das Ergebnis</span>
                    <span className="mt-1 block text-body-sm text-slate-700 leading-relaxed">{f.outcome}</span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
          <p className="text-body-sm text-slate-500 leading-relaxed">
            Sie wissen, was hakt, aber nicht, wo Sie anfangen sollen?{' '}
            <button type="button" onClick={() => setShowProblemFinder(true)} className="font-semibold text-accent-strong hover:text-white underline underline-offset-4 cursor-pointer">
              Welches Problem möchten Sie lösen?
            </button>
          </p>
        </Container>
      </section>

      {/* 5 ZUSAMMENARBEITSMODELLE */}
      <section>
        <Container className="space-y-10">
          <SectionHeading
            title="Vom ersten Überblick bis zur laufenden Führung"
            intro="Drei Arten, mit uns zu arbeiten. Sie entscheiden, wie viel Verantwortung Sie abgeben möchten."
          />
          <ModelCards />
        </Container>
      </section>

      {/* 6 REFERENZEN (Zitate unverändert) */}
      <div className="space-y-6">
        <ClientTestimonials />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/referenzen" className={linkClass}>
            Aufgabe, Beitrag und Ergebnis je Kunde <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* 7 OPERATIVE KOMPETENZEN */}
      <section id="geschaeftsbereiche" className="scroll-mt-28">
        <Container className="space-y-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <SectionHeading
              title="Vier Kompetenzen, eine Verantwortung"
              intro="Hinter der Wachstumsabteilung stehen eigene Fachbereiche. Jeder arbeitet eigenständig und lässt sich auch für ein einzelnes Projekt beauftragen."
            />
            <Link href="/leistungen" className={linkClass}>
              Alle Leistungen <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {DIVISIONS.map((d) => (
              <div key={d.id} className="dv-card" style={{ ['--division' as string]: d.accent } as React.CSSProperties}>
                <Link
                  href={d.path}
                  className="group flex gap-5 h-full rounded-3xl border border-line/80 bg-surface p-6 sm:p-7 transition-colors duration-300 hover:border-[var(--division)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#686CFA]/30"
                >
                  <DivisionMark id={d.id} className="w-12 h-12 shrink-0" />
                  <span className="min-w-0">
                    <span lang="en" className="block text-xl font-display font-semibold text-slate-900">{d.label}</span>
                    <span className="block mt-0.5 text-sm" style={{ color: d.accent }}>{d.competence}</span>
                    <span className="mt-3 block text-body-sm text-slate-600 leading-relaxed">{d.highlights.join(', ')}</span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <CtaButton label="Einzelprojekt besprechen" location="home_kompetenzen" pageSlug="home" variant="light" />
            <p className="text-body-sm text-slate-500 leading-relaxed">Zum Beispiel für einen Film, ein CRM oder eine Kampagne.</p>
          </div>
        </Container>
      </section>

      {/* 8 UNTERNEHMEN UND VERANTWORTUNG */}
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
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-slate-900 leading-tight text-balance">
                Eine Person trägt die Verantwortung, vom Plan bis zum Ergebnis.
              </h2>
              <p className="text-body text-slate-600 leading-relaxed">
                performanceboost wurde von Yathur Nathan gegründet und wird von ihm geführt. Er kommt aus dem Performance Marketing, baut die
                Technik dahinter selbst und produziert Filme und Fotos. So bleibt zusammen, was in vielen Unternehmen auf mehrere
                Dienstleister verteilt ist.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {DIFFERENCES.map((d) => (
                  <li key={d.title} className="border-t border-slate-200 pt-4">
                    <h3 className="text-sm font-bold text-slate-900 font-display leading-snug">{d.title}</h3>
                    <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">{d.desc}</p>
                  </li>
                ))}
              </ul>
              <Link href="/ueber-uns" className={linkClass}>
                Mehr über uns <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 9 FACHLICHE SUBSTANZ */}
      <section>
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading title="Wissen, das Sie prüfen können" intro="Wir zeigen offen, womit wir arbeiten, was funktioniert und was noch im Versuch ist." />
          </div>
          <div className="lg:col-span-8 border-b border-line">
            {INSIGHTS.map((l) => (
              <Link key={l.href} href={l.href} className="group grid grid-cols-[1fr_auto] sm:grid-cols-[12rem_1fr_auto] gap-x-6 gap-y-1 items-baseline border-t border-line py-5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#686CFA]/30 rounded-sm">
                <span className="font-display font-semibold text-slate-900 group-hover:text-accent-strong transition-colors">{l.title}</span>
                <span className="max-sm:order-last max-sm:col-span-2 text-body-sm text-slate-600 leading-relaxed">{l.desc}</span>
                <ArrowRight className="w-4 h-4 text-[#686CFA] self-center" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section>
        <Container className="max-w-4xl space-y-8">
          <SectionHeading align="center" title="Häufige Fragen" />
          <FaqList items={FAQ} />
        </Container>
      </section>

      {/* 10 PERFORMANCE-ANALYSE ALS EINSTIEG */}
      <section>
        <Container>
          <div className="w-full bg-deep text-white rounded-3xl p-8 sm:p-12 md:p-14 shadow-[var(--shadow-premium-lg)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-4xl font-display font-semibold text-white leading-tight text-balance">Finden Sie heraus, wo Ihr Wachstum hängen bleibt.</h2>
              <p className="text-body text-slate-300 leading-relaxed">
                Die Performance-Analyse zeigt in drei Wochen, was Ihr Wachstum bremst, was es Sie kostet und was zuerst zu tun ist. Mit dem
                Plan können Sie selbst weiterarbeiten oder uns die Umsetzung übergeben.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-2">
                <Link
                  href="/performance-analyse"
                  data-cta="home_footer_analyse"
                  onClick={() => trackEvent('cta_click', { cta_location: 'home_footer', cta_target: '/performance-analyse', page_slug: 'home' })}
                  className="btn-press inline-flex items-center justify-center gap-2 min-h-12 font-display font-semibold whitespace-nowrap px-7 py-3.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#686CFA]/40 bg-[#686CFA] hover:bg-[#5a5fe0] text-white"
                >
                  Zur Performance-Analyse <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <CtaButton label="Direkt ins Gespräch" location="home_footer" pageSlug="home" variant="light" />
              </div>
              <p className="text-sm text-slate-300">
                Redaktionelle Anliegen und Medienanfragen bitte an{' '}
                <a href={`mailto:${SITE.email}`} className="font-semibold text-white underline underline-offset-2">
                  {SITE.email}
                </a>
              </p>
            </div>
            <div className="lg:col-span-5 self-center">
              <p className="text-sm font-semibold text-white">Was wir oft antreffen</p>
              <div role="list" className="mt-3">
                {BLOCKERS.map(({ title: t }) => (
                  <p key={t} role="listitem" className="border-t border-white/10 py-3.5 text-sm text-slate-300 leading-relaxed">{t}</p>
                ))}
              </div>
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

/**
 * /media/qualitaetsstandards: redaktionelle Qualitätsstandards von performanceboost Media (Redaktion & Medienformate).
 * Anspruch an die eigene Arbeit, nicht extern zertifiziert. Ersetzt /media/redaktionelle-grundsaetze (301).
 * Gilt für Personal Branding, Auftragsarbeiten und eigene Formate.
 */
import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { QUALITY_STANDARDS, MEDIA_SERVICES } from '../data/mediaServices';
import { PERSONAL_BRANDING } from '../data/personalBranding';
import { getDivision } from '../data/divisions';
import { Breadcrumb, Container, SectionHeading } from '../components/bp/Blocks';
import { DivisionMark } from '../components/divisions/DivisionMark';
import Link from '../components/Link';
import { SITE } from '../config/site';
import { trackEvent } from '../lib/analytics';

export default function QualityStandardsView() {
  const media = getDivision('media');
  const pages = [{ path: PERSONAL_BRANDING.path, name: PERSONAL_BRANDING.name, teaser: PERSONAL_BRANDING.teaser }, ...MEDIA_SERVICES];
  return (
    <div
      className="division division-media space-y-16 md:space-y-24 pb-24 text-slate-800"
      id="media-qualitaetsstandards"
      style={{ ['--division' as string]: media.accent } as React.CSSProperties}
    >
      <section className="pt-36 md:pt-40 pb-6 bg-surface/60">
        <Container className="space-y-7 max-w-4xl">
          <Breadcrumb items={[{ label: 'Startseite', href: '/' }, { label: 'Media', href: '/media' }, { label: 'Qualitätsstandards' }]} />
          <p className="inline-flex items-center gap-3">
            <DivisionMark id="media" className="w-10 h-10" />
            <span className="text-sm font-semibold text-slate-500">
              performanceboost <span lang="en" className="division-label">Media</span> · Redaktion & Medienformate
            </span>
          </p>
          <h1 className="division-h1 text-[2rem] sm:text-5xl font-display font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">
            Redaktionelle Qualitätsstandards
          </h1>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
            Woran wir die Inhalte von performanceboost Media messen, ob wir sie im Auftrag einer Person oder eines Unternehmens erstellen
            oder in eigenen Formaten veröffentlichen. Die Standards beschreiben, wie wir recherchieren, prüfen, darstellen und produzieren.
          </p>
          <p className="text-sm text-slate-500 leading-relaxed border-l-2 border-[var(--division)] pl-4">
            Die Standards sind ein Anspruch an unsere eigene Arbeit. Sie sind nicht extern zertifiziert.
          </p>
        </Container>
      </section>

      <section>
        <Container className="max-w-4xl">
          <ol>
            {QUALITY_STANDARDS.map((q, i) => (
              <li key={q.title} className="grid grid-cols-1 md:grid-cols-[3rem_1fr] gap-x-6 gap-y-2 border-t border-line py-8">
                <span className="division-num font-mono text-sm font-bold pt-1">{String(i + 1).padStart(2, '0')}</span>
                <div className="space-y-3">
                  <h2 className="division-serif text-2xl text-slate-900">{q.title}</h2>
                  <p className="text-body text-slate-700 leading-relaxed">{q.lead}</p>
                  <ul className="space-y-1.5">
                    {q.points.map((p) => (
                      <li key={p} className="flex gap-3 text-body-sm text-slate-600 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--division)] shrink-0 mt-2" aria-hidden="true" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container className="max-w-4xl space-y-6">
          <SectionHeading title="Auftrag und eigene Formate" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-t-2 border-[var(--division)] pt-5 space-y-2">
              <h3 className="font-display font-semibold text-slate-900">Eigene Formate von Media</h3>
              <p className="text-body-sm text-slate-600 leading-relaxed">
                Media entscheidet über Themen, Recherche und Veröffentlichung. Kein Kunde von performanceboost kann einen Beitrag kaufen,
                verhindern oder verändern. Geschäftsbeziehungen zu Personen oder Unternehmen im Beitrag legen wir offen.
              </p>
            </div>
            <div className="border-t-2 border-[var(--division)] pt-5 space-y-2">
              <h3 className="font-display font-semibold text-slate-900">Personal Branding, Auftragsarbeiten und Corporate Publishing</h3>
              <p className="text-body-sm text-slate-600 leading-relaxed">
                Recherche, Faktenorientierung, Authentizität und Rechte gelten ebenso. Themen und Freigabe liegen bei der Person oder dem
                Unternehmen, und die Inhalte erscheinen in deren Namen oder sind als Auftrag gekennzeichnet.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="max-w-4xl">
          <div className="bg-deep text-white rounded-3xl p-8 sm:p-10 space-y-4">
            <h2 className="text-2xl font-display font-semibold">Einen Fehler gefunden?</h2>
            <p className="text-body text-slate-300 leading-relaxed">
              Hinweise auf Fehler nehmen wir per E-Mail entgegen. Wir prüfen jeden Hinweis und berichtigen Fehler sichtbar.
            </p>
            <a
              href={`mailto:${SITE.email}?subject=${encodeURIComponent('Korrekturhinweis: ')}`}
              onClick={() => trackEvent('cta_click', { cta_location: 'media_qualitaetsstandards_korrektur', cta_target: 'mailto' })}
              className="btn-press inline-flex items-center gap-2 min-h-12 px-7 rounded-full bg-[#686CFA] hover:bg-[#5a5fe0] text-white font-display font-semibold"
            >
              <Mail className="w-4 h-4" aria-hidden="true" /> Hinweis senden
            </a>
          </div>
        </Container>
      </section>

      <section>
        <Container className="max-w-4xl space-y-6">
          <SectionHeading title="Leistungsbereiche von Media" />
          <ul className="border-t border-line">
            {pages.map((m) => (
              <li key={m.path} className="border-b border-line">
                <Link href={m.path} className="group flex items-center justify-between gap-6 py-5">
                  <span>
                    <span className="block division-serif text-lg text-slate-900 group-hover:text-accent-strong transition-colors">{m.name}</span>
                    <span className="block mt-1 text-body-sm text-slate-600">{m.teaser}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#686CFA] shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}

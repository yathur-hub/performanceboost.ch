/**
 * Footer: Marke + Claim · Wachstum (Abteilung, Felder, Analyse) · Kompetenzen (vier Bereiche) · Insights · Unternehmen und Kontakt.
 * Einzelleistungen sind bewusst nicht im Footer; sie sind über die Bereichsseiten und /leistungen verlinkt.
 */
import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { SITE } from '../config/site';
import { BRAND, DIVISIONS } from '../data/divisions';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const GROWTH_LINKS = [
  { href: '/wachstumsabteilung', label: 'Externe Wachstumsabteilung' },
  { href: '/wachstumsfelder', label: 'Wachstumsfelder' },
  { href: '/performance-analyse', label: 'Performance-Analyse' },
  { href: '/referenzen', label: 'Referenzen' },
  { href: '/loesungen', label: 'Lösungen nach Branche' },
];

const SERVICE_LINKS = [
  ...DIVISIONS.map((d) => ({ href: d.path, label: d.label })),
  { href: '/leistungen', label: 'Alle Leistungen' },
];

const KNOWLEDGE_LINKS = [
  { href: '/martech', label: 'MarTech-Wissen' },
  { href: '/labor', label: 'Labor' },
  { href: '/werkzeuge', label: 'Werkzeuge' },
  { href: '/ressourcen', label: 'Ratgeber' },
  { href: '/skills', label: 'Skill-Factory' },
];

const COMPANY_LINKS = [
  { href: '/ueber-uns', label: 'Über uns' },
  { href: '/ansatz', label: 'Arbeitsweise' },
  { href: '/kontakt', label: 'Kontakt' },
];

export default function Footer({ onNavigate }: FooterProps) {
  const go = (path: string, e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    onNavigate(path);
    if (path !== '/kontakt') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const linkClass = 'link-underline text-sm text-slate-600 hover:text-accent-strong';
  const headingClass = 'text-sm font-display font-semibold text-slate-900';

  return (
    <footer className="bg-surface border-t border-slate-200 pt-14 pb-10" id="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-10 pb-10 border-b border-slate-200">
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <a href="/" onClick={(e) => go('/', e)} className="inline-block" aria-label="performanceboost Startseite">
              <img
                loading="lazy"
                decoding="async"
                src={SITE.logoUrl}
                alt="performanceboost Logo"
                className="h-[64px] w-auto object-contain -mt-3 -ml-1"
                referrerPolicy="no-referrer"
              />
            </a>
            <p className="text-sm font-display font-semibold text-slate-900 leading-snug max-w-xs" lang="en">
              {BRAND.claim}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xs">
              {BRAND.descriptions.footer}
            </p>
          </div>

          {([
            ['Wachstum', GROWTH_LINKS],
            ['Kompetenzen', SERVICE_LINKS],
            ['Insights', KNOWLEDGE_LINKS],
            ['Unternehmen', COMPANY_LINKS],
          ] as const).map(([heading, links]) => (
            <nav key={heading} aria-label={heading} className="lg:col-span-2 space-y-3">
              <p className={headingClass}>{heading}</p>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} onClick={(e) => go(l.href, e)} className={linkClass}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 lg:col-span-12 lg:border-t lg:border-slate-200 lg:pt-6">
            <p className="sr-only">Kontakt</p>
            <ul className="flex flex-col sm:flex-row gap-x-8 gap-y-2.5 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#686CFA] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {SITE.street}, {SITE.postalCode} {SITE.locality}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#686CFA] shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE.email}`} className={linkClass}>{SITE.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} performanceboost</p>
          <div className="flex gap-5">
            <a href="/impressum" onClick={(e) => go('/impressum', e)} className="hover:text-accent-strong transition-colors">Impressum</a>
            <a href="/datenschutz" onClick={(e) => go('/datenschutz', e)} className="hover:text-accent-strong transition-colors">Datenschutz</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * Navigation: minimaler Header (Logo · «Gespräch anfragen» · Menü-Button) auf allen Breiten,
 * die gesamte Navigation liegt ausschliesslich im Mega-Menü (Entscheid Inhaber, 13.11.2026).
 *
 * Mega-Menü: Panel direkt unter dem Header, öffnet und schliesst per Klick auf den Menü-Button,
 * schliesst mit Escape, Klick auf den abgedunkelten Hintergrund und bei Seitenwechsel.
 * Fokus springt beim Öffnen ins Menü, bleibt darin (Tab-Schleife inkl. Menü-Button) und kehrt beim Schliessen zurück.
 * Informationsarchitektur (externe Wachstumsabteilung, docs/wachstumsabteilung/01-strategie.md): Wachstumsabteilung ·
 * Wachstumsfelder · Kompetenzen (vier Bereiche, Einzelleistungen aufklappbar) · Ergebnisse · Insights · Unternehmen,
 * dazu die Performance-Analyse als hervorgehobener Einstieg.
 */
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowRight, Mail, Plus, Gauge } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion, type Variants } from 'motion/react';
import { EASE_OUT, EASE_EXIT, DURATIONS } from '../lib/motion';
import { SITE } from '../config/site';
import { DIVISIONS } from '../data/divisions';
import { FIELDS_PATH, GROWTH_PATH } from '../data/growth';
import { useContactModal } from '../context/ContactModalContext';
import { trackEvent } from '../lib/analytics';

/** Je ein Menüpunkt pro Seite. Die Abschnitte dieser Seiten stehen bewusst nicht im Menü (Entscheid Inhaber, 31.12.2026). */
const MAIN_LINKS = [
  { href: GROWTH_PATH, label: 'Wachstumsabteilung', desc: 'Wie wir Ihr Wachstum planen, umsetzen und laufend führen' },
  { href: FIELDS_PATH, label: 'Wachstumsfelder', desc: 'Wo Wachstum entsteht oder verloren geht' },
];

const SIDE_GROUPS = [
  {
    label: 'Ergebnisse',
    links: [
      { href: '/referenzen', label: 'Kundenreferenzen' },
      { href: '/loesungen', label: 'Lösungen nach Branche' },
    ],
  },
  {
    label: 'Unternehmen',
    links: [
      { href: '/ueber-uns', label: 'Über performanceboost' },
      { href: '/ansatz', label: 'Arbeitsweise' },
      { href: '/kontakt', label: 'Kontakt' },
    ],
  },
  {
    label: 'Insights',
    links: [
      { href: '/ressourcen', label: 'Ratgeber' },
      { href: '/martech', label: 'MarTech-Wissen' },
      { href: '/labor', label: 'Labor' },
      { href: '/werkzeuge', label: 'Werkzeuge' },
      { href: '/skills', label: 'Skill-Factory' },
    ],
  },
];

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  /** Seite mit randlosem Bild im Hero: Header zuerst transparent, nach 80 px Scrollweg wie gewohnt. */
  overlay?: boolean;
}

export default function Navbar({ currentPath, onNavigate, overlay = false }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Aufgeklappte Gruppe: Einzelleistungen eines Bereichs (alle Breiten)
  const [openArea, setOpenArea] = useState<string | null>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const { openContactModal } = useContactModal();

  const close = useCallback((restoreFocus = true) => {
    setIsOpen(false);
    if (restoreFocus) requestAnimationFrame(() => buttonRef.current?.focus());
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > (overlay ? 80 : 20));
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [overlay]);

  // Höhe des Headers messen: Das Panel beginnt direkt darunter und füllt den Rest des Viewports
  useEffect(() => {
    if (!headerRef.current) return;
    const ro = new ResizeObserver(([entry]) => setHeaderHeight(Math.round(entry.target.getBoundingClientRect().height)));
    ro.observe(headerRef.current);
    return () => ro.disconnect();
  }, []);

  // Hintergrund nicht scrollen, solange das Menü offen ist (Scrollbar-Breite ausgleichen, kein Layoutsprung)
  useEffect(() => {
    if (!isOpen) return;
    const sw = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (sw > 0) {
      document.body.style.paddingRight = `${sw}px`;
      if (headerRef.current) headerRef.current.style.paddingRight = `${sw}px`;
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      if (headerRef.current) headerRef.current.style.paddingRight = '';
    };
  }, [isOpen]);

  // Beim Öffnen: Fokus auf den ersten Link im Menü
  useEffect(() => {
    if (!isOpen) {
      setOpenArea(null);
      return;
    }
    const t = window.setTimeout(() => {
      const nodes: HTMLElement[] = panelRef.current ? Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)) : [];
      const first = nodes.find((el) => el.offsetParent !== null);
      first?.focus();
    }, 30);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  // Seitenwechsel schliesst das Menü
  useEffect(() => {
    setIsOpen(false);
  }, [currentPath]);

  // Escape schliesst, Tab bleibt innerhalb von Menü-Button und Panel
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current || !buttonRef.current) return;
      const items = [buttonRef.current, ...Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))].filter(
        (el) => el.offsetParent !== null || el === buttonRef.current,
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, close]);

  const go = (path: string, e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setIsOpen(false);
    onNavigate(path);
  };

  const openCta = (location: string, e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    trackEvent('cta_click', { cta_location: location, cta_target: 'overlay', page_slug: currentPath });
    setIsOpen(false);
    openContactModal();
  };

  const isCurrent = (href: string) => currentPath === href;
  const linkState = (href: string) =>
    isCurrent(href) ? 'text-accent-strong font-semibold' : 'text-slate-700 hover:text-accent-strong';

  const groupLabel = 'text-sm font-semibold text-slate-500';

  // Mega-Menü: Container gleitet ein, danach erscheinen die Gruppen gestaffelt. Schliessen kürzer und ohne Staffel.
  const panelVariants: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.12 } }, exit: { opacity: 0, transition: { duration: 0.12 } } }
    : {
        hidden: { opacity: 0, y: -14, clipPath: 'inset(0 0 12% 0 round 0 0 32px 32px)' },
        visible: {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0 0 0% 0 round 0 0 32px 32px)',
          transition: { duration: 0.42, ease: EASE_OUT, staggerChildren: 0.06, delayChildren: 0.1 },
        },
        exit: { opacity: 0, y: -10, transition: { duration: DURATIONS.menuExit, ease: EASE_EXIT } },
      };
  const groupVariants: Variants = reduceMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 12 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.46, ease: EASE_OUT } },
      };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled ? 'py-2.5' : 'py-3.5'
      } ${
        isOpen
          ? 'bg-surface border-b border-line'
          : scrolled
            ? 'bg-surface/95 backdrop-blur-md border-b border-slate-200/50 shadow-[0_4px_30px_rgba(0,0,0,0.03)]'
            : overlay
              ? 'bg-transparent border-b border-transparent'
              : 'bg-canvas/95 backdrop-blur-sm border-b border-slate-200/25'
      }`}
      id="main-navigation"
    >
      <div className="max-w-7xl mx-auto pl-[max(var(--page-gutter),env(safe-area-inset-left))] pr-[max(var(--page-gutter),env(safe-area-inset-right))] sm:px-8 lg:px-10">
        <div className="flex justify-between items-center gap-3 min-[380px]:gap-4">
          <a
            href="/"
            onClick={(e) => go('/', e)}
            className="flex items-center gap-2 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#686CFA] rounded-xl shrink-0"
            id="header-brand-logo-link"
            aria-label="performanceboost Startseite"
          >
            <img
              src={SITE.logoUrl}
              alt="performanceboost Logo"
              width={240}
              height={90}
              className="h-[60px] min-[380px]:h-[72px] md:h-[90px] w-auto object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
          </a>

          <div className="flex items-center gap-2.5">
            <button
              ref={buttonRef}
              id="nav-toggle-button"
              type="button"
              onClick={() => (isOpen ? close() : setIsOpen(true))}
              aria-expanded={isOpen}
              aria-controls="mega-menu"
              aria-haspopup="dialog"
              aria-label={isOpen ? 'Menü schliessen' : 'Menü öffnen'}
              className={`inline-flex items-center justify-center w-11 h-11 rounded-full border shrink-0 font-display font-semibold text-sm transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#686CFA]/30 ${
                isOpen ? 'bg-deep border-deep text-white' : 'bg-surface border-slate-200/80 text-slate-900 hover:border-[#686CFA]/40 hover:text-accent-strong'
              }`}
            >
              <span className="menu-icon" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Hintergrund unter dem Header: Klick schliesst */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.36, ease: EASE_OUT } }}
              exit={{ opacity: 0, transition: { duration: DURATIONS.menuExit, ease: EASE_EXIT } }}
              className="fixed inset-x-0 bottom-0 bg-deep/35 backdrop-blur-[2px]"
              style={{ top: headerHeight }}
              onClick={() => close(false)}
              aria-hidden="true"
            />

            <motion.div
              key="panel"
              ref={panelRef}
              id="mega-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Hauptmenü"
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute inset-x-0 top-full overflow-y-auto overscroll-contain bg-surface border-b border-line shadow-[0_40px_80px_-40px_rgba(15,23,42,0.35)] rounded-b-[2rem]"
              style={{ maxHeight: `calc(100dvh - ${headerHeight}px)` }}
            >
              <div className="max-w-7xl mx-auto px-4 min-[380px]:px-6 sm:px-8 lg:px-10 pt-5 md:pt-10 pb-[max(2rem,calc(env(safe-area-inset-bottom)+1.5rem))] md:pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                  {/* LINKS: Wachstumsabteilung, Wachstumsfelder, Performance-Analyse und Kompetenzen */}
                  <div className="lg:col-span-8 space-y-7 md:space-y-8">
                    <nav aria-label="Wachstum" className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
                      {MAIN_LINKS.map((l) => (
                        <motion.a
                          key={l.href}
                          variants={groupVariants}
                          href={l.href}
                          onClick={(e: React.MouseEvent) => go(l.href, e)}
                          aria-current={isCurrent(l.href) ? 'page' : undefined}
                          className="group flex items-center gap-4 py-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#686CFA]"
                        >
                          <span className="flex-1 min-w-0">
                            <span className={`block font-display font-semibold text-xl md:text-2xl leading-snug transition-colors group-hover:text-accent-strong ${isCurrent(l.href) ? 'text-accent-strong' : 'text-slate-900'}`}>{l.label}</span>
                            <span className="mt-1 block text-xs text-slate-500">{l.desc}</span>
                          </span>
                          <ArrowRight className="w-4 h-4 shrink-0 text-[#A0A3F9] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </motion.a>
                      ))}
                    </nav>

                    <motion.a
                      variants={groupVariants}
                      href="/performance-analyse"
                      onClick={(e: React.MouseEvent) => go('/performance-analyse', e)}
                      aria-current={isCurrent('/performance-analyse') ? 'page' : undefined}
                      className="group flex items-center gap-4 rounded-2xl border border-[#686CFA]/50 bg-[#686CFA]/10 p-4 transition-colors hover:border-[#686CFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#686CFA]"
                    >
                      <span className="w-9 h-9 rounded-xl bg-[#686CFA] text-white flex items-center justify-center shrink-0">
                        <Gauge className="w-4.5 h-4.5" aria-hidden="true" />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block font-display font-semibold text-slate-900">Performance-Analyse</span>
                        <span className="block text-xs text-slate-600">Wo Ihr Wachstum hängen bleibt und was zuerst zu tun ist, in drei Wochen</span>
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#A0A3F9] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </motion.a>

                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <p className={groupLabel}>Kompetenzen</p>
                        <a href="/leistungen" onClick={(e) => go('/leistungen', e)} aria-current={isCurrent('/leistungen') ? 'page' : undefined} className={`inline-flex items-center min-h-11 md:min-h-0 text-[13px] font-semibold rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#686CFA] ${linkState('/leistungen')}`}>
                          <span className="link-underline">Alle Leistungen</span>
                        </a>
                      </div>
                      <nav aria-label="Kompetenzen und Einzelleistungen" className="mt-2 md:mt-3 grid grid-cols-1 md:grid-cols-2 gap-x-10">
                        {DIVISIONS.map((division) => {
                          const hub = division.path;
                          const expanded = openArea === division.id;
                          return (
                            <motion.div key={division.id} variants={groupVariants} className="border-t border-line py-3">
                              <div className="flex items-center gap-3">
                                <a href={hub} onClick={(e) => go(hub, e)} aria-current={isCurrent(hub) ? 'page' : undefined} className="group flex-1 min-w-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#686CFA]">
                                  <span lang="en" className={`block font-display font-semibold group-hover:text-accent-strong transition-colors ${isCurrent(hub) ? 'text-accent-strong' : 'text-slate-900'}`}>{division.label}</span>
                                  <span className="block text-xs text-slate-500">{division.competence}</span>
                                </a>
                                <button
                                  type="button"
                                  onClick={() => setOpenArea(expanded ? null : division.id)}
                                  aria-expanded={expanded}
                                  aria-controls={`menu-area-${division.id}`}
                                  aria-label={`Leistungen von ${division.label}`}
                                  className="w-11 h-11 flex items-center justify-center shrink-0 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#686CFA]"
                                >
                                  <span className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${expanded ? 'bg-[#686CFA] border-[#686CFA] text-white rotate-45' : 'border-slate-200 text-slate-600'}`}>
                                    <Plus className="w-4 h-4" aria-hidden="true" />
                                  </span>
                                </button>
                              </div>
                              <div id={`menu-area-${division.id}`} className={`menu-accordion ${expanded ? 'is-open' : ''}`}>
                                <div>
                                  <ul className="pt-2 pb-1">
                                    {division.menu.map((m) => (
                                      <li key={m.label}>
                                        {m.href ? (
                                          <a
                                            href={m.href}
                                            onClick={(e) => go(m.href!, e)}
                                            aria-current={isCurrent(m.href) ? 'page' : undefined}
                                            className={`flex items-center min-h-11 md:min-h-0 md:py-1.5 rounded-lg text-[15px] leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#686CFA] ${linkState(m.href)}`}
                                          >
                                            <span className="link-underline">{m.label}</span>
                                          </a>
                                        ) : (
                                          <span className="flex items-center min-h-11 md:min-h-0 md:py-1.5 text-[15px] leading-snug text-slate-500">{m.label}</span>
                                        )}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </nav>
                    </div>
                  </div>

                  {/* RECHTS: Ergebnisse, Unternehmen, Insights, Kontakt */}
                  <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 lg:gap-8 lg:content-start lg:border-l lg:border-slate-100 lg:pl-10">
                    <motion.div variants={groupVariants} className="grid grid-cols-2 gap-x-6 sm:col-span-1">
                      {[SIDE_GROUPS.slice(0, 2), SIDE_GROUPS.slice(2)].map((col) => (
                        <div key={col[0].label} className="space-y-6">
                          {col.map((g) => (
                            <nav key={g.label} aria-label={g.label}>
                              <p className={groupLabel}>{g.label}</p>
                              <ul className="mt-2 md:mt-3">
                                {g.links.map((l) => (
                                  <li key={l.href}>
                                    <a
                                      href={l.href}
                                      onClick={(e) => go(l.href, e)}
                                      aria-current={isCurrent(l.href) ? 'page' : undefined}
                                      className={`flex items-center min-h-11 md:min-h-0 md:py-1.5 rounded-lg text-[15px] leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#686CFA] ${linkState(l.href)}`}
                                    >
                                      <span className="link-underline">{l.label}</span>
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </nav>
                          ))}
                        </div>
                      ))}
                    </motion.div>

                    <motion.div variants={groupVariants} className="relative overflow-hidden rounded-3xl bg-deep text-white p-6">
                      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#686CFA]/30 blur-3xl pointer-events-none" aria-hidden="true" />
                      <div className="relative flex items-center gap-3">
                        <img src={SITE.portraitUrl} srcSet={SITE.portraitSrcSet} sizes="48px" alt="" width={48} height={48} loading="lazy" className="w-12 h-12 rounded-2xl object-cover border border-white/15" referrerPolicy="no-referrer" />
                        <div>
                          <p className="font-display font-semibold leading-tight">Yathur Nathan</p>
                          <p className="text-xs text-slate-400">Inhaber, Ihr direkter Ansprechpartner</p>
                        </div>
                      </div>
                      <p className="relative mt-4 text-sm text-slate-300 leading-relaxed">
                        Erzählen Sie uns, wo Ihr Unternehmen steht und wohin es soll. Auch einzelne Projekte wie ein Film oder ein CRM sind willkommen. Das erste Gespräch ist kostenlos.
                      </p>
                      <a
                        href="/kontakt"
                        onClick={(e) => openCta('mega_menu', e)}
                        id="mega-menu-cta"
                        className="btn-press relative mt-5 w-full inline-flex items-center justify-center gap-2 min-h-12 bg-[#686CFA] hover:bg-[#5a5fe0] text-white font-display font-semibold px-6 py-3 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#686CFA]/40"
                      >
                        Gespräch anfragen <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                      <a href={`mailto:${SITE.email}`} className="relative mt-2 flex justify-center items-center gap-1.5 min-h-11 text-xs text-slate-400 hover:text-white transition-colors">
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" /> {SITE.email}
                      </a>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

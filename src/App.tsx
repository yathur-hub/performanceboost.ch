/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Suspense } from 'react';
import { lazyView } from './lib/lazyView';
const SkillsDirectory = lazyView(() => import('./components/skills/SkillsDirectory'));
const SolutionsView = lazyView(() => import('./views/SolutionsView'));
const ServicesView = lazyView(() => import('./views/ServicesView'));
const ResourcesView = lazyView(() => import('./views/ResourcesView'));
const AboutView = lazyView(() => import('./views/AboutView'));
const ContactView = lazyView(() => import('./views/ContactView'));
const LegalView = lazyView(() => import('./views/LegalView'));
const SolutionDetailView = lazyView(() => import('./views/SolutionDetailView'));
const FinanceLandingView = lazyView(() => import('./views/FinanceLandingView'));
const ServiceAreaView = lazyView(() => import('./views/ServiceAreaView'));
const ChallengeView = lazyView(() => import('./views/ChallengeView'));
const RealEstateLandingView = lazyView(() => import('./views/RealEstateLandingView'));
const ReferencesView = lazyView(() => import('./views/ReferencesView'));
const MartechView = lazyView(() => import('./views/MartechView'));
const ToolsView = lazyView(() => import('./views/ToolsView'));
const LabView = lazyView(() => import('./views/LabView'));
const ApproachView = lazyView(() => import('./views/ApproachView'));
const PerformanceAnalysisView = lazyView(() => import('./views/PerformanceAnalysisView'));
const GrowthDepartmentView = lazyView(() => import('./views/GrowthDepartmentView'));
const GrowthFieldsView = lazyView(() => import('./views/GrowthFieldsView'));
const DivisionView = lazyView(() => import('./views/DivisionView'));
const ServicePageView = lazyView(() => import('./views/ServicePageView'));
const DocumentariesView = lazyView(() => import('./views/DocumentariesView'));
const QualityStandardsView = lazyView(() => import('./views/QualityStandardsView'));
const PersonalBrandingView = lazyView(() => import('./views/PersonalBrandingView'));
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './views/HomeView';
import NotFoundView from './views/NotFoundView';
import { parseRoute } from './lib/routes';
import type { FinanceSlug } from './data/financeLanding';
import type { AreaId } from './data/serviceAreas';
import type { DivisionId } from './data/divisions';
import type { ChallengeSlug } from './data/challenges';
import { type RealEstateSlug } from './data/realEstateLanding';
import { captureAttribution } from './lib/attribution';
import SEOHead from './components/SEOHead';
import { useScrollReveal } from './lib/useScrollReveal';
import { flushSync } from 'react-dom';
import { ContactModalProvider, useContactModal } from './context/ContactModalContext';

/** Code der Zielseite vorladen (verhindert den Suspense-Platzhalter und damit Layoutsprünge). */
const VIEW_PRELOAD: Partial<Record<string, () => Promise<void>>> = {
  geschaeftsbereich: DivisionView.preload,
  studios_leistung: ServicePageView.preload,
  studios_dokumentarfilme: DocumentariesView.preload,
  media_leistung: ServicePageView.preload,
  media_qualitaet: QualityStandardsView.preload,
  media_personal_branding: PersonalBrandingView.preload,
  skills: SkillsDirectory.preload,
  loesungen: SolutionsView.preload,
  loesungen_detail: SolutionDetailView.preload,
  finanz: FinanceLandingView.preload,
  leistungsfeld: ServiceAreaView.preload,
  loesung_herausforderung: ChallengeView.preload,
  immobilien_landing: RealEstateLandingView.preload,
  referenzen: ReferencesView.preload,
  martech: MartechView.preload,
  werkzeuge: ToolsView.preload,
  labor: LabView.preload,
  ansatz: ApproachView.preload,
  performance_analyse: PerformanceAnalysisView.preload,
  wachstumsabteilung: GrowthDepartmentView.preload,
  wachstumsfelder: GrowthFieldsView.preload,
  leistungen: ServicesView.preload,
  ressourcen: ResourcesView.preload,
  about: AboutView.preload,
  kontakt: ContactView.preload,
  impressum: LegalView.preload,
  datenschutz: LegalView.preload,
};
export function preloadRoute(pathname: string): Promise<void> {
  const fn = VIEW_PRELOAD[parseRoute(pathname).view];
  return fn ? fn().catch(() => undefined) : Promise.resolve();
}
/** Im Leerlauf alle Seiten vorladen, damit spätere Seitenwechsel ohne Wartezeit laufen. */
function prefetchAllViews() {
  // Kein Prefetch bei Datensparmodus oder langsamer Verbindung (Mobile)
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType || '')) return;
  const run = () => Object.values(VIEW_PRELOAD).forEach((fn) => fn?.().catch(() => undefined));
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(run, { timeout: 4000 });
  else window.setTimeout(run, 2500);
}

/*
 * Seitenwechsel (Motion-System): View Transitions API, wo verfügbar (Chrome, Edge, Safari 18+), sonst eine kurze
 * CSS-Einblendung (.page-enter). Kein Warten auf eine Exit-Animation, der Inhalt wechselt sofort.
 * Scroll-Positionen werden pro History-Eintrag gemerkt und bei Zurück/Vor wiederhergestellt.
 */
const SCROLL_STORE = 'pb-scroll-positions';
const readScroll = (): Record<string, number> => {
  try {
    return JSON.parse(sessionStorage.getItem(SCROLL_STORE) || '{}');
  } catch {
    return {};
  }
};
const saveScroll = (key: string | undefined) => {
  if (!key) return;
  try {
    const all = readScroll();
    all[key] = window.scrollY;
    sessionStorage.setItem(SCROLL_STORE, JSON.stringify(all));
  } catch {
    /* privater Modus: ohne Wiederherstellung weiter */
  }
};
const newKey = () => Math.random().toString(36).slice(2, 10);
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Führt den Seitenwechsel aus, mit View Transition, wenn möglich. Gibt zurück, ob sie genutzt wurde. */
function runPageTransition(update: () => void): boolean {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (typeof doc.startViewTransition !== 'function' || reducedMotion()) {
    update();
    return false;
  }
  doc.startViewTransition(() => flushSync(update));
  return true;
}

/** Scroll-Position wiederherstellen, auch wenn die Seite (lazy) erst nachlädt. */
function restoreScroll(y: number) {
  const start = performance.now();
  const attempt = () => {
    window.scrollTo({ top: y, behavior: 'instant' });
    if (Math.abs(window.scrollY - y) > 2 && performance.now() - start < 1500) requestAnimationFrame(attempt);
  };
  attempt();
}

/** Zu einem Abschnitt der Seite scrollen (Links mit Anker aus Menü und Karten), auch wenn die Seite erst nachlädt. */
function scrollToAnchor(id: string, smooth = false) {
  const start = performance.now();
  const attempt = () => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: smooth && !reducedMotion() ? 'smooth' : 'instant', block: 'start' });
    else if (performance.now() - start < 3000) requestAnimationFrame(attempt);
  };
  requestAnimationFrame(attempt);
}

function AppContent() {
  const { openContactModal } = useContactModal();
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  useEffect(() => {
    captureAttribution();
  }, []);

  const historyKey = React.useRef<string | undefined>(undefined);
  const usedViewTransition = React.useRef(false);
  const firstRender = React.useRef(true);

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    prefetchAllViews();
    const state = window.history.state as { k?: string } | null;
    if (!state?.k) window.history.replaceState({ ...(state || {}), k: newKey() }, '');
    historyKey.current = (window.history.state as { k?: string }).k;
    const onHide = () => saveScroll(historyKey.current);
    window.addEventListener('pagehide', onHide);
    const saved = readScroll()[historyKey.current!];
    if (saved) restoreScroll(saved);
    else if (window.location.hash.length > 1) scrollToAnchor(decodeURIComponent(window.location.hash.slice(1)));
    return () => window.removeEventListener('pagehide', onHide);
  }, []);

  useEffect(() => {
    firstRender.current = false;
  }, [currentPath]);

  useEffect(() => {
    // Zurück/Vor: alte Position merken, neue wiederherstellen
    const handlePopState = (e: PopStateEvent) => {
      saveScroll(historyKey.current);
      const key = (e.state as { k?: string } | null)?.k;
      historyKey.current = key;
      const y = (key && readScroll()[key]) || 0;
      const target = window.location.pathname || '/';
      preloadRoute(target).then(() => {
        usedViewTransition.current = runPageTransition(() => setCurrentPath(target));
        restoreScroll(y);
      });
    };
    window.addEventListener('popstate', handlePopState);
    
    // Also listen to a custom event for easy programmatical navigation triggers anywhere
    const handleNavigationChange = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        if (customEvent.detail === '/kontakt' || customEvent.detail === '#kontakt') {
          openContactModal();
        } else {
          handleNavigate(customEvent.detail);
        }
      }
    };
    window.addEventListener('navigation-change', handleNavigationChange);

    // Custom event to open contact modal from any non-React script or deep child
    const handleOpenModal = () => {
      openContactModal();
    };
    window.addEventListener('open-contact-modal', handleOpenModal);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('navigation-change', handleNavigationChange);
      window.removeEventListener('open-contact-modal', handleOpenModal);
    };
  }, [openContactModal]);

  const handleNavigate = (target: string) => {
    // Interne Links dürfen einen Anker enthalten (/wachstumsfelder#vertrieb); die Route selbst kennt nur den Pfad
    const [path, anchor] = target.startsWith('#') ? [target, ''] : target.split('#');
    if (path === '/kontakt' || path === '#kontakt') {
      // Alle Kontakt-CTAs öffnen das Overlay mit der Formularstrecke der aktuellen Seite
      openContactModal();
      return;
    }
    if (path === window.location.pathname) {
      if (anchor) {
        window.history.replaceState(window.history.state, '', target);
        scrollToAnchor(anchor, true);
      } else window.scrollTo({ top: 0, behavior: reducedMotion() ? 'instant' : 'smooth' });
      return;
    }
    saveScroll(historyKey.current);
    const key = newKey();
    historyKey.current = key;
    window.history.pushState({ k: key }, '', target);
    preloadRoute(path).then(() => {
      if (window.location.pathname !== path) return; // inzwischen weiternavigiert
      usedViewTransition.current = runPageTransition(() => {
        setCurrentPath(path);
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
      if (anchor) scrollToAnchor(anchor);
    });
  };

  const parsed = React.useMemo(() => parseRoute(currentPath), [currentPath]);
  useScrollReveal(parsed.path);

  return (
    <div className="min-h-screen bg-canvas text-slate-700 flex flex-col justify-between selection:bg-[#686CFA] selection:text-white font-sans antialiased">
      <SEOHead route={parsed} />
      
      {/* Main Responsive Header */}
      <Navbar currentPath={currentPath} onNavigate={handleNavigate} overlay={parsed.view === 'studios_dokumentarfilme'} />

      {/* Main responsive viewport routing */}
      <main className="flex-grow overflow-hidden relative">
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <div
            key={parsed.view + (parsed.slug || '') + (parsed.subSection || '')}
            className={`w-full flex flex-col ${!firstRender.current && !usedViewTransition.current ? 'page-enter' : ''}`}
          >
            {parsed.view === 'home' && (
              <HomeView onNavigate={handleNavigate} />
            )}
            {parsed.view === 'geschaeftsbereich' && parsed.slug && (
              <DivisionView id={parsed.slug as DivisionId} />
            )}
            {parsed.view === 'studios_leistung' && parsed.slug && (
              <ServicePageView division="studios" slug={parsed.slug} />
            )}
            {parsed.view === 'studios_dokumentarfilme' && <DocumentariesView />}
            {parsed.view === 'media_leistung' && parsed.slug && (
              <ServicePageView division="media" slug={parsed.slug} />
            )}
            {parsed.view === 'media_qualitaet' && <QualityStandardsView />}
            {parsed.view === 'media_personal_branding' && <PersonalBrandingView />}
            {parsed.view === 'skills' && (
              <SkillsDirectory onNavigate={handleNavigate} />
            )}
            {parsed.view === 'loesungen' && (
              <SolutionsView onNavigate={handleNavigate} />
            )}
            {parsed.view === 'loesungen_detail' && (
              <SolutionDetailView slug={parsed.slug || ''} onNavigate={handleNavigate} />
            )}
            {parsed.view === 'finanz' && parsed.slug && (
              <FinanceLandingView slug={parsed.slug as FinanceSlug} />
            )}
            {parsed.view === 'leistungsfeld' && parsed.slug && (
              <ServiceAreaView id={parsed.slug as AreaId} />
            )}
            {parsed.view === 'loesung_herausforderung' && parsed.slug && (
              <ChallengeView slug={parsed.slug as ChallengeSlug} />
            )}
            {parsed.view === 'immobilien_landing' && parsed.slug && (
              <RealEstateLandingView slug={parsed.slug as RealEstateSlug} />
            )}
            {parsed.view === 'referenzen' && <ReferencesView />}
            {parsed.view === 'martech' && <MartechView slug={parsed.slug} />}
            {parsed.view === 'werkzeuge' && <ToolsView />}
            {parsed.view === 'labor' && <LabView />}
            {parsed.view === 'ansatz' && <ApproachView />}
            {parsed.view === 'performance_analyse' && <PerformanceAnalysisView />}
            {parsed.view === 'wachstumsabteilung' && <GrowthDepartmentView />}
            {parsed.view === 'wachstumsfelder' && <GrowthFieldsView />}
            {parsed.view === 'leistungen' && (
              <ServicesView currentSlug={parsed.slug} onNavigate={handleNavigate} />
            )}
            {parsed.view === 'ressourcen' && (
              <ResourcesView 
                subSection={parsed.subSection} 
                activeItemSlug={parsed.slug} 
                onNavigate={handleNavigate} 
              />
            )}
            {parsed.view === 'about' && (
              <AboutView onNavigate={handleNavigate} />
            )}
            {parsed.view === 'kontakt' && (
              <ContactView />
            )}
            {(parsed.view === 'impressum' || parsed.view === 'datenschutz') && (
              <LegalView type={parsed.view} onNavigate={handleNavigate} />
            )}
            {parsed.view === 'not_found' && (
              <NotFoundView onNavigate={handleNavigate} />
            )}
          </div>
        </Suspense>
      </main>

      {/* Global Sitemapped Footer */}
      <Footer onNavigate={handleNavigate} />



    </div>
  );
}

export default function App() {
  return (
    <ContactModalProvider>
      <AppContent />
    </ContactModalProvider>
  );
}


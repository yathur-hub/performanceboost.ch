import { SERVICES } from '../data/services';
import { SOLUTIONS_SECTORS } from '../data/solutionsData';
import { RESOURCES_DATA } from '../data/resources';
import { FINANCE_SLUGS, isFinanceSlug } from '../data/financeLanding';
import { AREA_IDS, isAreaId } from '../data/serviceAreas';
import { CHALLENGE_SLUGS, isChallengeSlug } from '../data/challenges';
import { REAL_ESTATE_SLUGS, isRealEstateSlug } from '../data/realEstateLanding';
import { TOPIC_SLUGS, isTopicSlug } from '../data/martechWissen';
import { DIVISION_IDS, isDivisionId } from '../data/divisions';
import { STUDIO_SERVICE_SLUGS, isStudioServiceSlug } from '../data/studioServices';
import { DOCUMENTARIES } from '../data/documentaries';
import { MEDIA_SERVICE_SLUGS, isMediaServiceSlug } from '../data/mediaServices';

export type RouteView =
  | 'home'
  | 'geschaeftsbereich'
  | 'studios_leistung'
  | 'studios_dokumentarfilme'
  | 'media_leistung'
  | 'media_qualitaet'
  | 'media_personal_branding'
  | 'skills'
  | 'loesungen'
  | 'loesungen_detail'
  | 'finanz'
  | 'loesung_herausforderung'
  | 'immobilien_landing'
  | 'leistungsfeld'
  | 'referenzen'
  | 'about'
  | 'kontakt'
  | 'impressum'
  | 'datenschutz'
  | 'leistungen'
  | 'ansatz'
  | 'performance_analyse'
  | 'wachstumsabteilung'
  | 'wachstumsfelder'
  | 'ressourcen'
  | 'martech'
  | 'werkzeuge'
  | 'labor'
  | 'not_found';

export interface ParsedRoute {
  view: RouteView;
  slug?: string;
  subSection?: string;
  /** Normalisierter Pfad ohne Slash am Ende. */
  path: string;
  /** Seitentyp für Tracking und Lead-Payload. */
  pageType: string;
}

const RESOURCE_SECTIONS = ['blog', 'guides', 'martech'];
const SOLUTION_SLUGS = Object.values(SOLUTIONS_SECTORS).map((s) => s.slug);

export function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}

export function parseRoute(pathname: string): ParsedRoute {
  const path = normalizePath(pathname);
  const notFound: ParsedRoute = { view: 'not_found', path, pageType: 'not_found' };

  if (path === '/') return { view: 'home', path, pageType: 'home' };
  // Geschäftsbereiche der Dachmarke: /marketing, /studios, /media, /technology
  const top = path.slice(1);
  if (isDivisionId(top)) return { view: 'geschaeftsbereich', slug: top, path, pageType: `bereich_${top}` };
  if (path === DOCUMENTARIES.path) return { view: 'studios_dokumentarfilme', path, pageType: 'studios_leistung' };
  if (path.startsWith('/studios/')) {
    const slug = path.slice('/studios/'.length);
    return isStudioServiceSlug(slug) ? { view: 'studios_leistung', slug, path, pageType: 'studios_leistung' } : notFound;
  }
  if (path === '/media/qualitaetsstandards') return { view: 'media_qualitaet', path, pageType: 'media_qualitaetsstandards' };
  if (path === '/media/personal-branding') return { view: 'media_personal_branding', path, pageType: 'personal_branding' };
  if (path.startsWith('/media/')) {
    const slug = path.slice('/media/'.length);
    return isMediaServiceSlug(slug) ? { view: 'media_leistung', slug, path, pageType: 'media_leistung' } : notFound;
  }
  if (path === '/skills') return { view: 'skills', path, pageType: 'tools' };
  if (path === '/loesungen') return { view: 'loesungen', path, pageType: 'loesungen' };
  if (path === '/ueber-uns') return { view: 'about', path, pageType: 'ueber_uns' };
  if (path === '/referenzen') return { view: 'referenzen', path, pageType: 'referenzen' };
  if (path === '/ansatz') return { view: 'ansatz', path, pageType: 'ansatz' };
  if (path === '/performance-analyse') return { view: 'performance_analyse', path, pageType: 'performance_analyse' };
  if (path === '/wachstumsabteilung') return { view: 'wachstumsabteilung', path, pageType: 'wachstumsabteilung' };
  if (path === '/wachstumsfelder') return { view: 'wachstumsfelder', path, pageType: 'wachstumsfelder' };
  if (path === '/kontakt') return { view: 'kontakt', path, pageType: 'kontakt' };
  if (path === '/impressum') return { view: 'impressum', path, pageType: 'rechtliches' };
  if (path === '/datenschutz') return { view: 'datenschutz', path, pageType: 'rechtliches' };
  if (path === '/martech') return { view: 'martech', path, pageType: 'martech_wissen' };
  if (path.startsWith('/martech/')) {
    const slug = path.slice('/martech/'.length);
    return isTopicSlug(slug) ? { view: 'martech', slug, path, pageType: 'martech_thema' } : notFound;
  }
  if (path === '/werkzeuge') return { view: 'werkzeuge', path, pageType: 'werkzeuge' };
  if (path === '/labor') return { view: 'labor', path, pageType: 'labor' };

  if (path.startsWith('/loesungen/')) {
    const slug = path.slice('/loesungen/'.length);
    // Finanz-Landingpages (Übersicht + Schwerpunkte) haben eine eigene Ansicht.
    if (isFinanceSlug(slug)) return { view: 'finanz', slug, path, pageType: 'finanz_landing' };
    if (isChallengeSlug(slug)) return { view: 'loesung_herausforderung', slug, path, pageType: 'loesung_herausforderung' };
    if (isRealEstateSlug(slug)) return { view: 'immobilien_landing', slug, path, pageType: 'immobilien_landing' };
    if (!SOLUTION_SLUGS.includes(slug)) return notFound;
    return { view: 'loesungen_detail', slug, path, pageType: 'loesung' };
  }

  if (path === '/leistungen') return { view: 'leistungen', path, pageType: 'leistungen' };
  if (path.startsWith('/leistungen/')) {
    const slug = path.slice('/leistungen/'.length);
    if (isAreaId(slug)) return { view: 'leistungsfeld', slug, path, pageType: 'leistungsfeld' };
    if (!SERVICES.some((s) => s.slug === slug)) return notFound;
    return { view: 'leistungen', slug, path, pageType: 'leistung' };
  }

  if (path === '/ressourcen') return { view: 'ressourcen', path, pageType: 'ressourcen' };
  if (path.startsWith('/ressourcen/')) {
    const parts = path.slice('/ressourcen/'.length).split('/');
    const isArticle = (slug: string) => RESOURCES_DATA.some((r) => r.slug === slug);
    if (parts.length === 1) {
      if (RESOURCE_SECTIONS.includes(parts[0])) {
        return { view: 'ressourcen', subSection: parts[0], path, pageType: 'ressourcen' };
      }
      // Artikel-Links ohne Kategorie (/ressourcen/<slug>) direkt als Artikel darstellen.
      if (isArticle(parts[0])) return { view: 'ressourcen', slug: parts[0], path, pageType: 'artikel' };
      return notFound;
    }
    if (parts.length === 2 && RESOURCE_SECTIONS.includes(parts[0]) && isArticle(parts[1])) {
      return { view: 'ressourcen', subSection: parts[0], slug: parts[1], path, pageType: 'artikel' };
    }
    return notFound;
  }

  return notFound;
}

/** Alle indexierbaren URLs (für sitemap.xml, siehe scripts/generate-sitemap.ts). */
export function indexablePaths(): string[] {
  return [
    '/',
    '/wachstumsabteilung',
    '/wachstumsfelder',
    ...DIVISION_IDS.map((id) => `/${id}`),
    ...STUDIO_SERVICE_SLUGS.map((slug) => `/studios/${slug}`),
    DOCUMENTARIES.path,
    '/media/personal-branding',
    ...MEDIA_SERVICE_SLUGS.map((slug) => `/media/${slug}`),
    '/media/qualitaetsstandards',
    '/leistungen',
    '/ansatz',
    '/performance-analyse',
    ...AREA_IDS.map((id) => `/leistungen/${id}`),
    ...SERVICES.map((s) => `/leistungen/${s.slug}`),
    '/loesungen',
    ...CHALLENGE_SLUGS.map((slug) => `/loesungen/${slug}`),
    ...SOLUTION_SLUGS.map((slug) => `/loesungen/${slug}`),
    ...REAL_ESTATE_SLUGS.map((slug) => `/loesungen/${slug}`),
    ...FINANCE_SLUGS.filter((slug) => !SOLUTION_SLUGS.includes(slug)).map((slug) => `/loesungen/${slug}`),
    '/ressourcen',
    '/ressourcen/martech',
    ...RESOURCES_DATA.filter((r) => r.type !== 'case-study').map((r) => `/ressourcen/${r.slug}`),
    '/martech',
    ...TOPIC_SLUGS.map((slug) => `/martech/${slug}`),
    '/werkzeuge',
    '/labor',
    '/referenzen',
    '/ueber-uns',
    '/kontakt',
    '/skills',
    '/impressum',
    '/datenschutz',
  ];
}

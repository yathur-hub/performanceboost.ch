/**
 * Zentrale Lead-Taxonomie (Geschäftsbereiche und Leistungen) für Formularübermittlungen.
 * Siehe docs/lead-management/01-architektur.md.
 *
 * Single Source of Truth ist die Website-Struktur: Die Einträge werden aus divisions.ts, services.ts, studioServices.ts,
 * mediaServices.ts, personalBranding.ts und serviceAreas.ts abgeleitet, nicht doppelt gepflegt.
 * `npm run taxonomy` schreibt daraus public/lead-taxonomy.json (öffentlich, ohne Personendaten); der n8n-Workflow validiert
 * division_id und service_id gegen denselben Stand (Snapshot im n8n-Node «Parse & Validate», siehe docs/lead-management).
 *
 * IDs: Geschäftsbereiche marketing | studios | media | technology | general. Leistungen = Slug der Leistungsseite
 * (stabil, bereits in URLs und Tracking verwendet). Neue Leistungsseiten erscheinen automatisch.
 */
import { DIVISIONS, SERVICE_DIVISION, type DivisionId } from './divisions';
import { SERVICES } from './services';
import { STUDIO_SERVICES } from './studioServices';
import { DOCUMENTARIES } from './documentaries';
import { MEDIA_SERVICES } from './mediaServices';
import { PERSONAL_BRANDING } from './personalBranding';
import { SERVICE_AREAS } from './serviceAreas';
import { SOLUTIONS_SECTORS } from './solutionsData';
import { FINANCE_SLUGS } from './financeLanding';
import { CHALLENGE_SLUGS } from './challenges';
import { REAL_ESTATE_SLUGS } from './realEstateLanding';

export const LEAD_SCHEMA_VERSION = '4.0';

export type LeadDivisionId = DivisionId | 'general';
export type InquiryType = 'project_inquiry' | 'consultation' | 'general_inquiry';
export type FormType = 'qualifier' | 'finance';

export interface TaxonomyService {
  service_id: string;
  service_label: string;
  division_id: DivisionId;
  page_path: string;
  inquiry_type: InquiryType;
}

const DIVISION_LABELS: Record<LeadDivisionId, string> = {
  ...(Object.fromEntries(DIVISIONS.map((d) => [d.id, d.label])) as Record<DivisionId, string>),
  general: 'Allgemein',
};

export const divisionLabel = (id: LeadDivisionId) => DIVISION_LABELS[id];

/** Alle Leistungsseiten mit eindeutigem service_id. */
export const TAXONOMY_SERVICES: TaxonomyService[] = [
  ...SERVICES.map((s) => ({
    service_id: s.slug,
    service_label: s.title,
    division_id: SERVICE_DIVISION[s.slug],
    page_path: `/leistungen/${s.slug}`,
    inquiry_type: 'project_inquiry' as const,
  })),
  ...SERVICE_AREAS.filter((a) => a.kind === 'capability').map((a) => ({
    service_id: a.id,
    service_label: a.label,
    division_id: 'technology' as const,
    page_path: `/leistungen/${a.id}`,
    inquiry_type: 'consultation' as const,
  })),
  ...STUDIO_SERVICES.map((s) => ({ service_id: s.slug, service_label: s.name, division_id: 'studios' as const, page_path: s.path, inquiry_type: 'project_inquiry' as const })),
  { service_id: DOCUMENTARIES.slug, service_label: DOCUMENTARIES.name, division_id: 'studios', page_path: DOCUMENTARIES.path, inquiry_type: 'project_inquiry' },
  { service_id: PERSONAL_BRANDING.slug, service_label: PERSONAL_BRANDING.name, division_id: 'media', page_path: PERSONAL_BRANDING.path, inquiry_type: 'project_inquiry' },
  ...MEDIA_SERVICES.map((s) => ({ service_id: s.slug, service_label: s.name, division_id: 'media' as const, page_path: s.path, inquiry_type: 'project_inquiry' as const })),
];

const BY_ID = new Map(TAXONOMY_SERVICES.map((s) => [s.service_id, s]));
const BY_PATH = new Map(TAXONOMY_SERVICES.map((s) => [s.page_path, s]));

export const getTaxonomyService = (id: string | null | undefined) => (id ? BY_ID.get(id) : undefined);

/** Seiten ohne eigene Leistung: Zuordnung zum Geschäftsbereich (Lösungs- und Landingpages gehören fachlich zu Marketing bzw. Technology). */
function divisionOfPath(path: string): LeadDivisionId {
  const [, a, b] = path.split('/');
  if (a && DIVISIONS.some((d) => d.id === a)) return a as DivisionId;
  if (a === 'loesungen' && b) {
    if (b === 'prozessautomatisierung' || b === 'vertrieb-optimieren') return 'technology';
    if ((FINANCE_SLUGS as readonly string[]).includes(b) || (REAL_ESTATE_SLUGS as readonly string[]).includes(b)) return 'marketing';
    if ((CHALLENGE_SLUGS as readonly string[]).includes(b)) return 'marketing';
    if (Object.values(SOLUTIONS_SECTORS).some((s) => s.slug === b)) return 'marketing';
  }
  if (a === 'martech' || a === 'werkzeuge' || a === 'labor') return 'technology';
  return 'general';
}

/** Kontext der Seite, auf der das Formular abgeschickt wird. */
export function pageContext(pathname: string): { division_id: LeadDivisionId; service_id: string | null; page_path: string } {
  const path = pathname.replace(/\/+$/, '') || '/';
  const svc = BY_PATH.get(path);
  if (svc) return { division_id: svc.division_id, service_id: svc.service_id, page_path: path };
  return { division_id: divisionOfPath(path), service_id: null, page_path: path };
}

/** Strecke → Geschäftsbereich und Leistung, wenn die Person ihr Anliegen in der allgemeinen Strecke selbst wählt. */
const FLOW_CLASSIFICATION: Record<string, { division_id: LeadDivisionId; service_id?: string; inquiry_type?: InquiryType }> = {
  marketing: { division_id: 'marketing' },
  strategy: { division_id: 'marketing', service_id: 'growth-strategy' },
  ecommerce: { division_id: 'marketing' },
  branch: { division_id: 'marketing' },
  potential: { division_id: 'marketing' },
  erstvermietung: { division_id: 'marketing' },
  verkaufsmandate: { division_id: 'marketing' },
  studios: { division_id: 'studios' },
  technology: { division_id: 'technology' },
  automation: { division_id: 'technology' },
  ai: { division_id: 'technology' },
  stack: { division_id: 'technology' },
  data: { division_id: 'technology' },
  sales: { division_id: 'technology' },
  media: { division_id: 'media' },
  personalbranding: { division_id: 'media', service_id: 'personal-branding' },
  publishing: { division_id: 'media', service_id: 'publishing' },
  documentary: { division_id: 'media', service_id: 'reportagen-dokumentationen' },
  // Performance-Analyse: bereichsübergreifend (Marketing, Vertrieb, Daten), Beratungsanfrage ohne eigene Leistungsseite.
  analyse: { division_id: 'general', inquiry_type: 'consultation' },
  // Externe Wachstumsabteilung: bereichsübergreifend, keine neue Division oder service_id (n8n-Snapshot bleibt gültig).
  growth: { division_id: 'general', inquiry_type: 'consultation' },
  combined: { division_id: 'general' },
  other: { division_id: 'general', inquiry_type: 'general_inquiry' },
  general: { division_id: 'general', inquiry_type: 'general_inquiry' },
};

/** Antworten der Strecke «Projekt über mehrere Bereiche» → zusätzliche Geschäftsbereiche. */
const COMBINED_ANSWER_DIVISION: Record<string, DivisionId> = {
  'Marketing und Kampagnen': 'marketing',
  'Film, Video oder Fotos': 'studios',
  'Website und Technik': 'technology',
  'CRM und Vertrieb': 'technology',
  'Automatisierung und KI': 'technology',
};

export interface LeadClassification {
  division_id: LeadDivisionId;
  division_label: string;
  service_id: string | null;
  service_label: string | null;
  inquiry_type: InquiryType;
  /** Weitere Geschäftsbereiche bei bereichsübergreifenden Anfragen. */
  additional_divisions: DivisionId[];
  /** Ursprünglicher Seitenkontext (unabhängig von der Auswahl der Person). */
  page_division_id: LeadDivisionId;
  page_service_id: string | null;
  /** Woher die Zuordnung stammt: Leistungsseite, Wahl in der Strecke oder Seite des Bereichs. */
  basis: 'service_page' | 'user_choice' | 'division_page' | 'fallback';
}

/**
 * Zuordnung einer Anfrage. Priorität: Leistungsseite (eindeutig) → Wahl der Person in der Strecke → Bereich der Seite.
 * Wird im Browser berechnet und in n8n gegen die Taxonomie geprüft (IDs, die es nicht gibt, fallen auf «general» zurück).
 */
export function classifyLead(pathname: string, flowId: string, answers: Record<string, string[]> = {}): LeadClassification {
  const page = pageContext(pathname);
  const fromFlow = FLOW_CLASSIFICATION[flowId];
  let division: LeadDivisionId = page.division_id;
  let service: string | null = page.service_id;
  let basis: LeadClassification['basis'] = page.service_id ? 'service_page' : page.division_id !== 'general' ? 'division_page' : 'fallback';

  if (!page.service_id && fromFlow) {
    // Auf einer Leistungsseite gilt die Seite. Sonst bestimmt die gewählte Strecke Bereich und ggf. Leistung.
    if (fromFlow.division_id !== 'general' || page.division_id === 'general') {
      division = fromFlow.division_id;
      service = fromFlow.service_id ?? null;
      basis = flowId === 'general' ? 'fallback' : 'user_choice';
    }
  }
  const svc = getTaxonomyService(service);
  const additional = Array.from(
    new Set((answers.divisions ?? []).map((a) => COMBINED_ANSWER_DIVISION[a]).filter((d): d is DivisionId => Boolean(d) && d !== division)),
  );
  return {
    division_id: division,
    division_label: divisionLabel(division),
    service_id: svc ? svc.service_id : null,
    service_label: svc ? svc.service_label : null,
    inquiry_type: fromFlow?.inquiry_type ?? svc?.inquiry_type ?? 'project_inquiry',
    additional_divisions: additional,
    page_division_id: page.division_id,
    page_service_id: page.service_id,
    basis,
  };
}

/** Öffentliche, maschinenlesbare Fassung (public/lead-taxonomy.json, Snapshot im n8n-Node «Parse & Validate»). */
export function taxonomyJson() {
  return {
    schema_version: LEAD_SCHEMA_VERSION,
    divisions: (Object.keys(DIVISION_LABELS) as LeadDivisionId[]).map((id) => ({ division_id: id, division_label: DIVISION_LABELS[id] })),
    services: TAXONOMY_SERVICES.map(({ service_id, service_label, division_id, page_path, inquiry_type }) => ({ service_id, service_label, division_id, page_path, inquiry_type })),
  };
}

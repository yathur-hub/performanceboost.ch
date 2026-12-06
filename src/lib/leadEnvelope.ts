/**
 * Gemeinsamer Rahmen jeder Formularübermittlung (Payload-Schema 4.0, docs/lead-management/01-architektur.md).
 * Wird zusätzlich zu den bestehenden v3-Feldern gesendet: Der produktive Workflow contact-v3 ignoriert unbekannte Felder,
 * der neue Workflow wertet sie aus (Abwärtskompatibilität während der Migration).
 *
 * - submissionId: pro Formularinstanz einmal erzeugt und bei Wiederholungen beibehalten (Idempotenz in n8n und Cockpit).
 * - classification: aus Seitenkontext und gewählter Strecke (src/data/leadTaxonomy.ts), in n8n gegen die Taxonomie geprüft.
 * - Keine zusätzlichen Personendaten.
 */
import { LEAD_SCHEMA_VERSION, classifyLead, type FormType, type LeadClassification } from '../data/leadTaxonomy';

export function newSubmissionId(): string {
  const c = (globalThis as { crypto?: Crypto }).crypto;
  if (c?.randomUUID) return c.randomUUID();
  return 'sub-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
}

export interface LeadEnvelope {
  schemaVersion: string;
  submissionId: string;
  classification: LeadClassification;
  source: {
    channel: 'website';
    domain: string;
    page_path: string;
    page_title: string;
    referrer: string | null;
    form_id: string;
    form_type: FormType;
    language: 'de-CH';
  };
}

export function buildLeadEnvelope(args: {
  submissionId: string;
  formId: string;
  formType: FormType;
  flowId: string;
  answers?: Record<string, string[]>;
  pathname?: string;
}): LeadEnvelope {
  const pathname = args.pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  return {
    schemaVersion: LEAD_SCHEMA_VERSION,
    submissionId: args.submissionId,
    classification: classifyLead(pathname, args.flowId, args.answers),
    source: {
      channel: 'website',
      domain: typeof window !== 'undefined' ? window.location.hostname : 'performanceboost.ch',
      page_path: pathname.replace(/\/+$/, '') || '/',
      page_title: typeof document !== 'undefined' ? document.title.slice(0, 200) : '',
      referrer: typeof document !== 'undefined' && document.referrer ? document.referrer.slice(0, 500) : null,
      form_id: args.formId,
      form_type: args.formType,
      language: 'de-CH',
    },
  };
}

/** Parameter für den dataLayer (keine Personendaten). */
export const classificationTracking = (c: LeadClassification) => ({
  division_id: c.division_id,
  service_id: c.service_id ?? undefined,
  inquiry_type: c.inquiry_type,
});

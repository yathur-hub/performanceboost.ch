import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { TAXONOMY_SERVICES, classifyLead, pageContext, taxonomyJson } from '../../data/leadTaxonomy';
import { buildLeadEnvelope } from '../leadEnvelope';
import { indexablePaths } from '../routes';
import { LEAD_FLOWS } from '../../data/leadFlows';

const paths = new Set(indexablePaths());

describe('Lead-Taxonomie', () => {
  it('jede Leistungsseite hat genau einen eindeutigen service_id und existiert', () => {
    const ids = TAXONOMY_SERVICES.map((s) => s.service_id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const s of TAXONOMY_SERVICES) {
      expect(paths.has(s.page_path), s.page_path).toBe(true);
      expect(['marketing', 'studios', 'media', 'technology']).toContain(s.division_id);
    }
    // alle Studios-, Media- und Leistungsseiten erfasst
    for (const p of [...paths].filter((x) => /^\/(studios|media|leistungen)\/[^/]+$/.test(x) && x !== '/media/qualitaetsstandards')) {
      expect(pageContext(p).service_id, p).not.toBeNull();
    }
  });

  it('Seitenkontext hat Vorrang vor der Wahl in der Strecke', () => {
    expect(classifyLead('/media/personal-branding', 'personalbranding')).toMatchObject({ division_id: 'media', service_id: 'personal-branding', basis: 'service_page', service_label: 'Personal Branding & Thought Leadership' });
    expect(classifyLead('/studios/corporate-brand-films', 'studios')).toMatchObject({ division_id: 'studios', service_id: 'corporate-brand-films' });
    expect(classifyLead('/leistungen/revenue-operations', 'sales')).toMatchObject({ division_id: 'technology', service_id: 'revenue-operations' });
    expect(classifyLead('/leistungen/ki-im-unternehmen', 'ai')).toMatchObject({ division_id: 'technology', service_id: 'ki-im-unternehmen', inquiry_type: 'consultation' });
  });

  it('allgemeine Strecke: Wahl der Person bestimmt Bereich, sonst general', () => {
    expect(classifyLead('/', 'studios')).toMatchObject({ division_id: 'studios', service_id: null, basis: 'user_choice' });
    expect(classifyLead('/kontakt', 'personalbranding')).toMatchObject({ division_id: 'media', service_id: 'personal-branding' });
    expect(classifyLead('/', 'other')).toMatchObject({ division_id: 'general', inquiry_type: 'general_inquiry' });
    expect(classifyLead('/media', 'documentary')).toMatchObject({ division_id: 'media', service_id: 'reportagen-dokumentationen' });
    expect(classifyLead('/loesungen/finanzdienstleister', 'finance')).toMatchObject({ division_id: 'marketing', service_id: null, basis: 'division_page' });
  });

  it('bereichsübergreifend: zusätzliche Bereiche aus den Antworten', () => {
    const c = classifyLead('/', 'combined', { divisions: ['Film, Video oder Fotos', 'CRM und Vertrieb', 'Automatisierung und KI'] });
    expect(c.division_id).toBe('general');
    expect(c.additional_divisions).toEqual(['studios', 'technology']);
  });

  it('jede Strecke mit Formular ist klassifizierbar', () => {
    for (const id of Object.keys(LEAD_FLOWS)) {
      const c = classifyLead('/', id);
      expect(['marketing', 'studios', 'media', 'technology', 'general'], id).toContain(c.division_id);
    }
  });

  it('Envelope: Schema 4.0, stabile Submission-ID, keine Personendaten', () => {
    const e = buildLeadEnvelope({ submissionId: 'abc', formId: 'qualifier', formType: 'qualifier', flowId: 'studios', pathname: '/studios/fotografie-social-content/' });
    expect(e.schemaVersion).toBe('4.0');
    expect(e.submissionId).toBe('abc');
    expect(e.source.page_path).toBe('/studios/fotografie-social-content');
    expect(JSON.stringify(e)).not.toMatch(/@|firstName|email/);
  });

  it('public/lead-taxonomy.json ist aktuell (npm run taxonomy)', () => {
    expect(JSON.parse(readFileSync('public/lead-taxonomy.json', 'utf8'))).toEqual(JSON.parse(JSON.stringify(taxonomyJson())));
  });
});

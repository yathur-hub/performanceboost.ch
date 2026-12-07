import { describe, it, expect } from 'vitest';
import { PROBLEM_OPTIONS, SETUP_OPTIONS, MODEL_OPTIONS, recommend } from '../../data/problemFinder';
import { SERVICES } from '../../data/services';
import { EXTENDED_SERVICES_DATA } from '../../data/servicesExtendedData';
import { parseRoute } from '../routes';

const allOptions = () => MODEL_OPTIONS.flatMap((m) => PROBLEM_OPTIONS[m.id].map((p) => ({ model: m.id, p })));

describe('problemFinder', () => {
  it('jede Ausgangslage hat Probleme zur Auswahl', () => {
    for (const model of MODEL_OPTIONS) expect(PROBLEM_OPTIONS[model.id].length, model.id).toBeGreaterThan(2);
  });

  it('jede Empfehlung zeigt auf eine existierende Seite', () => {
    for (const { p } of allOptions()) {
      const view = parseRoute(p.href).view;
      expect(view, p.href).not.toBe('not_found');
      expect(['leistungen', 'studios_leistung', 'media_leistung', 'media_personal_branding', 'loesung_herausforderung']).toContain(view);
      if (view === 'leistungen') {
        const slug = p.href.replace('/leistungen/', '');
        expect(SERVICES.find((s) => s.slug === slug)?.title, slug).toBe(p.title);
        expect(EXTENDED_SERVICES_DATA.some((e) => e.slug === slug), slug).toBe(true);
      }
    }
  });

  it('Problem-IDs sind pro Ausgangslage eindeutig', () => {
    for (const model of MODEL_OPTIONS) {
      const ids = PROBLEM_OPTIONS[model.id].map((p) => p.id);
      expect(new Set(ids).size, model.id).toBe(ids.length);
    }
  });

  it('liefert erst nach allen drei Antworten ein Ergebnis', () => {
    expect(recommend({ model: 'b2b' })).toBeNull();
    expect(recommend({ model: 'b2b', problemId: 'zu_wenig_anfragen' })).toBeNull();
    const r = recommend({ model: 'b2b', problemId: 'zu_wenig_anfragen', setup: 'kaum' });
    expect(r?.href).toBe('/leistungen/lead-generation');
    expect(r?.reason).toContain(SETUP_OPTIONS.find((s) => s.id === 'kaum')!.addition);
  });

  it('Personenmarken führen zu Media', () => {
    expect(recommend({ model: 'person', problemId: 'zu_wenig_bekannt', setup: 'intern' })?.href).toBe('/media/personal-branding');
  });

  it('Problem-IDs aus der falschen Ausgangslage ergeben kein Ergebnis', () => {
    expect(recommend({ model: 'shop', problemId: 'zu_wenig_anfragen', setup: 'intern' })).toBeNull();
  });
});

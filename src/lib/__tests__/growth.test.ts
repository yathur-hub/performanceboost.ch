import { describe, it, expect } from 'vitest';
import * as growth from '../../data/growth';
import { TESTIMONIALS_DATA } from '../../components/home/ClientTestimonials';
import { BRAND, DIVISIONS } from '../../data/divisions';
import { resolveFlow, LEAD_FLOWS } from '../../data/leadFlows';
import { classifyLead } from '../../data/leadTaxonomy';
import { SERVICES } from '../../data/services';
import { buildMeta } from '../../components/SEOHead';
import { indexablePaths, parseRoute } from '../routes';

const { GROWTH_FIELDS, MODELS, OPERATING_MODEL, REFERENCE_FACTS, SERVICE_FIELD } = growth;
const allText = JSON.stringify([growth, BRAND]);

describe('externe Wachstumsabteilung', () => {
  it('Claim bleibt unverändert, Kategorie steht in den Markentexten', () => {
    expect(BRAND.claim).toBe('Engineering business growth.');
    for (const t of [BRAND.category, BRAND.descriptions.standard, BRAND.homeSeo.title]) expect(t).toMatch(/externe Wachstumsabteilung/i);
  });

  it('neue Seiten sind geroutet, indexierbar und haben eindeutige Titel', () => {
    for (const p of [growth.GROWTH_PATH, growth.FIELDS_PATH]) {
      expect(parseRoute(p).view).not.toBe('not_found');
      expect(indexablePaths()).toContain(p);
    }
    const metas = indexablePaths().map((p) => ({ p, ...buildMeta(parseRoute(p)) }));
    const titles = metas.map((m) => m.title);
    expect(titles.filter((t, i) => titles.indexOf(t) !== i)).toEqual([]);
    for (const p of ['/', growth.GROWTH_PATH, growth.FIELDS_PATH]) {
      const m = metas.find((x) => x.p === p)!;
      expect(m.title.length, p).toBeLessThanOrEqual(65);
      expect(m.description.length, p).toBeLessThanOrEqual(175);
      expect(m.description, p).not.toMatch(/…$/);
    }
  });

  it('alle Links der Felder und Modelle führen auf bestehende Seiten', () => {
    const hrefs = [...GROWTH_FIELDS.flatMap((f) => f.links.map((l) => l.href)), ...MODELS.map((m) => m.link.href)];
    for (const h of hrefs) expect(indexablePaths(), h).toContain(h);
  });

  it('fünf Felder, drei Modelle mit genau einem Kernangebot, sechs Schritte', () => {
    expect(GROWTH_FIELDS).toHaveLength(5);
    expect(MODELS.map((m) => m.name)).toEqual(['Growth Assessment', 'Growth Enablement', 'External Growth Department']);
    expect(MODELS.filter((m) => m.core)).toHaveLength(1);
    expect(OPERATING_MODEL.steps.map((s) => s.title)).toEqual(['Analyse', 'Priorisierung', 'Umsetzung', 'Messung', 'Bewertung', 'Optimierung']);
  });

  it('jede Zuordnung einer Leistung zu einem Feld ist gültig', () => {
    for (const [slug, field] of Object.entries(SERVICE_FIELD)) {
      expect(SERVICES.some((s) => s.slug === slug), slug).toBe(true);
      expect(GROWTH_FIELDS.some((f) => f.id === field), field).toBe(true);
    }
  });

  it('Auszüge aus Kundenstimmen sind wörtlich, jede Stimme ist eingeordnet', () => {
    for (const t of TESTIMONIALS_DATA) {
      const f = REFERENCE_FACTS[t.id];
      expect(f, t.id).toBeDefined();
      for (const part of [f.task, f.contribution, f.outcome]) expect(t.quote, `${t.id}: ${part}`).toContain(part);
    }
  });

  it('keine Preise, Laufzeiten, Floskeln oder ß in den Positionierungstexten', () => {
    expect(allText).not.toMatch(/CHF|Franken pro|Mindestlaufzeit|Kündigungsfrist|\d+\s?%|SLA/);
    expect(allText).not.toMatch(/ganzheitlich|massgeschneidert|360-Grad|nächste Level|Leidenschaft|nahtlos|innovativ/i);
    expect(allText).not.toMatch(/ß/);
    expect(allText).not.toMatch(/perforiqs|podcast/i);
  });

  it('Media wird nicht als Mittel zur Kundengewinnung dargestellt', () => {
    expect(DIVISIONS.find((d) => d.id === 'media')!.competence).not.toMatch(/Kunde|Nachfrage|Vertrieb/);
    expect(GROWTH_FIELDS.filter((f) => f.divisions.includes('media')).map((f) => f.id)).toEqual(['marke']);
  });

  it('Formularstrecke der neuen Seiten nutzt die bestehende Klassifizierung', () => {
    for (const p of [growth.GROWTH_PATH, growth.FIELDS_PATH]) {
      expect(resolveFlow(p).id).toBe('growth');
      expect(classifyLead(p, 'growth')).toMatchObject({ division_id: 'general', service_id: null });
    }
    // gleich lang wie die übrigen Strecken (eigene Fragen plus gemeinsame Abschlussfragen)
    expect(LEAD_FLOWS.growth.questions.length).toBeLessThanOrEqual(Math.max(...Object.values(LEAD_FLOWS).filter((f) => f.id !== 'growth').map((f) => f.questions.length)));
    expect(resolveFlow('/').id).toBe('general');
  });
});

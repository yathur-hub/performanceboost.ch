import { describe, expect, it } from 'vitest';
import { SERVICE_AREAS, AREAS, AREA_IDS, relatedServices } from '../../data/serviceAreas';
import { DIVISIONS, DIVISION_IDS, SERVICE_DIVISION, divisionOfService } from '../../data/divisions';
import { TESTIMONIALS_DATA } from '../../components/home/ClientTestimonials';
import { PHASES } from '../../data/approach';
import { readFileSync } from 'node:fs';
import { CHALLENGE_CARDS, CHALLENGE_PAGES } from '../../data/challenges';
import { SERVICES } from '../../data/services';
import { SKILLS } from '../../data/skills';
import { RESOURCES_DATA } from '../../data/resources';
import { indexablePaths, parseRoute } from '../routes';

const serviceSlugs = SERVICES.map((s) => s.slug);
const skillIds = SKILLS.map((s) => s.id);
const resourceSlugs = RESOURCES_DATA.map((r) => r.slug);
const paths = new Set(indexablePaths());

describe('Geschäftsbereiche', () => {
  it('genau vier Bereiche, routbar und indexierbar', () => {
    expect(DIVISION_IDS).toEqual(['marketing', 'studios', 'media', 'technology']);
    for (const d of DIVISIONS) {
      expect(d.path).toBe(`/${d.id}`);
      expect(parseRoute(d.path)).toMatchObject({ view: 'geschaeftsbereich', slug: d.id });
      expect(paths.has(d.path), d.path).toBe(true);
    }
  });

  it('jede Leistungsseite gehört zu genau einem Geschäftsbereich', () => {
    for (const slug of serviceSlugs) expect(divisionOfService(slug), slug).toBeDefined();
    for (const slug of Object.keys(SERVICE_DIVISION)) expect(serviceSlugs, slug).toContain(slug);
  });

  it('alle Verweise der Bereiche zeigen auf existierende Inhalte', () => {
    const testimonialIds = TESTIMONIALS_DATA.map((t) => t.id);
    for (const d of DIVISIONS) {
      const hrefs = [...d.offerings.flatMap((g) => g.items).map((o) => o.href), ...d.menu.map((m) => m.href)].filter((h): h is string => Boolean(h));
      for (const h of hrefs) expect(paths.has(h), `${d.id}: ${h}`).toBe(true);
      for (const t of d.tools ?? []) expect(skillIds, `${d.id}: ${t}`).toContain(t);
      for (const r of d.resources ?? []) expect(resourceSlugs, `${d.id}: ${r}`).toContain(r);
      for (const t of d.testimonials) expect(testimonialIds, `${d.id}: ${t}`).toContain(t);
      for (const c of d.crossLinks) expect(DIVISION_IDS).toContain(c.to);
      expect(d.faq.length, d.id).toBeGreaterThanOrEqual(5);
      expect(d.method.steps.length, d.id).toBe(4);
    }
  });

  it('Media verkauft keine journalistischen Inhalte und hat keine erfundenen Referenzen', () => {
    const media = DIVISIONS.find((d) => d.id === 'media')!;
    expect(media.testimonials).toEqual([]);
    expect(media.principles?.items.length).toBeGreaterThanOrEqual(5);
    expect(media.outlook?.items.every((i) => i.status === 'geplant' || i.status === 'in Entwicklung')).toBe(true);
  });
});

describe('Fachinhalte und AI Governance', () => {

  it('alle Verweise zeigen auf existierende Inhalte', () => {
    for (const a of SERVICE_AREAS) {
      for (const s of a.services) expect(serviceSlugs, `${a.id}: ${s}`).toContain(s);
      for (const t of a.tools) expect(skillIds, `${a.id}: ${t}`).toContain(t);
      for (const r of a.resources) expect(resourceSlugs, `${a.id}: ${r}`).toContain(r);
      for (const href of a.solutions) expect(paths.has(href), `${a.id}: ${href}`).toBe(true);
      for (const g of a.serviceGroups ?? []) for (const s of g.services) expect(a.services).toContain(s);
    }
  });

  it('nur AI Governance hat noch eine eigene Seite unter /leistungen/<bereich>', () => {
    expect(AREA_IDS).toEqual(['ki-im-unternehmen']);
    expect(parseRoute('/leistungen/ki-im-unternehmen')).toMatchObject({ view: 'leistungsfeld', slug: 'ki-im-unternehmen' });
    expect(paths.has('/leistungen/ki-im-unternehmen')).toBe(true);
    for (const a of AREAS) {
      expect(parseRoute(`/leistungen/${a.id}`).view, a.id).toBe('not_found');
      expect(paths.has(`/leistungen/${a.id}`), a.id).toBe(false);
      expect(a.phaseExamples, a.id).toHaveLength(PHASES.length);
    }
  });

  it('alte Bereichs-URLs leiten per 301 direkt (ohne Kette) auf indexierbare Ziele', () => {
    const redirects = readFileSync('public/_redirects', 'utf8');
    const rules = redirects
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#'))
      .map((l) => l.split(/\s+/));
    const sources = new Set(rules.map((r) => r[0]));
    for (const [from, to] of [
      ['/leistungen/wachstum-marketing', '/marketing'],
      ['/leistungen/sales-revenue-operations', '/technology'],
      ['/leistungen/technologie-automation', '/technology'],
      ['/leistungen/strategie', '/ansatz'],
      ['/leistungen/marketing', '/marketing'],
      ['/leistungen/sales', '/technology'],
      ['/leistungen/prozesse', '/technology'],
    ]) {
      expect(redirects).toMatch(new RegExp(`^${from}\\s+${to}\\s+301$`, 'm'));
      expect(parseRoute(from).view, from).toBe('not_found');
    }
    for (const [from, to, code] of rules) {
      expect(code, from).toBe('301');
      expect(paths.has(to), `${from} → ${to}`).toBe(true);
      expect(sources.has(to), `Kette: ${from} → ${to}`).toBe(false);
    }
  });

  it('passende Leistungen: 3 Einträge, existierend, nie die Seite selbst', () => {
    for (const slug of serviceSlugs) {
      const rel = relatedServices(slug);
      expect(rel, slug).toHaveLength(3);
      expect(rel.map((r) => r.slug)).not.toContain(slug);
    }
  });
});

describe('Lösungen nach Herausforderung', () => {
  it('alle Karten verlinken auf indexierbare Seiten', () => {
    for (const c of CHALLENGE_CARDS) expect(paths.has(c.href), c.href).toBe(true);
  });

  it('Lösungsseiten sind routbar und verweisen auf existierende Inhalte', () => {
    for (const p of Object.values(CHALLENGE_PAGES)) {
      expect(parseRoute(`/loesungen/${p.slug}`)).toMatchObject({ view: 'loesung_herausforderung', slug: p.slug });
      for (const s of p.services) expect(serviceSlugs).toContain(s);
      for (const t of p.tools) expect(skillIds).toContain(t);
    }
  });

  it('/referenzen ist routbar', () => {
    expect(parseRoute('/referenzen').view).toBe('referenzen');
  });
});

import { SERVICE_DIAGRAMS, AREA_DIAGRAMS, CHALLENGE_DIAGRAMS, sectorDiagram } from '../../data/diagrams';
import { SOLUTIONS_SECTORS } from '../../data/solutionsData';

describe('Themengrafiken', () => {
  it('jede Leistung, jedes Feld und jede Lösungsseite hat eine Grafik', () => {
    for (const s of SERVICES) expect(SERVICE_DIAGRAMS[s.slug], s.slug).toBeDefined();
    for (const a of SERVICE_AREAS) expect(AREA_DIAGRAMS[a.id], a.id).toBeDefined();
    for (const c of Object.keys(CHALLENGE_PAGES)) expect(CHALLENGE_DIAGRAMS[c], c).toBeDefined();
    for (const sec of Object.values(SOLUTIONS_SECTORS)) expect(sectorDiagram(sec.slug, sec.title).spec.type).toBe('flow');
  });
});

import { existsSync } from 'node:fs';
import { VISUALS } from '../../data/visuals';

describe('Eigene Visuals', () => {
  it('jedes Visual hat beide Grössen und einen Alt-Text', () => {
    for (const [id, v] of Object.entries(VISUALS)) {
      for (const w of [480, 800]) expect(existsSync(`public/images/visuals/${id}-${w}.webp`), `${id}-${w}`).toBe(true);
      expect(v.alt.length, id).toBeGreaterThan(40);
    }
  });

  it('Bereiche verweisen nur auf vorhandene Visuals', () => {
    for (const a of SERVICE_AREAS) {
      if (a.insight) expect(VISUALS[a.insight.visual], a.id).toBeDefined();
      if (a.agentic?.visual) expect(VISUALS[a.agentic.visual], a.id).toBeDefined();
    }
  });
});

import { STUDIO_SERVICES } from '../../data/studioServices';

describe('Studios-Leistungsseiten', () => {
  it('vier Seiten, routbar, indexierbar und aus Studios-Seite und Menü verlinkt', () => {
    const studios = DIVISIONS.find((d) => d.id === 'studios')!;
    const linked = new Set([...studios.offerings.flatMap((g) => g.items).map((o) => o.href), ...studios.menu.map((m) => m.href)]);
    expect(STUDIO_SERVICES).toHaveLength(4);
    for (const s of STUDIO_SERVICES) {
      expect(s.path).toBe(`/studios/${s.slug}`);
      expect(parseRoute(s.path)).toMatchObject({ view: 'studios_leistung', slug: s.slug });
      expect(paths.has(s.path), s.path).toBe(true);
      expect(linked.has(s.path), s.path).toBe(true);
    }
    expect(parseRoute('/studios/gibt-es-nicht').view).toBe('not_found');
  });

  it('jede Seite ist vollständig und eigenständig', () => {
    const titles = new Set<string>();
    const processes = new Set<string>();
    for (const s of STUDIO_SERVICES) {
      expect(s.faq.length, s.slug).toBeGreaterThanOrEqual(6);
      expect(s.process.steps.length, s.slug).toBe(6);
      expect(s.deliverables.items.length, s.slug).toBeGreaterThanOrEqual(5);
      expect(s.offerings.groups.flatMap((g) => g.items).every((i) => i.desc.length > 60), s.slug).toBe(true);
      expect(s.seo.title.length, s.slug).toBeLessThanOrEqual(72);
      titles.add(s.seo.title);
      processes.add(s.process.steps.map((x) => x.desc).join('|'));
      for (const c of s.cross.items) expect(paths.has(c.href), `${s.slug}: ${c.href}`).toBe(true);
      if (s.testimonial) expect(TESTIMONIALS_DATA.map((t) => t.id)).toContain(s.testimonial.id);
    }
    expect(titles.size).toBe(4);
    expect(processes.size).toBe(4);
  });

  it('keine öffentliche Nennung eigener Softwareprodukte', () => {
    // Name bewusst zusammengesetzt, damit er nicht selbst im öffentlichen Repository steht.
    const product = ['perf', 'oriq'].join('');
    const files = ['src/data/divisions.ts', 'src/data/studioServices.ts', 'src/data/mediaServices.ts', 'src/data/services.ts', 'src/data/serviceAreas.ts', 'src/components/SEOHead.tsx', 'src/views/HomeView.tsx', 'index.html', 'docs/dachmarke/01-konzept.md', 'docs/dachmarke/02-studios.md'];
    for (const f of files) expect(readFileSync(f, 'utf8').toLowerCase(), f).not.toContain(product);
  });
});

import { DOCUMENTARIES } from '../../data/documentaries';

describe('Documentaries & Interviews', () => {
  const pictures = JSON.stringify(DOCUMENTARIES).match(/"name":"[a-z0-9-]+","widths":\[[\d,]+\],"fallback":\d+/g)!.map((m) => JSON.parse(`{${m}}`) as { name: string; widths: number[]; fallback: number });

  it('routbar, indexierbar und aus Studios-Seite und Menü verlinkt, interne Links gültig', () => {
    const studios = DIVISIONS.find((d) => d.id === 'studios')!;
    expect(parseRoute(DOCUMENTARIES.path).view).toBe('studios_dokumentarfilme');
    expect(paths.has(DOCUMENTARIES.path)).toBe(true);
    expect(studios.menu.map((m) => m.href)).toContain(DOCUMENTARIES.path);
    expect(studios.offerings.flatMap((g) => g.items).map((o) => o.href)).toContain(DOCUMENTARIES.path);
    for (const [, href] of JSON.stringify(DOCUMENTARIES).matchAll(/"href":"([^"]+)"/g)) expect(paths.has(href), href).toBe(true);
  });

  it('Textlinks kommen im Text vor, alle Bilddateien sind vorhanden', () => {
    for (const x of [...DOCUMENTARIES.approach.items.map((i) => [i.text, i.link] as const), ...DOCUMENTARIES.faq.map((f) => [f.a, f.link] as const), ...DOCUMENTARIES.formats.map((f) => [f.use, f.useLink] as const)]) {
      if (x[1]) expect(x[0]).toContain(x[1].label);
    }
    expect(pictures).toHaveLength(20);
    for (const p of pictures) {
      for (const f of [...p.widths.map((w) => `${w}.avif`), `${p.fallback}.webp`]) expect(existsSync(`public/images/studios/documentaries/${p.name}-${f}`), `${p.name}-${f}`).toBe(true);
    }
  });
});

import { MEDIA_SERVICES, QUALITY_STANDARDS } from '../../data/mediaServices';
import { PERSONAL_BRANDING as PERSONAL_BRANDING_DATA } from '../../data/personalBranding';

describe('Media-Seiten', () => {
  it('Personal Branding zuerst, drei journalistische Seiten und Grundsätze, routbar, indexierbar, verlinkt', () => {
    const media = DIVISIONS.find((d) => d.id === 'media')!;
    const linked = new Set([...media.offerings.flatMap((g) => g.items).map((o) => o.href), ...media.menu.map((m) => m.href)]);
    expect(media.menu[0].href).toBe('/media/personal-branding');
    expect(media.offerings[0].items[0].href).toBe('/media/personal-branding');
    expect(parseRoute('/media/personal-branding').view).toBe('media_personal_branding');
    expect(paths.has('/media/personal-branding')).toBe(true);
    expect(MEDIA_SERVICES.map((m) => m.slug)).toEqual(['recherche-redaktion', 'reportagen-dokumentationen', 'publishing']);
    // Aufgelöste Interview-Seite: 301 auf die journalistische Seite, nicht auf Personal Branding
    expect(parseRoute('/media/interviews').view).toBe('not_found');
    expect(readFileSync('public/_redirects', 'utf8')).toMatch(/^\/media\/interviews\s+\/media\/recherche-redaktion\s+301$/m);
    for (const s of MEDIA_SERVICES) {
      expect(parseRoute(s.path)).toMatchObject({ view: 'media_leistung', slug: s.slug });
      expect(paths.has(s.path), s.path).toBe(true);
      expect(linked.has(s.path), s.path).toBe(true);
      expect(s.faq.length, s.slug).toBeGreaterThanOrEqual(6);
      expect(s.contact?.mode, s.slug).toBe('editorial');
      expect(s.testimonial, s.slug).toBeUndefined();
      for (const c of s.cross.items) expect(paths.has(c.href), `${s.slug}: ${c.href}`).toBe(true);
    }
    expect(new Set(MEDIA_SERVICES.map((s) => s.process.steps.map((x) => x.desc).join('|'))).size).toBe(3);
  });

  it('Qualitätsstandards: sieben Standards, alle geforderten Themen abgedeckt', () => {
    expect(QUALITY_STANDARDS.map((q) => q.title)).toEqual(['Fundierte Recherche', 'Faktenorientierung', 'Inhaltliche Tiefe', 'Transparenz', 'Authentizität', 'Produktionsqualität', 'Redaktionelle Verantwortung']);
    const text = JSON.stringify(QUALITY_STANDARDS);
    for (const t of ['Quellen', 'Meinungen', 'Auftraggeber', 'Ghostwriting', 'Geschäftsbeziehungen', 'Vertraulichkeit', 'Zitatrecht', 'KI', 'berichtigt']) expect(text, t).toContain(t);
    expect(parseRoute('/media/qualitaetsstandards').view).toBe('media_qualitaet');
    expect(paths.has('/media/qualitaetsstandards')).toBe(true);
    expect(readFileSync('public/_redirects', 'utf8')).toMatch(/^\/media\/redaktionelle-grundsaetze\s+\/media\/qualitaetsstandards\s+301$/m);
  });

  it('Media: Claim, Subheadline und Bezeichnung wie freigegeben, keine journalistische Selbstbezeichnung', () => {
    const media = DIVISIONS.find((d) => d.id === 'media')!;
    expect(media.tagline).toBe('Redaktion & Medienformate');
    expect(media.hero.lines).toEqual(['Content with', 'substance.']);
    expect(media.hero.intro).toBe(
      'Wir entwickeln fundiert recherchierte Inhalte, redaktionelle Medienformate und glaubwürdige Personenmarken. Von der inhaltlichen Konzeption und Recherche über die professionelle Produktion bis zur Veröffentlichung und langfristigen Weiterentwicklung.',
    );
    const publicText = JSON.stringify([media, MEDIA_SERVICES, QUALITY_STANDARDS, PERSONAL_BRANDING_DATA]);
    expect(publicText).not.toMatch(/journalis|presserat/i);
  });

  it('kein Podcast-Angebot auf der Website', () => {
    const files = ['src/data/divisions.ts', 'src/data/studioServices.ts', 'src/data/leadFlows.ts', 'src/views/HomeView.tsx', 'src/views/DivisionView.tsx', 'src/components/SEOHead.tsx'];
    for (const f of files) expect(readFileSync(f, 'utf8').toLowerCase(), f).not.toMatch(/podcast|audio-show/);
    const mediaText = JSON.stringify(MEDIA_SERVICES).toLowerCase();
    expect(mediaText).not.toMatch(/podcast|audio-show/);
  });
});

import { PERSONAL_BRANDING } from '../../data/personalBranding';
import { LEAD_FLOWS, resolveFlow } from '../../data/leadFlows';

describe('Personal Branding', () => {
  const pb = PERSONAL_BRANDING;
  it('Hero exakt wie freigegeben', () => {
    expect(pb.hero.eyebrow).toBe('Personal Branding & Thought Leadership');
    expect(pb.hero.lines).toEqual(['Build authority.', 'Become the reference.']);
    expect(pb.hero.subheadline).toBe(
      'Wir unterstützen Unternehmer, Führungskräfte und Experten beim strategischen Aufbau ihrer Personenmarke. Von der persönlichen Positionierung über die redaktionelle Begleitung und professionelle Content-Produktion bis zum gezielten Aufbau von Reichweite, Vertrauen und fachlicher Autorität.',
    );
    expect([pb.hero.primaryCta, pb.hero.secondaryCta]).toEqual(['Personenmarke entwickeln', 'Unser Ansatz']);
  });

  it('vollständig: sechs Felder, Wirkungskette, vier Bereiche, fünf Phasen, mind. zehn FAQ', () => {
    expect(pb.dimensions).toHaveLength(6);
    expect(pb.impact.steps.map((s) => s.title)).toEqual(['Positionierung', 'Content & Publikation', 'Relevante Reichweite', 'Fachliche Autorität', 'Vertrauen', 'Anfragen', 'Geschäftsmöglichkeiten', 'Kundenentwicklung']);
    expect(pb.collaboration.roles.map((r) => r.division)).toEqual(['media', 'studios', 'marketing', 'technology']);
    expect(pb.method.phases).toHaveLength(5);
    expect(pb.faq.length).toBeGreaterThanOrEqual(10);
    for (const d of pb.dimensions) if ('link' in d && d.link) expect(paths.has(d.link.href), d.link.href).toBe(true);
  });

  it('kommerzielle Strecke mit CRM-Lead, nicht der redaktionelle E-Mail-Weg', () => {
    expect(resolveFlow('/media/personal-branding').id).toBe('personalbranding');
    expect(LEAD_FLOWS.media.questions[0].routes?.['Personal Branding']).toBe('personalbranding');
  });

  it('keine Preise, Garantien oder Followerzahlen', () => {
    const text = JSON.stringify(pb);
    expect(text).not.toMatch(/CHF|garantier(t|en) (wir|Ihnen)|\d+[' ]?\d* Follower/);
  });
});

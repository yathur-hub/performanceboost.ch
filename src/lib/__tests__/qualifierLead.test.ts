import { describe, expect, it } from 'vitest';
import { EDITORIAL_ROUTE, LEAD_FLOWS, resolveFlow } from '../../data/leadFlows';
import { EMPTY_CONTACT, buildQualifierPayload, validateContact } from '../qualifierLead';
import { overlayLocation } from '../../components/ContactModal';

const ctx = {
  formId: 'qualifier', formName: 'Test', formLocation: 'overlay_x', pageType: 'leistung', pageUrl: 'https://performanceboost.ch/x',
  conversionPath: '/x', formStartedAt: null, submittedAt: '2026-11-06T10:00:00.000Z', attribution: { firstTouch: null, lastTouch: null },
} as const;

describe('Formularstrecken', () => {
  it('ordnet Seiten der passenden Strecke zu', () => {
    expect(resolveFlow('/').id).toBe('general');
    expect(resolveFlow('/leistungen/marketing-automation').id).toBe('automation');
    expect(resolveFlow('/marketing').id).toBe('marketing');
    expect(resolveFlow('/studios').id).toBe('studios');
    expect(resolveFlow('/media/').id).toBe('media');
    expect(resolveFlow('/technology').id).toBe('technology');
    expect(resolveFlow('/leistungen/ki-im-unternehmen').id).toBe('ai');
    expect(resolveFlow('/leistungen/paid-social-ecommerce').id).toBe('ecommerce');
    expect(resolveFlow('/loesungen/vertrieb-optimieren').id).toBe('sales');
    expect(resolveFlow('/loesungen/handwerk').id).toBe('branch');
    expect(resolveFlow('/referenzen/').id).toBe('general');
    expect(resolveFlow('/performance-analyse').id).toBe('analyse');
    expect(resolveFlow('/performance-analyse/').id).toBe('analyse');
  });

  it('jede Strecke ohne Weiche endet mit Grösse und Zeitpunkt, alle Fragen haben Optionen', () => {
    for (const f of Object.values(LEAD_FLOWS)) {
      for (const q of f.questions.filter((x) => !x.freeText)) expect(q.options.length, `${f.id}/${q.id}`).toBeGreaterThanOrEqual(3);
      if (f.questions.some((q) => q.routes)) continue;
      expect(f.questions.slice(-2).map((q) => q.id), f.id).toEqual(['size', 'timing']);
    }
  });

  it('Weichen: jede Antwort führt auf eine bestehende Strecke oder auf den redaktionellen Hinweis', () => {
    for (const f of Object.values(LEAD_FLOWS)) {
      for (const q of f.questions.filter((x) => x.routes)) {
        expect(Object.keys(q.routes!).sort(), `${f.id}/${q.id}`).toEqual([...q.options].sort());
        for (const target of Object.values(q.routes!)) {
          if (target === EDITORIAL_ROUTE) continue;
          expect(LEAD_FLOWS[target], `${f.id} → ${target}`).toBeDefined();
          expect(LEAD_FLOWS[target].questions.some((x) => x.routes), `${target} darf keine weitere Weiche haben`).toBe(false);
        }
      }
    }
  });

  it('redaktionelle Anliegen sind von der Startseite und von Media aus erreichbar', () => {
    const editorialFrom = (id: string) => LEAD_FLOWS[id].questions.some((q) => Object.values(q.routes ?? {}).includes(EDITORIAL_ROUTE));
    expect(editorialFrom('general')).toBe(true);
    expect(editorialFrom('media')).toBe(true);
  });

  it('overlayLocation ist pro Seite eindeutig', () => {
    expect(overlayLocation('/')).toBe('overlay_startseite');
    expect(overlayLocation('/leistungen/ai-automation/')).toBe('overlay_leistungen_ai-automation');
  });
});

describe('Kontaktangaben', () => {
  it('verlangt Anrede, Firma, Name, E-Mail und Datenschutz-Einwilligung; Telefon und Marketing optional', () => {
    expect(Object.keys(validateContact(EMPTY_CONTACT)).sort()).toEqual(['company', 'email', 'firstName', 'lastName', 'privacyConsent', 'salutation']);
    const ok = { ...EMPTY_CONTACT, salutation: 'Frau' as const, company: 'Muster AG', firstName: 'Anna', lastName: 'Muster', email: 'anna@muster.ch', privacyConsent: true };
    expect(validateContact(ok)).toEqual({});
  });

  it('Payload: formId qualifier, kein Jahresumsatz, Antworten und Einwilligungen in message', () => {
    const flow = LEAD_FLOWS.sales;
    const v = { ...EMPTY_CONTACT, salutation: 'Herr' as const, company: 'Muster AG', firstName: 'Max', lastName: 'Muster', email: 'max@muster.ch', privacyConsent: true, marketingConsent: false };
    const p = buildQualifierPayload(flow, { problem: ['Anfragen bleiben liegen'], size: ['10–49'] }, v, ctx);
    expect(p.formId).toBe('qualifier');
    expect(p.annualRevenue).toBe('');
    expect(p.salutation).toBe('Herr');
    expect(p.message).toContain('Anfragen bleiben liegen');
    expect(p.message).toContain('Einwilligung Datenschutz: ja');
    expect(p.message).toContain('Einwilligung Marketing (E-Mail): nein');
    expect(p.qualification.answers).toHaveLength(2);
    expect(p.consent.privacy).toBe(true);
  });
});

describe('Strecke Performance-Analyse', () => {
  const flow = LEAD_FLOWS.analyse;

  it('fragt nicht nach Budget, begründet jede Auswahlfrage und hat höchstens sechs Fragen', () => {
    expect(flow.questions.length).toBeLessThanOrEqual(6);
    for (const q of flow.questions) {
      if (!q.freeText) expect(q.why, q.id).toBeTruthy();
      expect(q.id).not.toBe('budget');
    }
  });

  it('Freitext ist freiwillig: ohne Antwort fehlt die Frage im Payload, mit Antwort steht sie in message und qualification', () => {
    const values = { ...EMPTY_CONTACT, salutation: 'Frau' as const, company: 'Muster AG', firstName: 'Anna', lastName: 'Muster', email: 'anna@muster.ch', privacyConsent: true };
    const base = { blocker: ['Unser Wachstum ist schwer planbar.'], situation: ['Unser Umsatz ist deutlich rückläufig.'] };
    const without = buildQualifierPayload(flow, base, values, ctx);
    expect(without.qualification.answers.map((a) => a.id)).toEqual(['blocker', 'situation']);
    const withText = buildQualifierPayload(flow, { ...base, tried: ['Neue Agentur'] }, values, ctx);
    expect(withText.message).toContain('Was haben Sie bereits unternommen? Neue Agentur');
    expect(withText.qualification.flow).toBe('analyse');
  });

  it('spiegelt nur bestehende Fragen', () => {
    const ids = flow.questions.map((q) => q.id);
    for (const id of flow.mirror!.questionIds) expect(ids).toContain(id);
  });
});

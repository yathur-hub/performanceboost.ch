/**
 * Qualifizierende Formularstrecke («Potenzial besprechen»), im Overlay und auf /kontakt.
 * Schritte: Auswahlfragen der Strecke (src/data/leadFlows.ts) → Kontaktangaben mit Einwilligungen.
 * Optionale Erweiterungen pro Strecke (z. B. Performance-Analyse): Einleitung (`intro`), Begründung je Frage (`why`),
 * freiwillige Freitextfrage (`freeText`), eigene Texte im Kontaktschritt (`contact`) und eine Bestätigung, die die Antworten
 * wörtlich zurückgibt (`mirror`).
 * Weichen (`routes`): Die Antwort bestimmt die Strecke, mit der es weitergeht. Redaktionelle Anliegen (EDITORIAL_ROUTE)
 * enden mit einem Hinweis auf die E-Mail-Adresse und werden nicht an n8n gesendet (kein Verkaufs-Lead im CRM).
 * Tracking: form_start, form_step_complete (form_step = Fragen-ID), form_submit, generate_lead (nur nach n8n-Bestätigung),
 * form_error. Keine Personendaten im dataLayer.
 */
import React, { useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, AlertCircle, Lock, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { trackEvent } from '../lib/analytics';
import { getAttribution } from '../lib/attribution';
import { parseRoute } from '../lib/routes';
import { CONTACT_WEBHOOK_URL, SITE } from '../config/site';
import { isConfirmedLead } from '../lib/leadPayload';
import { buildLeadEnvelope, classificationTracking, newSubmissionId } from '../lib/leadEnvelope';
import { classifyLead } from '../data/leadTaxonomy';
import { EDITORIAL_ROUTE, LEAD_FLOWS, type LeadFlow } from '../data/leadFlows';
import {
  EMPTY_CONTACT,
  MARKETING_CONSENT_TEXT,
  QUALIFIER_FORM_ID,
  buildQualifierPayload,
  validateContact,
  type Answers,
  type ContactField,
  type ContactValues,
} from '../lib/qualifierLead';
import Link from './Link';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const inputClass =
  'w-full bg-surface border border-slate-300 focus:border-[#686CFA] focus:ring-3 focus:ring-[#686CFA]/15 rounded-xl py-3 px-3.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 transition-colors outline-none aria-[invalid=true]:border-red-400';

export default function LeadFunnel({ flow: initialFlow, formLocation, onDone }: { flow: LeadFlow; formLocation: string; onDone?: () => void }) {
  // Aktive Strecke: startet mit der Strecke der Seite und wechselt an einer Weiche in die Strecke des Anliegens.
  const [flow, setFlow] = useState<LeadFlow>(initialFlow);
  const [editorial, setEditorial] = useState(false);
  const total = flow.questions.length + 1;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [values, setValues] = useState<ContactValues>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [draft, setDraft] = useState('');
  const startedAt = useRef<string | null>(null);
  // Eine ID pro Formularinstanz: Wiederholte Absendeversuche tragen dieselbe ID (Idempotenz in n8n und Cockpit).
  const submissionId = useRef<string>(newSubmissionId());
  const formRef = useRef<HTMLFormElement>(null);

  const tracking = useMemo(
    () => () => ({
      form_id: QUALIFIER_FORM_ID,
      form_name: flow.title,
      form_location: formLocation,
      page_type: parseRoute(window.location.pathname).pageType,
      segment: flow.id,
      // Geschäftsbereich und Leistung (ohne Personendaten); Antworten nur für bereichsübergreifende Anfragen relevant
      ...classificationTracking(classifyLead(window.location.pathname, flow.id)),
    }),
    [flow, formLocation],
  );

  const start = () => {
    if (startedAt.current) return;
    startedAt.current = new Date().toISOString();
    trackEvent('form_start', tracking());
  };

  const question = step < flow.questions.length ? flow.questions[step] : null;
  const progress = Math.round(((step + (status === 'success' ? 1 : 0)) / total) * 100);

  const completeQuestion = (id: string) => {
    trackEvent('form_step_complete', { ...tracking(), form_step: id });
    setStep((s) => s + 1);
  };

  /** Freitextfrage abschliessen: leerer Text = übersprungen (keine Antwort im Payload). */
  const completeText = () => {
    if (!question) return;
    start();
    const text = draft.trim().slice(0, 1000);
    setAnswers((prev) => {
      const next = { ...prev };
      if (text) next[question.id] = [text];
      else delete next[question.id];
      return next;
    });
    completeQuestion(question.id);
  };

  const goBack = () => {
    if (editorial) return setEditorial(false);
    const prev = flow.questions[step - 1];
    if (prev?.freeText) setDraft(answers[prev.id]?.[0] ?? '');
    setStep((s) => Math.max(0, s - 1));
  };

  const choose = (opt: string) => {
    if (!question) return;
    start();
    // Weiche: nachfolgende Fragen durch die Strecke des gewählten Anliegens ersetzen
    const target = question.routes?.[opt];
    if (target) {
      setAnswers((prev) => ({ ...prev, [question.id]: [opt] }));
      trackEvent('form_step_complete', { ...tracking(), form_step: question.id });
      if (target === EDITORIAL_ROUTE) {
        window.setTimeout(() => setEditorial(true), 180);
        return;
      }
      const next = LEAD_FLOWS[target];
      if (next) {
        const head = flow.questions.slice(0, step + 1);
        setFlow({ ...next, questions: [...head, ...next.questions] });
      }
      window.setTimeout(() => setStep((s) => s + 1), 180);
      return;
    }
    if (question.multi) {
      setAnswers((prev) => {
        const cur = prev[question.id] ?? [];
        return { ...prev, [question.id]: cur.includes(opt) ? cur.filter((o) => o !== opt) : [...cur, opt] };
      });
    } else {
      setAnswers((prev) => ({ ...prev, [question.id]: [opt] }));
      window.setTimeout(() => completeQuestion(question.id), 180);
    }
  };

  const set = <K extends keyof ContactValues>(key: K, value: ContactValues[K]) => {
    start();
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key as ContactField]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;
    const validation = validateContact(values);
    const invalid = Object.keys(validation) as ContactField[];
    if (invalid.length) {
      setErrors(validation);
      trackEvent('form_error', { ...tracking(), error_type: 'validation', error_fields: invalid.join(',') });
      formRef.current?.querySelector<HTMLElement>(`[name="${invalid[0]}"]`)?.focus();
      return;
    }
    setStatus('submitting');
    trackEvent('form_submit', tracking());
    const route = parseRoute(window.location.pathname);
    const envelope = buildLeadEnvelope({ submissionId: submissionId.current, formId: QUALIFIER_FORM_ID, formType: 'qualifier', flowId: flow.id, answers });
    const payload = { ...buildQualifierPayload(flow, answers, values, {
      formId: QUALIFIER_FORM_ID,
      formName: `Formularstrecke ${flow.title}`,
      formLocation,
      pageType: route.pageType,
      pageUrl: `${window.location.origin}${window.location.pathname}`,
      conversionPath: route.path,
      formStartedAt: startedAt.current,
      submittedAt: new Date().toISOString(),
      attribution: getAttribution(),
    }), ...envelope };
    try {
      const res = await fetch(CONTACT_WEBHOOK_URL, {
        method: 'POST',
        // text/plain vermeidet den CORS-Preflight; n8n parst den JSON-String.
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(payload),
      });
      if (!(await isConfirmedLead(res))) throw new Error(`Lead nicht bestätigt (HTTP ${res.status})`);
      trackEvent('generate_lead', tracking());
      setStatus('success');
    } catch {
      trackEvent('form_error', { ...tracking(), error_type: 'submit' });
      setStatus('error');
    }
  };

  if (status === 'success' && flow.mirror) {
    const mirrored = flow.mirror.questionIds.flatMap((id) => answers[id] ?? []);
    return (
      <div role="status" className="py-4 space-y-5">
        <span className="w-14 h-14 rounded-full bg-[#686CFA]/10 text-[#686CFA] flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </span>
        <h3 className="text-xl sm:text-2xl font-display font-semibold text-slate-950">Danke, {values.firstName.trim()}.</h3>
        {mirrored.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm text-slate-600">Sie haben uns geschrieben:</p>
            <ul className="space-y-2">
              {mirrored.map((a) => (
                <li key={a} className="border-l-2 border-[#686CFA] pl-3 text-sm font-semibold text-slate-900 leading-relaxed">{a}</li>
              ))}
            </ul>
          </div>
        )}
        <p className="text-sm text-slate-600 leading-relaxed">
          {flow.mirror.text} Yathur Nathan meldet sich innert eines Arbeitstags persönlich bei Ihnen, mit einem Terminvorschlag für ein
          erstes Gespräch.
        </p>
        {answers.timing?.[0] === 'Ich informiere mich erst einmal.' && (
          <p className="text-sm text-slate-600 leading-relaxed">Kein Druck. Gerne sprechen wir auch dann, wenn Sie erst eine Einschätzung möchten.</p>
        )}
        {onDone && (
          <button type="button" onClick={onDone} className="text-sm font-semibold text-accent-strong hover:text-[#686CFA]">
            Schliessen
          </button>
        )}
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div role="status" className="py-6 text-center space-y-4">
        <span className="mx-auto w-14 h-14 rounded-full bg-[#686CFA]/10 text-[#686CFA] flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </span>
        <h3 className="text-xl sm:text-2xl font-display font-semibold text-slate-950">Danke, Ihre Anfrage ist angekommen.</h3>
        <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
          Yathur Nathan meldet sich innert eines Arbeitstags persönlich bei Ihnen, mit einer ersten Einschätzung und einem
          Terminvorschlag für das kostenlose Erstgespräch.
        </p>
        {onDone && (
          <button type="button" onClick={onDone} className="text-sm font-semibold text-accent-strong hover:text-[#686CFA]">
            Schliessen
          </button>
        )}
      </div>
    );
  }

  const err = (f: ContactField) => errors[f] && (
    <p id={`lf-${f}-error`} className="mt-1 text-xs text-red-600">{errors[f]}</p>
  );
  const aria = (f: ContactField) => ({ 'aria-invalid': !!errors[f], 'aria-describedby': errors[f] ? `lf-${f}-error` : undefined });

  return (
    <div className="space-y-6">
      {/* Fortschritt */}
      <div>
        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
          <span>{question?.routes ? `Schritt ${step + 1}` : `Schritt ${Math.min(step + 1, total)} von ${total}`}</span>
          {(step > 0 || editorial) && (
            <button type="button" onClick={goBack} className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-slate-900">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Zurück
            </button>
          )}
        </div>
        <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden" role="progressbar" aria-label="Fortschritt der Anfrage" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <div className="h-full bg-[#686CFA] transition-all duration-500" style={{ width: `${Math.max(6, progress)}%` }} />
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={editorial ? 'editorial' : question ? question.id : 'contact'}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -24 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
      {editorial ? (
        <div className="space-y-4">
          <h3 className="text-xl sm:text-2xl font-display font-semibold text-slate-950 leading-snug">Redaktionelle Anliegen per E-Mail</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Themenvorschläge, Hinweise, Interview- und Medienanfragen behandeln wir getrennt von Kundenanfragen. Sie werden nicht in
            unser Vertriebssystem übernommen. Schreiben Sie uns kurz, worum es geht und bis wann Sie eine Antwort brauchen.
          </p>
          <p className="text-xs text-slate-500 leading-relaxed">
            Bitte senden Sie vertrauliche Unterlagen nicht ungefragt. Wir melden uns und besprechen mit Ihnen einen geeigneten Weg.
          </p>
          <a
            href={`mailto:${SITE.email}?subject=${encodeURIComponent('Redaktion: ')}`}
            onClick={() => trackEvent('cta_click', { cta_location: `${formLocation}_redaktion`, cta_target: 'mailto' })}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-full bg-[#686CFA] hover:bg-[#5a5fe0] text-white font-display font-semibold transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" /> E-Mail schreiben
          </a>
        </div>
      ) : question?.freeText ? (
        <div className="space-y-4">
          <label htmlFor={`lf-q-${question.id}`} className="block text-xl sm:text-2xl font-display font-semibold text-slate-950 leading-snug">
            {question.label}
          </label>
          {question.hint && <p className="text-sm text-slate-500 -mt-2">{question.hint}</p>}
          <textarea
            id={`lf-q-${question.id}`}
            rows={4}
            maxLength={1000}
            value={draft}
            onChange={(e) => { start(); setDraft(e.target.value); }}
            placeholder={question.freeText.placeholder}
            className={inputClass}
          />
          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={completeText}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-full bg-[#686CFA] hover:bg-[#5a5fe0] text-white font-display font-semibold transition-colors"
            >
              {draft.trim() ? 'Weiter' : 'Überspringen'} <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          {question.why && <p className="text-xs text-slate-500 italic">Wozu wir fragen: {question.why}</p>}
        </div>
      ) : question ? (
        <div className="space-y-5">
        {step === 0 && flow.intro && (
          <div className="space-y-1 rounded-2xl bg-[#686CFA]/[0.05] border border-[#CBCBFC]/40 px-4 py-3">
            <p className="text-sm font-display font-semibold text-slate-900">{flow.intro.title}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{flow.intro.text}</p>
          </div>
        )}
        <fieldset className="space-y-4">
          <legend className="text-xl sm:text-2xl font-display font-semibold text-slate-950 leading-snug">{question.label}</legend>
          {question.hint && <p className="text-sm text-slate-500 -mt-2">{question.hint}</p>}
          <div className={`grid gap-2.5 ${question.compact ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
            {question.options.map((opt) => {
              const selected = answers[question.id]?.includes(opt) ?? false;
              return (
                <button
                  key={opt}
                  type="button"
                  role={question.multi ? 'checkbox' : 'radio'}
                  data-route={question.routes?.[opt]}
                  aria-checked={selected}
                  onClick={() => choose(opt)}
                  className={`group flex items-center justify-between gap-3 text-left rounded-2xl border font-semibold transition-all ${question.compact ? 'px-3 py-2.5 text-[13px] leading-snug min-h-[48px]' : 'px-4 py-3.5 text-sm min-h-[56px]'} ${
                    selected
                      ? 'border-[#686CFA] bg-[#686CFA]/8 text-slate-950 shadow-[0_0_0_1px_#686CFA]'
                      : 'border-slate-200 bg-surface text-slate-800 hover:border-[#686CFA]/50 hover:bg-[#686CFA]/[0.03]'
                  }`}
                >
                  <span>{opt}</span>
                  <span
                    className={`w-5 h-5 shrink-0 flex items-center justify-center border transition-colors ${question.multi ? 'rounded-md' : 'rounded-full'} ${
                      selected ? 'bg-[#686CFA] border-[#686CFA] text-white' : 'border-slate-300 text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
          {question.multi && (
            <button
              type="button"
              disabled={!answers[question.id]?.length}
              onClick={() => completeQuestion(question.id)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-full bg-[#686CFA] hover:bg-[#5a5fe0] disabled:bg-slate-200 disabled:text-slate-400 text-white font-display font-semibold transition-colors"
            >
              Weiter <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          {question.why && <p className="text-xs text-slate-500 italic">Wozu wir fragen: {question.why}</p>}
        </fieldset>
        </div>
      ) : (
        <form ref={formRef} onSubmit={submit} noValidate className="space-y-4">
          <div>
            <h3 className="text-xl sm:text-2xl font-display font-semibold text-slate-950 leading-snug">{flow.contact?.title ?? 'Wohin dürfen wir Ihre Einschätzung senden?'}</h3>
            <p className="mt-1 text-sm text-slate-500">{flow.contact?.text ?? 'Sie erhalten innert eines Arbeitstags eine persönliche Antwort.'}</p>
          </div>

          <fieldset>
            <legend className="block text-sm font-semibold text-slate-800 mb-1.5">Anrede <span className="text-[#686CFA]">*</span></legend>
            <div className="flex gap-2.5" role="radiogroup">
              {(['Frau', 'Herr'] as const).map((s) => (
                <label key={s} className={`flex-1 sm:flex-none cursor-pointer rounded-xl border px-5 py-2.5 text-sm font-semibold text-center transition-colors ${values.salutation === s ? 'border-[#686CFA] bg-[#686CFA]/8 text-slate-950' : 'border-slate-300 text-slate-700 hover:border-[#686CFA]/50'}`}>
                  <input type="radio" name="salutation" value={s} checked={values.salutation === s} onChange={() => set('salutation', s)} className="sr-only" {...aria('salutation')} />
                  {s}
                </label>
              ))}
            </div>
            {err('salutation')}
          </fieldset>

          <div>
            <label htmlFor="lf-company" className="block text-sm font-semibold text-slate-800 mb-1.5">Unternehmen <span className="text-[#686CFA]">*</span></label>
            <input id="lf-company" name="company" autoComplete="organization" className={inputClass} value={values.company} onChange={(e) => set('company', e.target.value)} {...aria('company')} />
            {err('company')}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="lf-firstName" className="block text-sm font-semibold text-slate-800 mb-1.5">Vorname <span className="text-[#686CFA]">*</span></label>
              <input id="lf-firstName" name="firstName" autoComplete="given-name" className={inputClass} value={values.firstName} onChange={(e) => set('firstName', e.target.value)} {...aria('firstName')} />
              {err('firstName')}
            </div>
            <div>
              <label htmlFor="lf-lastName" className="block text-sm font-semibold text-slate-800 mb-1.5">Nachname <span className="text-[#686CFA]">*</span></label>
              <input id="lf-lastName" name="lastName" autoComplete="family-name" className={inputClass} value={values.lastName} onChange={(e) => set('lastName', e.target.value)} {...aria('lastName')} />
              {err('lastName')}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="lf-email" className="block text-sm font-semibold text-slate-800 mb-1.5">E-Mail-Adresse <span className="text-[#686CFA]">*</span></label>
              <input id="lf-email" name="email" type="email" inputMode="email" autoComplete="email" className={inputClass} value={values.email} onChange={(e) => set('email', e.target.value)} {...aria('email')} />
              {err('email')}
            </div>
            <div>
              <label htmlFor="lf-phone" className="block text-sm font-semibold text-slate-800 mb-1.5">Telefonnummer <span className="font-normal text-slate-400">(optional)</span></label>
              <input id="lf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+41" className={inputClass} value={values.phone} onChange={(e) => set('phone', e.target.value)} {...aria('phone')} />
              {err('phone')}
            </div>
          </div>

          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="lf-hp">Website</label>
            <input id="lf-hp" name="hp_url" tabIndex={-1} autoComplete="off" value={values.hp_url} onChange={(e) => setValues((v) => ({ ...v, hp_url: e.target.value }))} />
          </div>

          <div className="space-y-3 pt-1">
            <label className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed cursor-pointer">
              <input type="checkbox" name="privacyConsent" checked={values.privacyConsent} onChange={(e) => set('privacyConsent', e.target.checked)} className="mt-0.5 w-4.5 h-4.5 shrink-0 accent-[#686CFA]" {...aria('privacyConsent')} />
              <span>
                Ich bin damit einverstanden, dass performanceboost meine Angaben zur Bearbeitung meiner Anfrage speichert und verwendet. Details in der{' '}
                <Link href="/datenschutz" target="_blank" className="underline underline-offset-2 hover:text-accent-strong">Datenschutzerklärung</Link>. <span className="text-[#686CFA]">*</span>
              </span>
            </label>
            {err('privacyConsent')}
            <label className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed cursor-pointer">
              <input type="checkbox" name="marketingConsent" checked={values.marketingConsent} onChange={(e) => set('marketingConsent', e.target.checked)} className="mt-0.5 w-4.5 h-4.5 shrink-0 accent-[#686CFA]" />
              <span>{MARKETING_CONSENT_TEXT} <span className="text-slate-400">(optional)</span></span>
            </label>
          </div>

          {status === 'error' && (
            <p role="alert" className="flex gap-2 rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-700">
              <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" aria-hidden="true" />
              Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an {SITE.email}.
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-full bg-[#686CFA] hover:bg-[#5a5fe0] disabled:opacity-70 text-white font-display font-semibold transition-colors whitespace-nowrap"
          >
            {status === 'submitting' ? 'Wird gesendet …' : flow.contact?.submitLabel ?? 'Anfrage senden'} {status !== 'submitting' && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
          </button>
          <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
            <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> {flow.contact?.note ?? 'Kostenlos und unverbindlich. Keine Weitergabe an Dritte zu Werbezwecken.'}
          </p>
        </form>
      )}
      </motion.div>
      </AnimatePresence>
    </div>
  );
}

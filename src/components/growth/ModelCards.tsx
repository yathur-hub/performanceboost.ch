/** Die drei Zusammenarbeitsmodelle. Das External Growth Department ist das Kernangebot und nimmt die volle Breite ein. */
import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import Link from '../Link';
import { MODELS, MODELS_NOTE, type CollaborationModel } from '../../data/growth';

function Scope({ items, columns = false }: { items: string[]; columns?: boolean }) {
  return (
    <div className={columns ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5' : 'space-y-2.5'} role="list">
      {items.map((it) => (
        <p key={it} role="listitem" className="flex gap-2.5 text-body-sm text-slate-700 leading-relaxed">
          <Check className="w-4 h-4 text-[#686CFA] shrink-0 mt-1" aria-hidden="true" /> {it}
        </p>
      ))}
    </div>
  );
}

function Heading({ m }: { m: CollaborationModel }) {
  return (
    <div>
      <h3 lang="en" className={`font-display font-semibold text-slate-900 tracking-tight ${m.core ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>{m.name}</h3>
      <p className="mt-1 text-sm font-semibold text-accent-strong">{m.german}</p>
    </div>
  );
}

function ModelLink({ m, here }: { m: CollaborationModel; here?: string }) {
  if (m.link.href === here) return null;
  return (
    <Link href={m.link.href} className="mt-auto pt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#686CFA] hover:text-accent-strong w-fit">
      {m.link.label} <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </Link>
  );
}

/** `here`: Pfad der aktuellen Seite, damit eine Karte nicht auf sich selbst verlinkt. */
export function ModelCards({ here }: { here?: string }) {
  const core = MODELS.find((m) => m.core)!;
  const steps = MODELS.filter((m) => !m.core);
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {steps.map((m) => (
          <article key={m.id} className="flex flex-col rounded-3xl border border-line/80 bg-surface p-7 sm:p-9">
            <Heading m={m} />
            <p className="mt-4 text-body text-slate-900 leading-relaxed">{m.forWhom}</p>
            <p className="mt-2 text-body-sm text-slate-600 leading-relaxed">{m.desc}</p>
            <div className="mt-5"><Scope items={m.scope} /></div>
            <p className="mt-6 border-t border-line pt-4 text-body-sm text-slate-800 leading-relaxed">
              <span className="font-semibold text-accent-strong">Ergebnis</span><br />{m.result}
            </p>
            <p className="mt-3 text-xs text-slate-500">{m.form}</p>
            <ModelLink m={m} here={here} />
          </article>
        ))}
      </div>
      <article className="rounded-3xl border border-[#686CFA]/60 bg-[#686CFA]/[0.07] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-5 flex flex-col">
          <Heading m={core} />
          <p className="mt-4 text-body text-slate-900 leading-relaxed">{core.forWhom}</p>
          <p className="mt-2 text-body-sm text-slate-600 leading-relaxed">{core.desc}</p>
          <ModelLink m={core} here={here} />
        </div>
        <div className="lg:col-span-7">
          <Scope items={core.scope} columns />
          <p className="mt-6 border-t border-line pt-4 text-body-sm text-slate-800 leading-relaxed">
            <span className="font-semibold text-accent-strong">Ergebnis</span><br />{core.result}
          </p>
          <p className="mt-3 text-xs text-slate-500">{core.form}</p>
        </div>
      </article>
      <p className="text-body-sm text-slate-500 leading-relaxed max-w-3xl">{MODELS_NOTE}</p>
    </div>
  );
}

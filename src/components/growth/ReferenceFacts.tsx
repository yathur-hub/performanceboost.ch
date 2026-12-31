/** Einordnung einer Kundenstimme: Aufgabe, Beitrag, Ergebnis. Ausschliesslich wörtliche Auszüge aus dem Zitat. */
import React from 'react';
import { REFERENCE_FACTS } from '../../data/growth';

export function ReferenceFacts({ id }: { id: string }) {
  const f = REFERENCE_FACTS[id];
  if (!f) return null;
  return (
    <dl className="grid grid-cols-1 gap-3 border-y border-line py-5">
      {[
        ['Aufgabe', f.task],
        ['Unser Beitrag', f.contribution],
        ['Ergebnis', f.outcome],
      ].map(([label, text]) => (
        <div key={label} className="grid grid-cols-1 sm:grid-cols-[7.5rem_1fr] gap-x-4 gap-y-0.5">
          <dt className="text-xs font-semibold text-accent-strong sm:pt-0.5">{label}</dt>
          <dd className="text-body-sm text-slate-900 leading-relaxed">«… {text} …»</dd>
        </div>
      ))}
    </dl>
  );
}

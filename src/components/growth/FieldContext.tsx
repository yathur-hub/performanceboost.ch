/** Rückverweis einer einzelnen Leistung auf das Gesamtbild. Die Leistung bleibt ausdrücklich einzeln buchbar. */
import React from 'react';
import { ArrowRight } from 'lucide-react';
import Link from '../Link';
import { FIELDS_PATH, GROWTH_PATH, getField, type GrowthFieldId } from '../../data/growth';

export function FieldContext({ field }: { field?: GrowthFieldId }) {
  const f = field ? getField(field) : undefined;
  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-y border-line py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 lg:items-center">
          <p className="lg:col-span-7 text-body text-slate-700 leading-relaxed">
            <span className="font-semibold text-slate-900">Einzeln buchbar oder als Teil des Ganzen.</span>{' '}
            {f
              ? `Diese Leistung gehört zum Wachstumsfeld «${f.title}». Als externe Wachstumsabteilung verbinden wir sie mit allem, was sonst noch über Ihr Wachstum entscheidet.`
              : 'Als externe Wachstumsabteilung verbinden wir diese Leistungen mit allem, was sonst noch über Ihr Wachstum entscheidet.'}
          </p>
          <div className="lg:col-span-5 flex flex-wrap gap-x-7 gap-y-2 lg:justify-end">
            <Link href={f ? `${FIELDS_PATH}#${f.id}` : FIELDS_PATH} className="inline-flex items-center gap-1.5 min-h-11 text-sm font-bold text-[#686CFA] hover:text-accent-strong">
              {f ? 'Zum Wachstumsfeld' : 'Alle Wachstumsfelder'} <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link href={GROWTH_PATH} className="inline-flex items-center gap-1.5 min-h-11 text-sm font-bold text-[#686CFA] hover:text-accent-strong">
              Externe Wachstumsabteilung <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

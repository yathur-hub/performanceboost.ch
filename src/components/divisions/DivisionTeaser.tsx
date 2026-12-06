/** Karte eines Geschäftsbereichs mit Zeichen, Name, Unterzeile und frei wählbarem Text (Querverweise, Über uns, Referenzen). */
import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Division } from '../../data/divisions';
import { DivisionMark } from './DivisionMark';
import Link from '../Link';

export function DivisionTeaser({ division: o, text }: { division: Division; text: string }) {
  return (
    <Link
      href={o.path}
      className="group flex flex-col h-full bg-surface border border-line/80 rounded-2xl p-6 sm:p-7 transition-colors hover:border-[#686CFA]/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#686CFA]/30"
    >
      <span className="flex items-center gap-3">
        <DivisionMark id={o.id} className="w-9 h-9" />
        <span>
          <span lang="en" className="block font-display font-semibold text-slate-900 group-hover:text-accent-strong transition-colors">{o.label}</span>
          <span className="block text-xs text-slate-500">{o.tagline}</span>
        </span>
      </span>
      <span className="mt-4 text-body-sm text-slate-600 leading-relaxed">{text}</span>
      <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#686CFA]">
        Zu {o.label} <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}

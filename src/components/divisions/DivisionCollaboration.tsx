/** Zusammenspiel der vier Bereiche mit illustrativen Beispielen (bis 12/2026 auf der Startseite, jetzt auf /leistungen). */
import React from 'react';
import { COLLABORATION_EXAMPLES, getDivision } from '../../data/divisions';
import { Container } from '../bp/Blocks';
import { DivisionMap } from './DivisionMap';

export function DivisionCollaboration() {
  return (
    <section className="bg-surface border-y border-line/40 py-20 md:py-28">
      <Container className="space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl sm:text-3.5xl font-display font-semibold text-slate-900 tracking-tight text-balance">
              Wie die Bereiche zusammenarbeiten
            </h2>
            <p className="text-body text-slate-700 leading-relaxed">
              Media recherchiert und vermittelt Themen. Studios produziert Filme und Bilder. Marketing bringt kommerzielle Inhalte zu
              den richtigen Menschen und misst, was sie bewirken. Technology baut die Systeme und Daten, auf denen das läuft.
            </p>
            <p className="text-body-sm text-slate-500 leading-relaxed">
              Das ist keine feste Reihenfolge. Jeder Bereich arbeitet auch allein. Media bleibt dabei redaktionell unabhängig, auch wenn
              es für ein Format die Produktion von Studios nutzt.
            </p>
          </div>
          <div className="pbx lg:col-span-7 flex lg:justify-end" data-rv-skip>
            <DivisionMap />
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-500 mb-4">Beispiele zur Veranschaulichung, keine Kundenprojekte</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COLLABORATION_EXAMPLES.map((ex) => (
              <li key={ex.title} className="rounded-3xl border border-line/80 bg-canvas/60 p-6 flex flex-col">
                <ul className="flex flex-wrap gap-1.5" aria-label="Beteiligte Bereiche">
                  {ex.divisions.map((id) => {
                    const d = getDivision(id);
                    return (
                      <li key={id} className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 border border-line rounded-full pl-1.5 pr-2.5 py-0.5">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: d.accent }} aria-hidden="true" /> {d.label}
                      </li>
                    );
                  })}
                </ul>
                <h3 className="mt-4 font-display font-semibold text-slate-900 leading-snug">{ex.title}</h3>
                <p className="mt-2 text-body-sm text-slate-600 leading-relaxed">{ex.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

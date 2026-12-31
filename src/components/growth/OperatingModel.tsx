/**
 * Growth Operating Model als bedienbarer Kreislauf: Analyse → Priorisierung → Umsetzung → Messung → Bewertung → Optimierung.
 * Tabs nach WAI-ARIA (Pfeiltasten, Pos1/Ende). Alle Inhalte stehen im vorgerenderten HTML, inaktive sind ausgeblendet.
 * `detailed`: zusätzlich Entscheidungsrecht und durchgehendes Beispiel (Seite /wachstumsabteilung).
 */
import React from 'react';
import { OPERATING_MODEL } from '../../data/growth';

const STEPS = OPERATING_MODEL.steps;
const R = 128;
const C = 180;
const angle = (i: number) => (-90 + i * 60) * (Math.PI / 180);
// Gerundet, damit Server und Browser identische Werte schreiben
const round = (n: number) => Math.round(n * 100) / 100;
const pt = (a: number, r = R) => ({ x: round(C + r * Math.cos(a)), y: round(C + r * Math.sin(a)) });
/** Kreisbogen zwischen zwei Schritten, mit Abstand zu den Knoten. */
function arc(i: number) {
  const gap = 0.21;
  const a = pt(angle(i) + gap);
  const b = pt(angle(i + 1) - gap);
  return `M ${a.x} ${a.y} A ${R} ${R} 0 0 1 ${b.x} ${b.y}`;
}

export function OperatingModel({ detailed = false }: { detailed?: boolean }) {
  const [active, setActive] = React.useState(0);
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const uid = React.useId();

  const onKey = (e: React.KeyboardEvent) => {
    const n = STEPS.length;
    const next = { ArrowRight: (active + 1) % n, ArrowDown: (active + 1) % n, ArrowLeft: (active + n - 1) % n, ArrowUp: (active + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="gom" data-rv-skip>
      <div role="tablist" aria-label="Schritte des Growth Operating Model" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-b border-line">
        {STEPS.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`${uid}-tab-${s.id}`}
            aria-selected={i === active}
            aria-controls={`${uid}-panel-${s.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKey}
            className="gom-tab"
          >
            <span className="text-[11px] font-mono font-bold text-accent-strong">{i + 1}</span>
            <span>{s.title}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-9 items-center">
        <div className="hidden lg:block lg:col-span-5" aria-hidden="true">
          <svg viewBox="0 0 360 360" className="w-full max-w-[380px] mx-auto h-auto block">
            {STEPS.map((s, i) => (
              <path key={s.id} d={arc(i)} className={`gom-arc${i < active ? ' done' : ''}`} />
            ))}
            {STEPS.map((s, i) => {
              const p = pt(angle(i));
              return (
                <g key={s.id} className={`gom-node${i === active ? ' on' : ''}${i < active ? ' done' : ''}`} onClick={() => setActive(i)}>
                  <circle cx={p.x} cy={p.y} r="22" />
                  <text x={p.x} y={p.y + 5} textAnchor="middle">{i + 1}</text>
                </g>
              );
            })}
            <text x={C} y={C - 4} textAnchor="middle" className="gom-center">{STEPS[active].title}</text>
            <text x={C} y={C + 20} textAnchor="middle" className="gom-center-sub">Ihr Geschäftsziel</text>
          </svg>
        </div>
        <div className="lg:col-span-7">
          {STEPS.map((s, i) => (
            <div key={s.id} role="tabpanel" id={`${uid}-panel-${s.id}`} aria-labelledby={`${uid}-tab-${s.id}`} hidden={i !== active} tabIndex={0} className="gom-panel">
              <h3 className="text-xl sm:text-2xl font-display font-semibold text-slate-900 tracking-tight text-balance">{s.question}</h3>
              <p className="mt-3 text-body text-slate-700 leading-relaxed">{s.desc}</p>
              <dl className="mt-6 space-y-4">
                <div className="border-t border-line pt-4">
                  <dt className="text-xs font-semibold text-accent-strong">Was danach vorliegt</dt>
                  <dd className="mt-1 text-body-sm text-slate-800 leading-relaxed">{s.result}.</dd>
                </div>
                {detailed && (
                  <>
                    <div className="border-t border-line pt-4">
                      <dt className="text-xs font-semibold text-accent-strong">Wer entscheidet</dt>
                      <dd className="mt-1 text-body-sm text-slate-800 leading-relaxed">{s.decision}</dd>
                    </div>
                    <div className="border-t border-line pt-4">
                      <dt className="text-xs font-semibold text-accent-strong">Im Beispiel</dt>
                      <dd className="mt-1 text-body-sm text-slate-600 leading-relaxed">{s.example}</dd>
                    </div>
                  </>
                )}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

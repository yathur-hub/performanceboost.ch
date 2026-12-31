/**
 * Hero-Grafik /wachstumsfelder: Vom Markt zum Auftrag verliert der Strom in jedem Feld eine Bahn. Danach kommen alle an.
 * Die fünf Zeilen sind zugleich die Navigation zu den Abschnitten. Zeilenhöhe und SVG sind auf dieselben Masse abgestimmt.
 */
import React from 'react';
import { ArrowDown } from 'lucide-react';
import Link from '../Link';
import { FIELDS_PATH, GROWTH_FIELDS } from '../../data/growth';
import { BeforeAfter } from './BeforeAfter';

const HEAD = 44;
const ROW = 66;
const H = HEAD * 2 + ROW * GROWTH_FIELDS.length;
const lanes = Array.from({ length: GROWTH_FIELDS.length + 1 }, (_, i) => 28 + i * 9);

export function FieldsFlow() {
  return (
    <BeforeAfter
      loop
      label="Grafik: Auf dem Weg vom Markt zum Auftrag geht in jedem der fünf Felder etwas verloren. Die Zeilen führen zu den Abschnitten."
      before="In jedem Feld geht etwas verloren, auch wenn die anderen gut laufen."
      after="Greifen die Felder ineinander, kommt mehr von Ihrer Arbeit als Auftrag an."
    >
      {({ on, motion }) => (
        <div className="ff" style={{ height: H }}>
          <svg width="88" height={H} viewBox={`0 0 88 ${H}`} className="ff-svg" aria-hidden="true">
            {lanes.map((x, i) => {
              const y = HEAD + ROW * i + 18;
              const full = `M ${x} 0 V ${H}`;
              const lost = i < GROWTH_FIELDS.length ? `M ${x} 0 V ${y} C ${x} ${y + 22} 8 ${y + 14} 8 ${y + 40}` : full;
              return (
                <g key={x}>
                  <path d={lost} className="ff-lost" />
                  <path d={full} className="ff-full" style={{ transitionDelay: `${i * 90}ms` }} />
                  {motion && (
                    <circle key={String(on)} r="2.6" className={on || i === GROWTH_FIELDS.length ? 'ff-dot' : 'ff-dot ff-dot-lost'}>
                      <animateMotion dur={on || i === GROWTH_FIELDS.length ? '4.2s' : `${1.3 + i * 0.6}s`} begin={`${-i * 0.7}s`} repeatCount="indefinite" path={on ? full : lost} />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>
          <div className="ff-rows">
            <p className="ff-end" style={{ height: HEAD }}>Ihr Markt</p>
            <nav aria-label="Wachstumsfelder auf dieser Seite">
              {GROWTH_FIELDS.map((f) => (
                <Link key={f.id} href={`${FIELDS_PATH}#${f.id}`} className="ff-row" style={{ height: ROW }}>
                  <span className="min-w-0 flex-1">
                    <span className="ff-name">{f.name}</span>
                    <span className="ff-text">
                      <span aria-hidden={on}>{f.loss}</span>
                      <span aria-hidden={!on}>{f.gain}</span>
                    </span>
                  </span>
                  <ArrowDown className="w-4 h-4 shrink-0 text-[#A0A3F9]" aria-hidden="true" />
                </Link>
              ))}
            </nav>
            <p className="ff-end" style={{ height: HEAD }}>Ihre Aufträge</p>
          </div>
        </div>
      )}
    </BeforeAfter>
  );
}

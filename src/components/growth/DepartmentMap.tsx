/**
 * Hero-Grafik /wachstumsabteilung. Heute koordiniert die Geschäftsleitung Team und Partner selbst. Danach übernimmt die
 * Wachstumsabteilung diese Rolle, und die Geschäftsleitung hat eine Ansprechperson. Knoten sind HTML (lesbar auf jeder Breite).
 */
import React from 'react';
import { BeforeAfter } from './BeforeAfter';

const NODES = [
  { x: 13, label: 'Marketing' },
  { x: 37, label: 'Vertrieb' },
  { x: 63, label: 'Agentur' },
  { x: 87, label: 'IT-Partner' },
];

export function DepartmentMap() {
  return (
    <BeforeAfter
      loop
      afterLabel="Mit Wachstumsabteilung"
      label="Grafik: Heute koordiniert die Geschäftsleitung Marketing, Vertrieb, Agentur und IT-Partner selbst. Mit einer externen Wachstumsabteilung laufen sie dort zusammen."
      before="Alle Fäden laufen bei der Geschäftsleitung zusammen. Sie koordiniert Team und Partner neben dem Tagesgeschäft."
      after="Wir planen, koordinieren und setzen um. Ihr Team und Ihre Partner bleiben beteiligt, die Geschäftsleitung entscheidet."
    >
      {({ on, motion }) => (
        <div className="dm" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="dm-lines">
            {NODES.map((n, i) => (
              <React.Fragment key={n.label}>
                <path className="dm-old" d={`M 50 14 C 50 46 ${n.x} 44 ${n.x} 78`} style={{ ['--i' as string]: i }} />
                <path className="dm-new" pathLength={1} d={`M 50 48 C 50 66 ${n.x} 60 ${n.x} 78`} style={{ ['--i' as string]: i + 1 }} />
              </React.Fragment>
            ))}
            <path className="dm-new" pathLength={1} d="M 50 14 V 48" style={{ ['--i' as string]: 0 }} />
          </svg>
          {motion &&
            NODES.map((n, i) => (
              <React.Fragment key={n.label}>
                <span className="dm-dot dm-dot-old" style={{ ['--x' as string]: `${n.x}%`, animationDelay: `${i * 0.45}s` }} />
                <span className="dm-dot dm-dot-new" style={{ ['--x' as string]: `${n.x}%`, animationDelay: `${i * 0.6}s` }} />
              </React.Fragment>
            ))}
          <div className="dm-node dm-lead" style={{ left: '50%', top: '14%' }}>
            Geschäftsleitung
            <small>{on ? 'entscheidet' : 'koordiniert alles selbst'}</small>
          </div>
          <div className="dm-node dm-hub" style={{ left: '50%', top: '48%' }}>
            Wachstumsabteilung
            <small>plant, koordiniert, setzt um</small>
          </div>
          {NODES.map((n) => (
            <div key={n.label} className="dm-node dm-leaf" style={{ left: `${n.x}%`, top: '80%' }}>{n.label}</div>
          ))}
          <span className="dm-group" style={{ left: '25%' }}>Ihr Team</span>
          <span className="dm-group" style={{ left: '75%' }}>Ihre Partner</span>
        </div>
      )}
    </BeforeAfter>
  );
}

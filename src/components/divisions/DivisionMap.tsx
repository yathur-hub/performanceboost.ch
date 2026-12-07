/**
 * Hero-Grafik der Dachmarke: vier Geschäftsbereiche als gleichwertige Knoten um performanceboost.
 * Ersetzt das Agenten-Netzwerk (bis 12/2026). Nutzt die Choreografie und Klassen aus src/styles/system.css (pbx-net-*).
 *
 * Bewusst kein Ablauf: Die Bereiche sind ringsum verbunden, und die Grafik zeigt nacheinander illustrative Projekte
 * (COLLABORATION_EXAMPLES), an denen jeweils nur ein Teil der Bereiche beteiligt ist. Ein Projekt kann auch nur einen
 * Bereich betreffen. Bei «reduzierter Bewegung» bleibt das erste Beispiel stehen.
 */
import React from 'react';
import { COLLABORATION_EXAMPLES, DIVISIONS, getDivision, type DivisionId } from '../../data/divisions';

const POS: Record<DivisionId, { x: number; y: number }> = {
  marketing: { x: 130, y: 110 },
  studios: { x: 506, y: 110 },
  media: { x: 506, y: 340 },
  technology: { x: 130, y: 340 },
};
const CENTER = { x: 320, y: 225 };
const ORDER: DivisionId[] = ['marketing', 'studios', 'media', 'technology'];
const EDGES: [DivisionId, DivisionId][] = [
  ['marketing', 'studios'],
  ['studios', 'media'],
  ['media', 'technology'],
  ['technology', 'marketing'],
  ['marketing', 'media'],
  ['studios', 'technology'],
];
const edgeKey = (a: DivisionId, b: DivisionId) => [a, b].sort().join('-');

const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function DivisionMap() {
  const [step, setStep] = React.useState(0);
  React.useEffect(() => {
    if (prefersReduced()) return;
    let id = 0;
    const start = window.setTimeout(() => {
      id = window.setInterval(() => setStep((s) => (s + 1) % COLLABORATION_EXAMPLES.length), 3600);
    }, 2400);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, []);

  const example = COLLABORATION_EXAMPLES[step];
  const active = new Set(example.divisions);
  const activeEdges = new Set(
    EDGES.filter(([a, b]) => active.has(a) && active.has(b)).map(([a, b]) => edgeKey(a, b)),
  );

  return (
    <div
      className="pbx-net w-full max-w-[680px]"
      role="img"
      aria-label="Die vier Geschäftsbereiche von performanceboost: Marketing, Studios, Media und Technology. Sie arbeiten eigenständig und je nach Projekt zusammen."
    >
      <div className="pbx-console-bar">
        <span className="pbx-live" aria-hidden="true" />
        <span>Vier Geschäftsbereiche</span>
        <span className="ml-auto">Beispielprojekte</span>
      </div>
      <svg viewBox="0 0 640 450" className="w-full h-auto block" aria-hidden="true">
        <defs>
          <radialGradient id="dm-core" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#2a2c5c" />
            <stop offset="100%" stopColor="#181923" />
          </radialGradient>
        </defs>

        {/* Verbindungen zwischen den Bereichen */}
        {EDGES.map(([a, b], i) => {
          const pa = POS[a], pb = POS[b];
          const on = activeEdges.has(edgeKey(a, b));
          return (
            <path
              key={edgeKey(a, b)}
              d={`M ${pa.x} ${pa.y} L ${pb.x} ${pb.y}`}
              className={`pbx-net-edge${on ? ' on' : ''}`}
              style={{ ['--d' as string]: `${600 + i * 90}ms` }}
            />
          );
        })}
        {/* Speichen zur Dachmarke */}
        {ORDER.map((id, i) => (
          <path
            key={`sp-${id}`}
            d={`M ${POS[id].x} ${POS[id].y} L ${CENTER.x} ${CENTER.y}`}
            className="pbx-net-spoke"
            style={{ ['--d' as string]: `${450 + i * 70}ms` }}
          />
        ))}

        {/* Dachmarke in der Mitte */}
        <g className="pbx-net-core" style={{ ['--d' as string]: '300ms' }}>
          <circle cx={CENTER.x} cy={CENTER.y} r="64" className="pbx-net-ring" />
          <circle cx={CENTER.x} cy={CENTER.y} r="54" fill="url(#dm-core)" stroke="#686CFA" strokeWidth="1.25" />
          {/* Bildmarke aus dem Favicon (150er-Raster), erster Balken hell für dunkle Fläche, dritter wie im Favicon auf Weiss */}
          <g transform={`translate(${CENTER.x - 75 * 0.44} ${CENTER.y - 75 * 0.44}) scale(0.44)`}>
            <path d="M17 33 H51 L41 117 H7 Z" fill="#EEEEF4" />
            <path d="M63 33 H97 L87 117 H53 Z" fill="#686CFA" />
            <path d="M109 33 H143 L133 117 H99 Z" fill="#CBCBFC" />
          </g>
        </g>

        {/* Bereiche */}
        {ORDER.map((id, i) => {
          const d = getDivision(id);
          const p = POS[id];
          const on = active.has(id);
          return (
            <g key={id} className={`pbx-net-node${on ? ' on' : ''}`} style={{ ['--d' as string]: `${150 + i * 90}ms` }}>
              <rect x={p.x - 124} y={p.y - 30} width="252" height="60" rx="14" style={on ? { stroke: d.accent } : undefined} />
              <circle cx={p.x - 100} cy={p.y} r="5" fill={on ? d.accent : '#34354A'} style={{ transition: 'fill 300ms' }} />
              <text x={p.x - 86} y={p.y - 3} className="pbx-net-name" style={{ fontSize: 15 }}>{d.label}</text>
              <text x={p.x - 86} y={p.y + 15} className="pbx-net-role" style={{ fontSize: 10.5 }}>{d.tagline}</text>
              <text x={p.x - 84} y={p.y + 8} className="pbx-net-short" style={{ fontSize: 24 }}>{d.label}</text>
            </g>
          );
        })}
      </svg>
      <div className="pbx-net-log flex-wrap gap-y-2" aria-hidden="true">
        <span className="pbx-kind" data-k="agent">
          {example.divisions.map((id) => DIVISIONS.find((d) => d.id === id)!.label).join(' · ')}
        </span>
        <span key={step} className="pbx-net-msg min-w-0">Beispiel: {example.title}</span>
      </div>
    </div>
  );
}

/**
 * Eine kleine Grafik pro Wachstumsfeld, je mit den Zuständen «Heute» und «Danach». Schematisch, ohne Kennzahlen.
 * Übergänge laufen über CSS (.fv-* in system.css), Punkte nur bei erlaubter Bewegung.
 */
import React from 'react';
import type { GrowthField, GrowthFieldId } from '../../data/growth';
import { BeforeAfter } from './BeforeAfter';

type Draw = (s: { on: boolean; motion: boolean }) => React.ReactNode;

const Dot: React.FC<{ path: string; dur?: number; delay?: number }> = ({ path, dur = 3, delay = 0 }) => (
  <circle r="3.2" className="fv-dot">
    <animateMotion dur={`${dur}s`} begin={`${-delay}s`} repeatCount="indefinite" path={path} />
  </circle>
);

const Box = ({ x, y, w, text, className = '' }: { x: number; y: number; w: number; text: string; className?: string }) => (
  <g className={`fv-box ${className}`}>
    <rect x={x - w / 2} y={y - 19} width={w} height="38" rx="11" />
    <text x={x} y={y + 5} textAnchor="middle">{text}</text>
  </g>
);

/* Pfeile in alle Richtungen, danach auf den Zielkunden ausgerichtet */
const ANGLES = [-120, 40, 165, -60, 95, -150, 70, -35, 130, -95, 20, -170];
const strategie: Draw = ({ on }) => (
  <>
    <circle cx="336" cy="130" r="34" className="fv-target" />
    <circle cx="336" cy="130" r="20" className="fv-target" />
    <circle cx="336" cy="130" r="6" className="fv-core" />
    <text x="336" y="190" textAnchor="middle" className="fv-text">Zielkunde</text>
    {ANGLES.map((a, i) => {
      const x = 52 + (i % 4) * 62;
      const y = 62 + Math.floor(i / 4) * 68;
      const aim = (Math.atan2(130 - y, 336 - x) * 180) / Math.PI;
      return (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M -15 0 H 14 M 7 -6 L 14 0 L 7 6" className="fv-arrow" style={{ transform: `rotate(${on ? aim : a}deg)`, transitionDelay: `${i * 45}ms` }} />
        </g>
      );
    })}
  </>
);

/* Ein Weg zu neuen Kunden, danach mehrere */
const SOURCES = ['Empfehlungen', 'Google-Suche', 'Anzeigen', 'KI-Antworten'];
const nachfrage: Draw = ({ on, motion }) => (
  <>
    {SOURCES.map((s, i) => {
      const y = 41 + i * 59;
      const d = `M 138 ${y} C 215 ${y} 215 130 284 130`;
      const live = on || i === 0;
      return (
        <g key={s}>
          <path d={d} className={`fv-line ${live ? 'on' : ''}`} style={{ transitionDelay: `${i * 140}ms` }} />
          {motion && live && <Dot path={d} dur={on ? 2.6 : 5} delay={i * 0.7} />}
          <Box x={78} y={y} w={120} text={s} className={live ? 'on' : ''} />
        </g>
      );
    })}
    <Box x={334} y={130} w={100} text="Anfragen" className={on ? 'on' : ''} />
  </>
);

/* Unterbrochener Ablauf mit getrennten Daten, danach ein durchgehender auf gemeinsamer Grundlage */
const STAGES = ['Anfrage', 'Gespräch', 'Offerte', 'Auftrag'];
const TEAMS = ['Marketing', 'Vertrieb', 'Betreuung'];
const vertrieb: Draw = ({ on, motion }) => (
  <>
    <path d="M 50 84 H 350" className={`fv-line ${on ? 'on' : ''}`} />
    {motion && (on ? [0, 1.4, 2.8].map((t) => <Dot key={t} path="M 50 84 H 350" dur={4.2} delay={t} />) : <Dot path="M 50 84 H 118" dur={3.4} />)}
    {STAGES.map((s, i) => (
      <g key={s} className={`fv-stage ${on || i === 0 ? 'on' : ''}`} style={{ transitionDelay: `${i * 180}ms` }}>
        <circle cx={50 + i * 100} cy="84" r="13" />
        <text x={50 + i * 100} y="52" textAnchor="middle">{s}</text>
      </g>
    ))}
    {TEAMS.map((t, i) => (
      <g key={t} className="fv-team" style={{ transform: `translateX(${on ? (1 - i) * 13 : 0}px)` }}>
        <rect x={26 + i * 120} y="150" width="108" height="42" rx={on ? 4 : 12} />
        <text x={80 + i * 120} y="176" textAnchor="middle">{t}</text>
      </g>
    ))}
    <text x="200" y="222" textAnchor="middle" className="fv-text">{on ? 'arbeiten mit denselben Daten' : 'arbeiten mit eigenen Listen'}</text>
  </>
);

/* Austauschbar und unscharf, danach im Fokus */
const bars = 'M -13 34 L -1 -34 H 17 L 5 34 Z';
const marke: Draw = () => (
  <>
    {[60, 130, 270, 340].map((x) => (
      <path key={x} d={bars} transform={`translate(${x} 122)`} className="fv-other" />
    ))}
    <g transform="translate(200 122)">
      <path d={bars} className="fv-brand" />
      <path d="M -40 -34 V -52 H -22 M 22 -52 H 40 V -34 M 40 34 V 52 H 22 M -22 52 H -40 V 34" className="fv-finder" />
    </g>
    <text x="200" y="222" textAnchor="middle" className="fv-text fv-brand-t">Ihr Unternehmen</text>
  </>
);

/* Einzelne Programme, danach an einer gemeinsamen Datenbasis */
const SYSTEMS = [
  { x: 74, y: 46, t: 'Website' },
  { x: 326, y: 46, t: 'CRM' },
  { x: 74, y: 214, t: 'Buchhaltung' },
  { x: 326, y: 214, t: 'Auswertung' },
];
const infrastruktur: Draw = ({ on, motion }) => (
  <>
    {SYSTEMS.map((s, i) => {
      const d = `M ${s.x} ${s.y} V 130 H 200`;
      return (
        <g key={s.t}>
          <path d={d} pathLength={1} className="fv-draw" style={{ transitionDelay: `${i * 130}ms` }} />
          {motion && on && <Dot path={i % 3 ? `M 200 130 H ${s.x} V ${s.y}` : d} dur={3} delay={i * 0.75} />}
          <Box x={s.x} y={s.y} w={112} text={s.t} className={on ? 'on' : ''} />
        </g>
      );
    })}
    <g className="fv-db">
      <rect x="138" y="106" width="124" height="48" rx="14" />
      <text x="200" y="135" textAnchor="middle">Datenbasis</text>
    </g>
  </>
);

const DRAW: Record<GrowthFieldId, Draw> = { strategie, nachfrage, vertrieb, marke, infrastruktur };

export function FieldVisual({ field }: { field: GrowthField }) {
  return (
    <BeforeAfter label={`Grafik zum Feld ${field.short}`} before={field.visual.before} after={field.visual.after}>
      {(s) => (
        <svg viewBox="0 0 400 260" className="fv" aria-hidden="true">{DRAW[field.id](s)}</svg>
      )}
    </BeforeAfter>
  );
}

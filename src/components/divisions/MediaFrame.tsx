/**
 * Bild im Hero der Media-Leistungsseiten. Zeigt redaktionelle Arbeitsformen als typografische Skizze: Spaltensatz mit
 * Quellenangaben, Interviewtranskript, Drehprotokoll, Seitenkopf einer Publikation. Bewusst ohne Fotos, Schlagzeilen oder
 * Artikeltitel, damit nichts wie eine erfundene Veröffentlichung wirkt. Rein dekorativ (aria-hidden).
 */
import React from 'react';

const PAPER = '#E4DED2';
const LINE = '#34354A';
const MUTED = '#6E7088';

const Mono: React.FC<{ x: number; y: number; children: React.ReactNode; anchor?: 'start' | 'end' }> = ({ x, y, children, anchor = 'start' }) => {
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1.2" fill={MUTED}>
      {children}
    </text>
  );
};

const Bar: React.FC<{ x: number; y: number; w: number; o?: number; h?: number }> = ({ x, y, w, o = 0.5, h = 5 }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={PAPER} opacity={o} />
);

export function MediaFrame({ variant, className = '' }: { variant: 'column' | 'transcript' | 'logbook' | 'masthead'; className?: string }) {
  return (
    <svg viewBox="0 0 520 380" className={`w-full h-auto ${className}`} aria-hidden="true" focusable="false">
      <rect x="0.5" y="0.5" width="519" height="379" rx="22" fill="#14151C" stroke="#262733" />

      {variant === 'column' && (
        <g>
          {/* Zwei Textspalten mit Fussnoten-Markern und Quellenliste */}
          <Mono x={40} y={44}>RECHERCHE · QUELLEN</Mono>
          {Array.from({ length: 11 }).map((_, i) => (
            <Bar key={`a${i}`} x={40} y={66 + i * 18} w={i === 10 ? 120 : 196 - (i % 3) * 14} o={0.45} />
          ))}
          {Array.from({ length: 11 }).map((_, i) => (
            <Bar key={`b${i}`} x={268} y={66 + i * 18} w={i === 10 ? 90 : 210 - (i % 4) * 12} o={0.45} />
          ))}
          {[[150, 102], [215, 174], [380, 120], [330, 228]].map(([x, y], i) => (
            <text key={i} x={x} y={y - 2} fontFamily="Georgia, serif" fontSize="11" fill={PAPER}>{i + 1}</text>
          ))}
          <line x1="40" y1="290" x2="480" y2="290" stroke={LINE} />
          {['1  PRIMÄRQUELLE · DOKUMENT', '2  GESPRÄCH · AUTORISIERT', '3  STATISTIK · METHODE GEPRÜFT', '4  STELLUNGNAHME EINGEHOLT'].map((t, i) => (
            <Mono key={t} x={i % 2 ? 268 : 40} y={314 + Math.floor(i / 2) * 22}>{t}</Mono>
          ))}
        </g>
      )}

      {variant === 'transcript' && (
        <g>
          {/* Interviewtranskript: Frage, Antwort, Nachfrage */}
          <Mono x={40} y={44}>INTERVIEW · TRANSKRIPT</Mono>
          <Mono x={480} y={44} anchor="end">00:12:37</Mono>
          {[
            { who: 'F', y: 76, lines: [300] },
            { who: 'A', y: 112, lines: [380, 360, 220] },
            { who: 'F', y: 192, lines: [260] },
            { who: 'A', y: 228, lines: [390, 300] },
            { who: 'F', y: 290, lines: [180] },
          ].map((b, i) => (
            <g key={i}>
              <text x="40" y={b.y + 6} fontFamily="Georgia, serif" fontSize="14" fontWeight="600" fill={b.who === 'F' ? PAPER : MUTED}>{b.who}</text>
              {b.lines.map((w, j) => (
                <Bar key={j} x={70} y={b.y + j * 18} w={w} o={b.who === 'F' ? 0.75 : 0.4} />
              ))}
            </g>
          ))}
          <rect x="66" y="222" width="250" height="16" rx="3" fill="none" stroke={PAPER} strokeOpacity="0.7" strokeDasharray="3 3" />
          <Mono x={326} y={234}>ZITAT · AUTORISIEREN</Mono>
          <Mono x={70} y={344}>NACHFRAGE</Mono>
        </g>
      )}

      {variant === 'logbook' && (
        <g>
          {/* Drehprotokoll einer Reportage: Zeit, Ort, Beobachtung */}
          <Mono x={40} y={44}>DREHPROTOKOLL</Mono>
          <Mono x={480} y={44} anchor="end">TAG 3</Mono>
          <line x1="110" y1="62" x2="110" y2="350" stroke={LINE} />
          {['06:40', '08:15', '10:30', '13:05', '15:50', '18:20'].map((t, i) => (
            <g key={t}>
              <Mono x={40} y={84 + i * 48}>{t}</Mono>
              <circle cx="110" cy={80 + i * 48} r="4" fill={i === 2 ? PAPER : '#14151C'} stroke={PAPER} strokeOpacity="0.8" />
              <Bar x={130} y={74 + i * 48} w={[260, 320, 210, 300, 240, 280][i]} o={i === 2 ? 0.8 : 0.45} />
              <Bar x={130} y={90 + i * 48} w={[160, 120, 190, 100, 170, 140][i]} o={0.25} h={4} />
            </g>
          ))}
          <Mono x={400} y={180}>O-TON</Mono>
        </g>
      )}

      {variant === 'masthead' && (
        <g>
          {/* Seitenkopf und Raster einer redaktionellen Publikation, ohne Titel */}
          <line x1="40" y1="56" x2="480" y2="56" stroke={PAPER} strokeOpacity="0.8" strokeWidth="2" />
          <Mono x={40} y={44}>DOSSIER · INTERVIEW · HINTERGRUND</Mono>
          <Bar x={40} y={80} w={330} h={14} o={0.85} />
          <Bar x={40} y={102} w={250} h={14} o={0.85} />
          <Bar x={40} y={130} w={400} o={0.35} />
          <rect x="40" y="152" width="270" height="150" rx="4" fill="#181923" stroke={LINE} />
          <Mono x={40} y={322}>BILDLEGENDE</Mono>
          {Array.from({ length: 9 }).map((_, i) => (
            <Bar key={i} x={330} y={156 + i * 16} w={150 - (i % 3) * 18} o={0.45} />
          ))}
          <line x1="330" y1="310" x2="480" y2="310" stroke={LINE} />
          <Mono x={330} y={332}>AUTOR · DATUM</Mono>
          <Mono x={330} y={352}>QUELLEN</Mono>
        </g>
      )}
    </svg>
  );
}

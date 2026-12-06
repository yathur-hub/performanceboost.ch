/**
 * Formatbild für die Leistungsseiten von performanceboost Studios. Zeigt die Bildformate und Gestaltungshilfen,
 * mit denen auf der jeweiligen Seite gearbeitet wird (Kinoformat, Plattformformate, Hochformat mit Interviewaufbau,
 * Kontaktbogen). Bewusst keine Fotos: Solange kein freigegebenes eigenes Material vorliegt, zeigen wir Formate statt
 * Bilder, die als eigene Arbeiten missverstanden werden könnten. Rein dekorativ (aria-hidden), Text steht daneben.
 */
import React from 'react';

const ACCENT = '#E9B27A';
const LINE = '#34354A';
const MUTED = '#6E7088';

function Label({ x, y, children, anchor = 'start' }: { x: number; y: number; children: React.ReactNode; anchor?: 'start' | 'end' | 'middle' }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1.2" fill={MUTED}>
      {children}
    </text>
  );
}

function Corners({ x, y, w, h, l = 14, color = ACCENT }: { x: number; y: number; w: number; h: number; l?: number; color?: string }) {
  const d = `M${x} ${y + l}V${y}H${x + l} M${x + w - l} ${y}H${x + w}V${y + l} M${x + w} ${y + h - l}V${y + h}H${x + w - l} M${x + l} ${y + h}H${x}V${y + h - l}`;
  return <path d={d} fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" />;
}

export function StudioFrame({ variant, className = '' }: { variant: 'cinema' | 'formats' | 'portrait' | 'contact'; className?: string }) {
  return (
    <svg viewBox="0 0 520 380" className={`w-full h-auto ${className}`} aria-hidden="true" focusable="false">
      <rect x="0.5" y="0.5" width="519" height="379" rx="22" fill="#14151C" stroke="#262733" />

      {variant === 'cinema' && (
        <g>
          {/* 16:9 Arbeitsbild mit 2.39:1-Kasch, Drittellinien und Timecode */}
          <rect x="40" y="62" width="440" height="248" rx="4" fill="#101116" stroke={LINE} />
          <rect x="40" y="94" width="440" height="184" fill="#181923" stroke={ACCENT} strokeOpacity="0.55" />
          {[1, 2].map((i) => (
            <React.Fragment key={i}>
              <line x1={40 + (440 / 3) * i} y1="94" x2={40 + (440 / 3) * i} y2="278" stroke={LINE} strokeDasharray="3 5" />
              <line x1="40" y1={94 + (184 / 3) * i} x2="480" y2={94 + (184 / 3) * i} stroke={LINE} strokeDasharray="3 5" />
            </React.Fragment>
          ))}
          <Corners x={52} y={104} w={416} h={164} />
          <circle cx="333" cy="155" r="5" fill={ACCENT} />
          <Label x={40} y={44}>2.39:1 · KINOFORMAT</Label>
          <Label x={480} y={44} anchor="end">16:9 MASTER</Label>
          <Label x={40} y={338}>INTERVIEW · B-ROLL · ATMO</Label>
          <Label x={480} y={338} anchor="end">00:01:42:08</Label>
        </g>
      )}

      {variant === 'formats' && (
        <g>
          {/* Ein Motiv, mehrere Plattformformate */}
          <rect x="34" y="70" width="270" height="152" rx="4" fill="#181923" stroke={LINE} />
          <Label x={34} y={56}>16:9</Label>
          <rect x="324" y="70" width="152" height="152" rx="4" fill="#181923" stroke={LINE} />
          <Label x={324} y={56}>1:1</Label>
          <rect x="34" y="246" width="96" height="120" rx="4" fill="#181923" stroke={LINE} transform="translate(0,-8)" />
          <Label x={140} y={268}>4:5</Label>
          <rect x="190" y="238" width="64" height="114" rx="4" fill="#181923" stroke={ACCENT} />
          <Label x={264} y={268}>9:16</Label>
          {/* Produkt als einfache Form, in jedem Format an anderer Stelle */}
          <rect x="150" y="116" width="38" height="60" rx="8" fill="none" stroke={ACCENT} strokeWidth="1.6" />
          <rect x="381" y="116" width="38" height="60" rx="8" fill="none" stroke={ACCENT} strokeWidth="1.6" />
          <rect x="63" y="270" width="38" height="60" rx="8" fill="none" stroke={ACCENT} strokeWidth="1.6" transform="translate(0,-8)" />
          <rect x="207" y="268" width="30" height="48" rx="7" fill="none" stroke={ACCENT} strokeWidth="1.6" />
          <line x1="198" y1="330" x2="246" y2="330" stroke={MUTED} strokeWidth="3" strokeLinecap="round" />
          <Label x={340} y={300}>SPOT · CUTDOWN</Label>
          <Label x={340} y={320}>VARIANTE A · B · C</Label>
          <Label x={34} y={30}>EIN DREH, ALLE FORMATE</Label>
        </g>
      )}

      {variant === 'portrait' && (
        <g>
          {/* Hochformat mit Interviewaufbau: Blickrichtung, Kopfraum, Untertitel */}
          <rect x="70" y="40" width="168" height="300" rx="14" fill="#181923" stroke={ACCENT} strokeOpacity="0.7" />
          {[1, 2].map((i) => (
            <React.Fragment key={i}>
              <line x1={70 + (168 / 3) * i} y1="40" x2={70 + (168 / 3) * i} y2="340" stroke={LINE} strokeDasharray="3 5" />
              <line x1="70" y1={40 + 100 * i} x2="238" y2={40 + 100 * i} stroke={LINE} strokeDasharray="3 5" />
            </React.Fragment>
          ))}
          <circle cx="154" cy="138" r="30" fill="none" stroke={ACCENT} strokeWidth="1.6" />
          <path d="M104 250 Q154 190 204 250" fill="none" stroke={ACCENT} strokeWidth="1.6" />
          <rect x="94" y="290" width="120" height="10" rx="3" fill={MUTED} opacity="0.6" />
          <rect x="112" y="306" width="84" height="10" rx="3" fill={MUTED} opacity="0.4" />
          <Label x={70} y={30}>9:16 · MITARBEITENDENPORTRÄT</Label>
          {/* Seitenspalte: Interview-Notizen */}
          <Label x={276} y={92}>KOPFRAUM</Label>
          <line x1="276" y1="100" x2="460" y2="100" stroke={LINE} />
          <Label x={276} y={140}>BLICK ZUR INTERVIEWERIN</Label>
          <line x1="276" y1="148" x2="460" y2="148" stroke={LINE} />
          <Label x={276} y={188}>ARBEITSPLATZ IM HINTERGRUND</Label>
          <line x1="276" y1="196" x2="460" y2="196" stroke={LINE} />
          <Label x={276} y={236}>EIGENE WORTE, KEIN SKRIPT</Label>
          <line x1="276" y1="244" x2="460" y2="244" stroke={LINE} />
          <Label x={276} y={300}>UNTERTITEL FÜR FEEDS OHNE TON</Label>
        </g>
      )}

      {variant === 'contact' && (
        <g>
          {/* Kontaktbogen: Auswahl aus einem Shooting, markierte Bilder */}
          {Array.from({ length: 12 }).map((_, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const x = 34 + col * 116;
            const y = 52 + row * 100;
            const chosen = [1, 4, 6, 11].includes(i);
            const tall = i % 3 === 0;
            return (
              <g key={i}>
                <rect x={x} y={y} width="104" height="76" rx="3" fill="#181923" stroke={chosen ? ACCENT : LINE} strokeWidth={chosen ? 1.6 : 1} />
                {tall ? (
                  <rect x={x + 37} y={y + 8} width="30" height="60" rx="2" fill="none" stroke={MUTED} opacity="0.7" />
                ) : (
                  <circle cx={x + 52} cy={y + 34} r="14" fill="none" stroke={MUTED} opacity="0.7" />
                )}
                <Label x={x} y={y + 90}>{String(i + 1).padStart(3, '0')}</Label>
                {chosen && <circle cx={x + 94} cy={y + 10} r="4" fill={ACCENT} />}
              </g>
            );
          })}
          <Label x={34} y={36}>KONTAKTBOGEN · AUSWAHL</Label>
          <Label x={486} y={36} anchor="end">3:2 · 4:5 · 9:16</Label>
        </g>
      )}
    </svg>
  );
}

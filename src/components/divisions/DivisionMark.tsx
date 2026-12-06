/**
 * Zeichen der vier Geschäftsbereiche (Dachmarke, 12/2026). Eine gemeinsame Bildsprache aus Linien im Raster 48×48,
 * je Bereich ein eigenes Motiv in der Bereichsfarbe (src/data/divisions.ts `accent`). Keine eigenen Logos:
 * die Marke bleibt performanceboost, die Zeichen unterscheiden nur die Bereiche.
 *
 * Marketing: Zielkreise mit Pfeil (Ziel, Reichweite) · Studios: Bildausschnitt mit Rahmenmarken (Kamera, Kader)
 * Media: Spalten mit Zeilen (Satz, Publikation) · Technology: verbundene Knoten im Raster (Systeme, Daten)
 * Rein dekorativ (aria-hidden), Name des Bereichs steht immer als Text daneben.
 */
import React from 'react';
import { getDivision, type DivisionId } from '../../data/divisions';

export function DivisionMark({ id, className = 'w-10 h-10', framed = true }: { id: DivisionId; className?: string; framed?: boolean }) {
  const { accent } = getDivision(id);
  const stroke = { stroke: accent, strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      {framed && <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="12" fill="#14151C" stroke="#2C2D3A" strokeWidth="1" />}
      {id === 'marketing' && (
        <g {...stroke}>
          <circle cx="22" cy="26" r="11" opacity="0.45" />
          <circle cx="22" cy="26" r="6" opacity="0.75" />
          <circle cx="22" cy="26" r="1.6" fill={accent} />
          <path d="M22 26 L35 13" />
          <path d="M30 13 H35 V18" />
        </g>
      )}
      {id === 'studios' && (
        <g {...stroke}>
          <path d="M12 17 V13 H16" />
          <path d="M32 13 H36 V17" />
          <path d="M36 31 V35 H32" />
          <path d="M16 35 H12 V31" />
          <circle cx="24" cy="24" r="6" opacity="0.8" />
          <circle cx="24" cy="24" r="2" fill={accent} stroke="none" />
          <path d="M20 9 H28" opacity="0.4" />
          <path d="M20 39 H28" opacity="0.4" />
        </g>
      )}
      {id === 'media' && (
        <g {...stroke}>
          <path d="M12 13 H36" strokeWidth="2.2" />
          <path d="M12 19 H22" opacity="0.8" />
          <path d="M12 23 H22" opacity="0.6" />
          <path d="M12 27 H22" opacity="0.6" />
          <path d="M12 31 H20" opacity="0.6" />
          <path d="M26 19 H36" opacity="0.8" />
          <path d="M26 23 H36" opacity="0.6" />
          <path d="M26 27 H36" opacity="0.6" />
          <path d="M26 31 H33" opacity="0.6" />
          <path d="M12 36 H36" opacity="0.35" />
        </g>
      )}
      {id === 'technology' && (
        <g {...stroke}>
          <path d="M14 14 L24 24 L34 14 M24 24 V35 M14 35 H34" opacity="0.55" />
          <circle cx="14" cy="14" r="2.6" />
          <circle cx="34" cy="14" r="2.6" />
          <circle cx="24" cy="24" r="3.2" fill={accent} />
          <circle cx="14" cy="35" r="2.6" />
          <circle cx="24" cy="35" r="2.6" />
          <circle cx="34" cy="35" r="2.6" />
        </g>
      )}
    </svg>
  );
}

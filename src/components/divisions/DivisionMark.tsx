/**
 * Zeichen der vier Geschäftsbereiche (Dachmarke, seit 07.12.2026): 3D-Visuals aus der performanceboost-Bibliothek
 * (Brand Assets/3D Visuals), freigestellt als WebP in public/images/3d/divisions/<id>-{160,480,960}.webp.
 *
 * Marketing: Growth Arrow (Vol. 1) · Studios: Filmkamera (Vol. 4) · Media: Füllfeder (Vol. 4)
 * Technology: Connected Technology Core (Vol. 1). Keine eigenen Logos: die Marke bleibt performanceboost,
 * die Zeichen unterscheiden nur die Bereiche. Rein dekorativ (alt=""), der Name des Bereichs steht immer als Text daneben.
 */
import React from 'react';
import type { DivisionId } from '../../data/divisions';

const SIZES = [160, 480, 960] as const;

export function DivisionMark({ id, className = 'w-10 h-10', framed = true }: { id: DivisionId; className?: string; framed?: boolean }) {
  const base = `/images/3d/divisions/${id}`;
  return (
    <span
      className={`relative inline-flex items-center justify-center align-middle ${framed ? 'rounded-[25%] border border-[#2C2D3A] bg-[#14151C]' : ''} ${className}`}
      aria-hidden="true"
    >
      <img
        src={`${base}-160.webp`}
        srcSet={SIZES.map((s) => `${base}-${s}.webp ${s}w`).join(', ')}
        sizes={framed ? '64px' : '(max-width: 767px) 192px, 256px'}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`block w-full h-full object-contain select-none ${framed ? 'p-[8%]' : ''}`}
      />
    </span>
  );
}

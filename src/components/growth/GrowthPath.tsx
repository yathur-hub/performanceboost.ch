/**
 * Hero-Grafik der Startseite: der Weg zum Wachstum als Bild, ohne Legende und Bedienelemente.
 * Ein Lichtpunkt läuft von der Strategie über Nachfrage und Vertrieb zum Wachstum und über «Messen und verbessern» zurück
 * an den Anfang. Nach jeder Runde kommt ein höherer Balken dazu. Technologie und Daten liegen als Fundament darunter.
 * Die Stationen verlinken auf die Wachstumsfelder. Koordinaten in Prozent der Fläche, Stile: system.css (.gp-*).
 */
import React from 'react';
import Link from '../Link';
import { FIELDS_PATH, GROWTH_PATH_STATIONS } from '../../data/growth';

/** Lage der Stationen und Breite ihrer Texte (reicht höchstens bis zu den Balken). */
const POINTS = [
  { x: 8, y: 58.5, w: 62 },
  { x: 24, y: 47, w: 46 },
  { x: 42, y: 33, w: 36 },
];
const END = { x: 88, y: 9 };
const BARS = [
  { x: 74, top: 54 },
  { x: 81, top: 37 },
  { x: 88, top: 15 },
];
const ROUND_MS = 7500;

/** Prozentwerte in Pixel umrechnen, damit Punkt und Rundungen nicht verzerren. */
function paths(w: number, h: number) {
  const f = (d: string) => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => `${((+x * w) / 100).toFixed(1)},${((+y * h) / 100).toFixed(1)}`);
  const r = 14;
  const X = (v: number) => (v * w) / 100;
  const Y = (v: number) => (v * h) / 100;
  const [s] = POINTS;
  const main = f(`M ${s.x},${s.y} C 14,56 18,51 24,47 C 30,43 36,38 42,33 C 56,22 76,20 ${END.x},${END.y}`);
  const right = X(98);
  const left = X(2);
  const back =
    `H ${right - r} Q ${right} ${Y(END.y)} ${right} ${Y(END.y) + r} V ${Y(94) - r} Q ${right} ${Y(94)} ${right - r} ${Y(94)} ` +
    `H ${left + r} Q ${left} ${Y(94)} ${left} ${Y(94) - r} V ${Y(s.y) + r} Q ${left} ${Y(s.y)} ${left + r} ${Y(s.y)} H ${X(s.x)}`;
  const chevron = (x: number, y: number, up: boolean) => `M ${x - 5} ${y + (up ? 3 : -3)} L ${x} ${y + (up ? -3 : 3)} L ${x + 5} ${y + (up ? 3 : -3)}`;
  return {
    main,
    back: `M ${X(END.x)} ${Y(END.y)} ${back}`,
    loop: `${main} ${back}`,
    arrows: [chevron(right, Y(50), false), chevron(left, Y(78), true)],
  };
}

export function GrowthPath() {
  const box = React.useRef<HTMLDivElement>(null);
  const loop = React.useRef<SVGPathElement>(null);
  const trail = React.useRef<SVGPathElement>(null);
  const dot = React.useRef<SVGCircleElement>(null);
  const [size, setSize] = React.useState({ w: 620, h: 530 });
  /** 0 bis 2: Station, 3: Wachstum, 4: Rückweg. -1 vor dem Start. */
  const [at, setAt] = React.useState(-1);
  const [bars, setBars] = React.useState(1);
  const clock = React.useRef(0);

  React.useEffect(() => {
    if (!box.current) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: Math.round(e.contentRect.width), h: Math.round(e.contentRect.height) }));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    const path = loop.current;
    if (!path || !box.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setBars(BARS.length);
      return;
    }
    // Wegstrecke jeder Station bestimmen
    const total = path.getTotalLength();
    const stops = [...POINTS, END].map((p) => {
      let best = 0;
      let min = Infinity;
      for (let i = 0; i < 300; i++) {
        const q = path.getPointAtLength((total * i) / 300);
        const d = Math.hypot(q.x - (p.x * size.w) / 100, q.y - (p.y * size.h) / 100);
        if (d < min) [min, best] = [d, (total * i) / 300];
      }
      return best;
    });
    const rise = stops[3];
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      // Pausen (Tab im Hintergrund, ausserhalb des Bildschirms) nicht aufholen
      if (last) clock.current += Math.min(now - last, 50);
      last = now;
      const t = clock.current - 900;
      if (t >= 0) {
        const p = (t % ROUND_MS) / ROUND_MS;
        // Aufstieg gemächlich, Rückweg zügiger
        const len = p < 0.52 ? (p / 0.52) * rise : p < 0.6 ? rise : rise + ((p - 0.6) / 0.4) * (total - rise);
        const q = path.getPointAtLength(len);
        dot.current?.setAttribute('cx', String(q.x));
        dot.current?.setAttribute('cy', String(q.y));
        dot.current?.setAttribute('opacity', '1');
        if (trail.current) {
          const tail = Math.min(len, 90);
          trail.current.style.strokeDasharray = `${tail} ${total}`;
          trail.current.style.strokeDashoffset = String(-(len - tail));
          trail.current.style.opacity = '1';
        }
        setAt(p >= 0.6 ? 4 : stops.filter((s) => len >= s - 1).length - 1);
        if (p >= 0.52) setBars(Math.min(Math.floor(t / ROUND_MS) + 1, BARS.length));
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(box.current);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [size]);

  const d = paths(size.w, size.h);
  const pos = (x: number, y: number) => ({ left: `${x}%`, top: `${y}%` });

  return (
    <div
      ref={box}
      className="gp"
      role="group"
      aria-label="Grafik: Strategie, Nachfrage und Vertrieb führen Schritt für Schritt zu Wachstum. Technologie und Daten sind das Fundament. Nach jeder Runde wird gemessen und verbessert."
    >
      <svg viewBox={`0 0 ${size.w} ${size.h}`} preserveAspectRatio="none" className="gp-svg" aria-hidden="true">
        <path d={d.back} className={`gp-back ${at === 4 ? 'on' : ''}`} />
        {d.arrows.map((a) => <path key={a} d={a} className={`gp-arrow ${at === 4 ? 'on' : ''}`} />)}
        <path d={d.main} className="gp-main" />
        <path ref={loop} d={d.loop} fill="none" stroke="none" />
        <path ref={trail} d={d.loop} className="gp-trail" />
        <circle ref={dot} r="6" opacity="0" className="gp-dot" />
      </svg>

      <div aria-hidden="true">
        {BARS.map((b, i) => (
          <span key={b.x} className={`gp-bar ${i < bars ? 'on' : ''}`} style={{ ...pos(b.x, b.top), height: `${74 - b.top}%`, ['--i' as string]: i }} />
        ))}
        <span className={`gp-goal ${at === 3 ? 'on' : ''}`}>Ihr Wachstum</span>
        <span className={`gp-loop ${at === 4 ? 'on' : ''}`}>Messen und verbessern</span>
      </div>

      {GROWTH_PATH_STATIONS.map((s, i) => (
        <Link key={s.field} href={`${FIELDS_PATH}#${s.field}`} className={`gp-stop ${at === i ? 'on' : ''}`} style={{ ...pos(POINTS[i].x, POINTS[i].y), maxWidth: `${POINTS[i].w}%` }}>
          <span className="gp-mark" aria-hidden="true" />
          <span className="gp-name">{s.name}</span>
          <span className="gp-sub">{s.effect}</span>
        </Link>
      ))}
      <Link href={`${FIELDS_PATH}#infrastruktur`} className="gp-base">
        <span className="gp-name">Technologie und Daten</span>
        <span className="gp-sub">tragen jeden Schritt</span>
      </Link>
    </div>
  );
}

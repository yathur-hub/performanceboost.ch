/**
 * Rahmen für animierte Grafiken mit zwei Zuständen («Heute» und «Danach»), verwendet auf /wachstumsabteilung und
 * /wachstumsfelder. Wechselt beim Sichtbarwerden in den zweiten Zustand, mit `loop` fortlaufend, bis jemand selbst wählt.
 * Bei reduzierter Bewegung steht sofort der zweite Zustand, der Umschalter bleibt bedienbar. Stile: system.css (.ba-*).
 */
import React from 'react';

interface Props {
  /** Beschreibung der Grafik für Screenreader. */
  label: string;
  before: string;
  after: string;
  afterLabel?: string;
  loop?: boolean;
  className?: string;
  children: (state: { on: boolean; motion: boolean }) => React.ReactNode;
}

export function BeforeAfter({ label, before, after, afterLabel = 'Danach', loop = false, className = '', children }: Props) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [on, setOn] = React.useState(false);
  const [picked, setPicked] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [motion, setMotion] = React.useState(false);

  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOn(true);
      setPicked(true);
      return;
    }
    setMotion(true);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.45 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (picked || !visible || (on && !loop)) return;
    const t = window.setTimeout(() => setOn(!on), on ? 7000 : loop ? 3600 : 1500);
    return () => window.clearTimeout(t);
  }, [picked, visible, on, loop]);

  const pick = (value: boolean) => {
    setPicked(true);
    setOn(value);
  };

  return (
    <div ref={ref} role="group" aria-label={label} className={`ba ${on ? 'is-on' : ''} ${className}`} data-rv-skip>
      <div className="ba-bar">
        {[false, true].map((v) => (
          <button key={String(v)} type="button" aria-pressed={on === v} onClick={() => pick(v)} className="ba-btn">
            {v ? afterLabel : 'Heute'}
          </button>
        ))}
      </div>
      {children({ on, motion: motion && visible })}
      {/* Beide Texte liegen übereinander, damit die Höhe beim Wechsel gleich bleibt */}
      <div className="ba-caption">
        <p aria-hidden={on}>{before}</p>
        <p aria-hidden={!on}>{after}</p>
      </div>
    </div>
  );
}

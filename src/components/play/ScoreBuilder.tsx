'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { applied, base, catchers, upgrades } from '@/data/elmetto';

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Add upgrades and watch them fire in the game's order: points first, then Mult, then the multipliers. */
export function ScoreBuilder() {
  const [held, setHeld] = useState<string[]>([]);
  const [step, setStep] = useState<{ points: number; mult: number; firing?: string }>({ points: base, mult: 1 });
  const [total, setTotal] = useState(base);
  const timers = useRef<number[]>([]);
  const frame = useRef(0);
  const shown = useRef(base);

  useEffect(() => () => { timers.current.forEach(clearTimeout); cancelAnimationFrame(frame.current); }, []);

  const count = (to: number) => {
    cancelAnimationFrame(frame.current);
    const from = shown.current;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const t = Math.min(1, (now - start) / 320);
      shown.current = from + (to - from) * (1 - (1 - t) ** 3);
      setTotal(shown.current);
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  const run = (next: string[]) => {
    timers.current.forEach(clearTimeout);
    cancelAnimationFrame(frame.current);
    setHeld(next);
    const steps = applied(next);
    const end = steps.at(-1) ?? { points: base, mult: 1 };
    if (still() || !steps.length) {
      setStep({ points: end.points, mult: end.mult });
      shown.current = end.points * end.mult;
      setTotal(shown.current);
      return;
    }
    setStep({ points: base, mult: 1 });
    count(base);
    timers.current = [
      ...steps.map((s, i) => window.setTimeout(() => { setStep({ points: s.points, mult: s.mult, firing: s.id }); count(s.points * s.mult); }, 380 + i * 420)),
      window.setTimeout(() => setStep({ points: end.points, mult: end.mult }), 380 + steps.length * 420),
    ];
  };

  const full = held.length === upgrades.length;
  const final = applied(held).at(-1) ?? { points: base, mult: 1 };
  return (
    <section className="scorer" aria-labelledby="scorer-heading">
      <div className="scorer-scene" aria-hidden="true">
        <Image src="/images/elmetto/stadium.webp" alt="" fill sizes="100vw" className="object-cover" />
        <Image src="/images/elmetto/showboat.webp" alt="" width={1016} height={1016} sizes="50vw" className="showboat" />
      </div>
      <div className="site-shell scorer-inner">
        <div className="scorer-head">
          <h2 id="scorer-heading" className="heading">Break the scoreboard</h2>
          <p className="lead">Two receivers had a good Sunday. Now give them upgrades.</p>
        </div>

        <div className="sum" aria-hidden="true">
          <div><b>{step.points.toFixed(1)}</b><span>Points</span></div>
          <i>×</i>
          <div><b>{step.mult.toFixed(2)}</b><span>Mult</span></div>
          <i>=</i>
          <div className="sum-total"><b>{total.toFixed(1)}</b><span>Receiving</span></div>
        </div>
        <p className="sr-only" aria-live="polite">{`${final.points.toFixed(1)} points times ${final.mult.toFixed(2)} is ${(final.points * final.mult).toFixed(1)}`}</p>

        <ul className="lines">
          {catchers.map((p) => <li key={p.name}><strong>{p.name}</strong><span>{p.catches} catches, {p.yards} yards, {p.touchdowns} {p.touchdowns === 1 ? 'touchdown' : 'touchdowns'}</span><b>{p.points.toFixed(1)}</b></li>)}
        </ul>

        <div className="rack" role="group" aria-label="Upgrades">
          {upgrades.map((u) => (
            <button key={u.id} type="button" aria-pressed={held.includes(u.id)} data-firing={step.firing === u.id || undefined} style={{ '--c': u.color } as CSSProperties}
              onClick={() => run(held.includes(u.id) ? held.filter((id) => id !== u.id) : [...held, u.id])}>
              <span className="rack-art"><Image src={`/images/elmetto/upgrades/${u.id}.webp`} alt="" fill sizes="(max-width: 820px) 33vw, 220px" className="object-cover" /></span>
              <strong>{u.name}</strong><small>{u.text}</small>
              <em aria-hidden="true">{u.gain}</em>
            </button>
          ))}
        </div>
        <button type="button" className="action-link action-link--primary scorer-all" onClick={() => run(full ? [] : upgrades.map((u) => u.id))}><span>{full ? 'Start over' : 'Stack them all'}</span></button>
      </div>
    </section>
  );
}

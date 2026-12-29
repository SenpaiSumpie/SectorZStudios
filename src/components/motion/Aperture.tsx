'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { spectrum } from '@/components/brand/spectrum';

const LINE = 4; // thickness of the header line the top bar docks into
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ramp = (n: number, from: number, to: number) => clamp((n - from) / (to - from));
const ease = (n: number) => (n < 0.5 ? 4 * n ** 3 : 1 - (-2 * n + 2) ** 3 / 2);

function Bar({ side, glow }: { side: 'top' | 'bottom'; glow?: boolean }) {
  return (
    <div className={`ap-bar ap-bar--${side}${glow ? ' ap-bar--glow' : ''}`} aria-hidden="true">
      {spectrum.map((color, i) => (
        <span key={i}><i style={{ '--c': color, '--d': Math.abs(i - 10) } as CSSProperties} /></span>
      ))}
    </div>
  );
}

/**
 * The homepage opening. The logo's two bars are an aperture: they close in around the
 * studio name on load (CSS), react to the pointer, and open onto the game as you scroll.
 * Without scripting or with reduced motion, CSS lays the same content out statically.
 */
export function Aperture({ logo, intro, art, reveal }: { logo: ReactNode; intro: ReactNode; art: ReactNode; reveal: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const page = document.documentElement;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const q = (s: string) => section.querySelector<HTMLElement>(s)!;
    const stage = q('.ap-stage'), artEl = q('.ap-art'), artInner = q('.ap-art-inner');
    const logoEl = q('.ap-logo'), introEl = q('.ap-intro'), revealEl = q('.ap-reveal');
    const bars = [...section.querySelectorAll<HTMLElement>('.ap-bar')].map((el) => ({
      el,
      top: el.classList.contains('ap-bar--top'),
      cells: [...el.querySelectorAll<HTMLElement>('i')],
    }));
    const level = spectrum.map(() => 1);
    let frame = 0, visible = true, pointer = 0.5, inside = false, reach = 0;
    let H = 0, thick = 0, topEdge = 0, bottomEdge = 0, dock = 0;

    const measure = () => {
      H = stage.clientHeight;
      const css = getComputedStyle(stage);
      thick = parseFloat(css.getPropertyValue('--thick'));
      const centre = logoEl.offsetTop + logoEl.offsetHeight / 2;
      const gap = logoEl.offsetHeight / 2 + parseFloat(css.getPropertyValue('--pad'));
      topEdge = centre - gap;
      bottomEdge = centre + gap;
      dock = document.querySelector<HTMLElement>('.site-header')!.offsetHeight;
    };

    const draw = (time: number) => {
      frame = visible ? requestAnimationFrame(draw) : 0;
      const p = clamp(-section.getBoundingClientRect().top / Math.max(1, section.offsetHeight - H));
      const open = ease(ramp(p, 0.04, 0.68));
      const quiet = 1 - ramp(p, 0, 0.3);
      reach += ((inside ? 1 : 0) - reach) * 0.08;

      const up = (dock - topEdge) * open;
      const down = (H + thick * 2 - bottomEdge) * open;
      const thin = 1 + (LINE / thick - 1) * open;
      for (let i = 0; i < level.length; i++) {
        const x = (i + 0.5) / level.length;
        const wave = 0.5 + 0.5 * Math.sin(time / 900 - i * 0.55);
        const near = Math.exp(-(((x - pointer) * 7.5) ** 2)) * reach;
        level[i] += (1 + (wave * 0.55 + near * 4.2) * quiet - level[i]) * 0.12;
      }
      for (const bar of bars) {
        bar.el.style.transform = `translate3d(0,${bar.top ? up : down}px,0)`;
        bar.cells.forEach((cell, i) => { cell.style.transform = `scaleY(${level[i] * thin})`; });
      }
      artEl.style.clipPath = `inset(${topEdge + up}px 0 ${Math.max(0, H - bottomEdge - down)}px)`;
      artEl.style.opacity = String(ramp(p, 0.03, 0.2));
      artInner.style.transform = `scale(${1.22 - 0.22 * ease(ramp(p, 0.04, 1))})`;
      const logoOut = ramp(p, 0.14, 0.4);
      logoEl.style.opacity = String(1 - logoOut);
      logoEl.style.transform = `scale(${1 + logoOut * 0.1})`;
      const introOut = ramp(p, 0.01, 0.12);
      introEl.style.opacity = String(1 - introOut);
      introEl.style.visibility = introOut === 1 ? 'hidden' : 'visible';
      const show = ramp(p, 0.62, 0.84);
      revealEl.style.opacity = String(show);
      revealEl.style.visibility = show === 0 ? 'hidden' : 'visible';
      revealEl.style.transform = `translate3d(0,${(1 - ease(show)) * 60}px,0)`;
      page.toggleAttribute('data-docked', p > 0.66);
    };

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      for (const el of section.querySelectorAll<HTMLElement>('.ap-bar, .ap-bar i, .ap-art, .ap-art-inner, .ap-logo, .ap-intro, .ap-reveal')) {
        el.style.transform = el.style.opacity = el.style.visibility = el.style.clipPath = '';
      }
    };
    const start = () => {
      if (still.matches) { reset(); return; }
      measure();
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      inside = true;
      pointer = e.clientX / window.innerWidth;
    };
    const leave = () => { inside = false; };
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start(); else page.setAttribute('data-docked', '');
    });

    start();
    watcher.observe(section);
    still.addEventListener('change', start);
    window.addEventListener('resize', start);
    section.addEventListener('pointermove', move);
    section.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      still.removeEventListener('change', start);
      window.removeEventListener('resize', start);
      section.removeEventListener('pointermove', move);
      section.removeEventListener('pointerleave', leave);
      page.removeAttribute('data-docked');
    };
  }, []);

  return (
    <section ref={root} className="aperture" aria-labelledby="studio-name">
      <div className="ap-stage">
        <div className="ap-art"><div className="ap-art-inner">{art}</div></div>
        <Bar side="top" glow /><Bar side="bottom" glow />
        <div className="ap-logo">{logo}</div>
        <Bar side="top" /><Bar side="bottom" />
        <div className="ap-intro site-shell">{intro}</div>
        <div className="ap-reveal site-shell">{reveal}</div>
      </div>
    </section>
  );
}

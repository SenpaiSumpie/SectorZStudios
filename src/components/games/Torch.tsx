'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import type { Game } from '@/data/games';

/** Lays darkness over a teaser picture. The pointer is a torch, and the light in the picture goes out when it gets close. */
export function Torch({ dark, light }: NonNullable<Game['teaser']>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const hero = layer?.parentElement;
    if (!layer || !hero) return;
    let timer = 0;
    const move = (event: PointerEvent) => {
      clearTimeout(timer);
      const box = layer.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      layer.style.setProperty('--x', `${x}px`);
      layer.style.setProperty('--y', `${y}px`);
      if (event.pointerType === 'mouse') layer.setAttribute('data-lit', '');
      // The picture is cropped to fill the screen, so work out where its light landed.
      const image = layer.querySelector('img')!;
      const ratio = image.naturalWidth / image.naturalHeight || 1920 / 1075;
      const width = Math.max(box.width, box.height * ratio);
      const [atX, atY] = getComputedStyle(image).objectPosition.split(' ').map((part) => parseFloat(part) / 100);
      const lightX = (box.width - width) * atX + width * light[0];
      const lightY = (box.height - width / ratio) * atY + (width / ratio) * light[1];
      layer.toggleAttribute('data-near', Math.hypot(x - lightX, y - lightY) < Math.max(90, width * .085));
    };
    const clear = () => { layer.removeAttribute('data-lit'); layer.removeAttribute('data-near'); };
    // A tap ends at once, so the dark stays for a moment.
    const leave = (event: PointerEvent) => { if (event.pointerType === 'mouse') clear(); else timer = window.setTimeout(clear, 1400); };
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerdown', move);
    hero.addEventListener('pointerleave', leave);
    return () => { clearTimeout(timer); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerdown', move); hero.removeEventListener('pointerleave', leave); };
  }, [light]);

  return <div ref={ref} className="torch" aria-hidden="true"><Image src={dark} alt="" fill sizes="(max-width: 820px) 240vw, 100vw" className="object-cover" /></div>;
}

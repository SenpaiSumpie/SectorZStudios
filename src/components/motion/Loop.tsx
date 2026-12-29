'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import type { Media } from '@/data/games';
import { setPaused, usePaused } from './motion-store';

/** A picture that comes alive: the still is always there, and the silent loop fades in over it while on screen. */
export function Loop({ media, sizes, priority }: { media: Media; sizes: string; priority?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const paused = usePaused();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let seen = false;
    const sync = () => {
      if (seen && !still.matches && !paused) video.play().then(() => video.setAttribute('data-on', ''), () => {});
      else video.pause();
      if (still.matches) video.removeAttribute('data-on');
    };
    const watcher = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; sync(); }, { rootMargin: '80px' });
    watcher.observe(video);
    still.addEventListener('change', sync);
    return () => { watcher.disconnect(); still.removeEventListener('change', sync); };
  }, [paused]);

  const style = media.position ? { objectPosition: media.position } : undefined;
  return (
    <>
      <Image src={media.src} alt={media.alt} fill priority={priority} sizes={sizes} className="object-cover" style={style} />
      {media.video && <video ref={ref} className="loop" style={style} src={media.video} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />}
    </>
  );
}

export function PauseButton() {
  const paused = usePaused();
  return (
    <button type="button" className="pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play background video' : 'Pause background video'}>
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
        {paused ? <path d="M6 3.5v13l10.5-6.5z" /> : <path d="M5 3.5h3.5v13H5zM11.5 3.5H15v13h-3.5z" />}
      </svg>
    </button>
  );
}

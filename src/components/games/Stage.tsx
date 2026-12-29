'use client';

import { useState, type ReactNode } from 'react';
import Image from 'next/image';
import type { Media } from '@/data/games';
import { cn } from '@/lib/utils';
import { Loop } from '@/components/motion/Loop';

/** One picture fills the screen, and the strip of small ones picks which. */
export function Stage({ items, label, children, className }: { items: Media[]; label: string; children?: ReactNode; className?: string }) {
  const [at, setAt] = useState(0);
  const current = items[at];
  return (
    <div className={cn('stage', items.length > 6 && 'stage--many', className)}>
      <div className={cn('stage-art', current.whole && 'stage-art--whole')} key={current.src}><Loop media={current} sizes="100vw" /></div>
      <div className="site-shell stage-bar">
        <div className="stage-copy">{children}</div>
        <div className="stage-pick">
          <p className="stage-caption" aria-live="polite">{current.title && <strong>{current.title}</strong>}{current.caption}</p>
          <div className="thumbs" role="group" aria-label={label}>
            {items.map((item, i) => (
              <button key={item.src} type="button" aria-pressed={i === at} aria-label={item.title ?? item.alt} onClick={() => setAt(i)}>
                <Image src={item.src} alt="" fill sizes="160px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

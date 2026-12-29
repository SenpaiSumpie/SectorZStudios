import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';
import { bands, spectrum, type Band } from './spectrum';

/** One bar of the logo. With a band, only that part of the spectrum is lit. */
export function SpectrumBar({ band, className }: { band?: Band; className?: string }) {
  const range = band && bands[band];
  return (
    <div aria-hidden="true" className={cn('spectrum-bar', className)}>
      {spectrum.map((color, i) => (
        <span
          key={i}
          className={range && (i < range.from || i > range.to) ? 'is-dim' : undefined}
          style={{ '--c': color, '--i': i } as CSSProperties}
        />
      ))}
    </div>
  );
}

import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';
import { bands, spectrum, type Band } from './spectrum';

/** One bar of the logo. With a band, only that part of the spectrum is lit. */
export function SpectrumBar({ band, ignite, reverse, className }: {
  band?: Band;
  ignite?: boolean;
  reverse?: boolean;
  className?: string;
}) {
  const range = band && bands[band];
  return (
    <div aria-hidden="true" className={cn('spectrum-bar', ignite && 'spectrum-bar--ignite', className)}>
      {spectrum.map((color, i) => (
        <span
          key={i}
          className={range && (i < range.from || i > range.to) ? 'is-dim' : undefined}
          style={{ '--c': color, '--i': reverse ? spectrum.length - 1 - i : i } as CSSProperties}
        />
      ))}
    </div>
  );
}

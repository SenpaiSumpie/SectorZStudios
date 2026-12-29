import type { CSSProperties } from 'react';
import { bands, spectrum, type Band } from './spectrum';

/** Light falling from the lit part of the header line onto the page. */
export function Beam({ band }: { band: Band }) {
  const { from, to } = bands[band];
  return (
    <div className="beam" aria-hidden="true" style={{ '--from': from, '--count': to - from + 1 } as CSSProperties}>
      {spectrum.slice(from, to + 1).map((color, i) => (
        <span key={color} style={{ '--c': color, '--i': i } as CSSProperties} />
      ))}
    </div>
  );
}

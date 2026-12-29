import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';

/**
 * Splits text into words so CSS can animate each one.
 * `widen`: words stretch open, like the logo's wide lettering. `light`: words light up as you scroll.
 */
export function Words({ children, effect, className }: { children: string; effect: 'widen' | 'light'; className?: string }) {
  const words = children.split(' ');
  return (
    <span className={cn(`words words--${effect}`, className)} style={{ '--n': words.length } as CSSProperties}>
      {words.map((word, i) => (
        <span key={i}><span className="word" style={{ '--i': i } as CSSProperties}>{word}</span>{i < words.length - 1 && ' '}</span>
      ))}
    </span>
  );
}

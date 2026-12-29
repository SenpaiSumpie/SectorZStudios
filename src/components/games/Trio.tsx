import type { CSSProperties } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Game } from '@/data/games';
import { bands } from '@/components/brand/spectrum';
import { Loop, PauseButton } from '@/components/motion/Loop';

/** The games side by side as tall panels. The one you point at opens wider. */
export function Trio({ games, priority }: { games: Game[]; priority?: boolean }) {
  return (
    <div className="trio">
      {games.map((game) => (
        <Link key={game.slug} href={`/games/${game.slug}`} className="trio-panel" style={{ '--band': bands[game.band].accent } as CSSProperties}>
          <span className="trio-art"><Loop media={game.panel} sizes="(max-width: 820px) 100vw, 50vw" priority={priority} /></span>
          <span className="trio-copy">
            <Image src={game.logo.src} alt={game.title} width={game.logo.width} height={game.logo.height} sizes="420px" className={`game-logo game-logo--${game.logo.size}`} />
            <span className="trio-line"><span>{game.tagline}</span><span>{game.status}</span><span>{game.role} by Sector Z Studios</span></span>
          </span>
        </Link>
      ))}
      <PauseButton />
    </div>
  );
}

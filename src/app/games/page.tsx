import { Trio } from '@/components/games/Trio';
import { games } from '@/data/games';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('Games', 'Reverie of Fear, Star Sluggers and Elmetto: the games from Sector Z Studios.', '/games');

export default function GamesPage() {
  return (
    <section className="games-index" aria-labelledby="games-heading">
      <h1 id="games-heading" className="sr-only">Games</h1>
      <Trio games={games} priority />
    </section>
  );
}

import { notFound } from 'next/navigation';
import Image from 'next/image';
import { games, getGameBySlug } from '@/data/games';
import { ActionLink } from '@/components/ui/ActionLink';
import { pageMetadata } from '@/lib/site';
import type { Metadata } from 'next';

interface PageProps { params: Promise<{ slug: string }> }
export function generateStaticParams() { return games.map((game) => ({ slug: game.slug })); }
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  return game ? pageMetadata(game.title, game.synopsis[1], `/games/${game.slug}`) : { title: 'Game not found', robots: { index: false } };
}

const experiences = [
  { title: 'Find your role.', text: "The Jock. The Nerd. The Popular. The Final Girl. The Class Clown. Step into an '80s slasher archetype and work together to keep your fellow survivors alive." },
  { title: 'Make every card count.', text: 'Build your deck and weigh your next move. The cards in your hand fuel your actions, making every decision part of the fight to survive.' },
  { title: 'Stay one step ahead.', text: 'An automated Slasher keeps the pressure on as the night escalates. No one plays the monster. Everyone faces the same nightmare.' },
];

export default async function GamePage({ params }: PageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  return (
    <>
      <div className="site-shell">
        <section className="game-intro">
          <div>
            <p className="eyebrow"><span className="status-dot" />The first game · In development</p>
            <h1>{game.title}</h1>
            <p className="game-tagline">One night. Survive together.</p>
          </div>
          <div>
            <p>{game.synopsis[0]}</p>
            <ActionLink href={game.websiteUrl}>Visit the game website</ActionLink>
          </div>
        </section>
        <figure>
          <div className="game-panorama"><Image src={game.heroImage} alt="A lone survivor on a rain-soaked street beneath a teal sky and red streetlights" fill priority sizes="(max-width: 760px) 100vw, 90vw" className="object-cover" /></div>
          <figcaption className="image-caption">Reverie of Fear · Game artwork</figcaption>
        </figure>
        <div className="game-facts" style={{ marginTop: '28px' }}>
          <div><span className="eyebrow">Players</span><strong>1–5 · Solo or co-op</strong></div>
          <div><span className="eyebrow">Genre</span><strong>Horror deck-builder</strong></div>
          <div><span className="eyebrow">Status</span><strong>In development</strong></div>
          <span className="facts-end" aria-hidden="true">SZ / 001</span>
        </div>
        <section className="page-section" aria-labelledby="experience-heading">
          <p className="eyebrow">INSIDE THE GAME</p>
          <h2 id="experience-heading" className="page-heading">Your part in <em>the horror.</em></h2>
          <div className="experience-list">
            {experiences.map((item, index) => (
              <article key={item.title}><p className="eyebrow">0{index + 1}</p><h3>{item.title}</h3><p>{item.text}</p></article>
            ))}
          </div>
        </section>
        <section aria-labelledby="art-heading" className="art-section">
          <div className="section-label"><h2 id="art-heading">THE WORLD OF REVERIE</h2><span>ARTWORK</span></div>
          <div className="art-gallery">
            {game.media.map((item) => (
              <figure key={item.src}>
                <div className="gallery-image"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 760px) 90vw, 40vw" className="object-cover" /></div>
                <figcaption className="image-caption">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="closing-section">
          <p className="eyebrow">THE NIGHT IS JUST BEGINNING</p>
          <h2>Get to know <em>Reverie.</em></h2>
          <p className="closing-copy">Explore the survivors, the world, and the game at the official Reverie of Fear website.</p>
          <ActionLink href={game.websiteUrl}>Visit the game website</ActionLink>
        </section>
      </div>
    </>
  );
}

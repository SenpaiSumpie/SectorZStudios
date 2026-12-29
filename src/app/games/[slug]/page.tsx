import { notFound } from 'next/navigation';
import Image from 'next/image';
import { games, getGameBySlug } from '@/data/games';
import type { CSSProperties } from 'react';
import { bands, spectrum } from '@/components/brand/spectrum';
import { Words } from '@/components/motion/Words';
import { ActionLink } from '@/components/ui/ActionLink';
import { pageMetadata, reverieSocialImage } from '@/lib/site';
import type { Metadata } from 'next';

interface PageProps { params: Promise<{ slug: string }> }
export function generateStaticParams() { return games.map((game) => ({ slug: game.slug })); }
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  return game ? pageMetadata(game.title, game.synopsis[1], `/games/${game.slug}`, reverieSocialImage) : { title: 'Game not found', robots: { index: false } };
}

const experiences = [
  { title: 'Find your role', text: "The Jock. The Nerd. The Popular. The Final Girl. The Class Clown. Step into an '80s slasher archetype and work together to keep your fellow survivors alive." },
  { title: 'Make every card count', text: 'Build your deck and weigh your next move. The cards in your hand fuel your actions, making every decision part of the fight to survive.' },
  { title: 'Stay one step ahead', text: 'An automated Slasher keeps the pressure on as the night escalates. No one plays the monster. Everyone faces the same nightmare.' },
];

export default async function GamePage({ params }: PageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  return (
    <div className="band-reverie">
      <section className="game-hero">
        <div className="game-hero-art"><Image src={game.heroImage} alt="A lone survivor on a rain-soaked street beneath a teal sky and red streetlights" fill priority sizes="100vw" className="object-cover" /></div>
        <div className="site-shell game-hero-copy">
          <h1><Image src="/images/reverie/title.png" alt={game.title} width={1530} height={277} priority sizes="(max-width: 820px) 90vw, 900px" /></h1>
          <p className="lead">One night. Survive together.</p>
          <ActionLink href={game.websiteUrl}>Visit the game website</ActionLink>
        </div>
      </section>

      <section className="site-shell statement" aria-label="About the game">
        <p><Words effect="light">{game.synopsis[0]}</Words></p>
        <dl className="facts">
          <div><dt>Players</dt><dd>1–5</dd></div>
          <div><dt>Genre</dt><dd>Horror deck-builder</dd></div>
          <div><dt>Status</dt><dd>In development</dd></div>
        </dl>
      </section>

      <section className="site-shell section-block" aria-labelledby="experience-heading">
        <h2 id="experience-heading" className="heading"><Words effect="widen">Your part in the horror</Words></h2>
        <div className="experience-list">
          {experiences.map((item, i) => (
            <article key={item.title} style={{ '--c': spectrum[bands.reverie.from + i] } as CSSProperties}><h3>{item.title}</h3><p>{item.text}</p></article>
          ))}
        </div>
      </section>

      <section className="site-shell section-block" aria-labelledby="art-heading">
        <h2 id="art-heading" className="heading"><Words effect="widen">The world of Reverie</Words></h2>
        <div className="art-gallery">
          {game.media.map((item) => (
            <figure key={item.src}>
              <div className="frame"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 820px) 100vw, 60vw" className="object-cover" /></div>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}

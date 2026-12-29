import { notFound } from 'next/navigation';
import Image from 'next/image';
import { games, getGameBySlug } from '@/data/games';
import { PageBar } from '@/components/PageBar';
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
      <PageBar band="reverie" />
      <section className="site-shell page-top split">
        <div>
          <h1 className="heading">{game.title}</h1>
          <p className="tagline">One night. Survive together.</p>
        </div>
        <div>
          <p className="lead">{game.synopsis[0]}</p>
          <ActionLink href={game.websiteUrl}>Visit the game website</ActionLink>
        </div>
      </section>
      <figure className="panorama">
        <div><Image src={game.heroImage} alt="A lone survivor on a rain-soaked street beneath a teal sky and red streetlights" fill priority sizes="100vw" className="object-cover" /></div>
      </figure>
      <div className="site-shell">
        <dl className="facts facts--row">
          <div><dt>Players</dt><dd>1–5, solo or co-op</dd></div>
          <div><dt>Genre</dt><dd>Horror deck-builder</dd></div>
          <div><dt>Status</dt><dd>In development</dd></div>
        </dl>
        <section className="section-block" aria-labelledby="experience-heading">
          <h2 id="experience-heading" className="heading">Your part in the horror</h2>
          <div className="experience-list">
            {experiences.map((item) => (
              <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>
            ))}
          </div>
        </section>
        <section className="section-block" aria-labelledby="art-heading">
          <h2 id="art-heading" className="heading">The world of Reverie</h2>
          <div className="art-gallery">
            {game.media.map((item) => (
              <figure key={item.src}>
                <div className="gallery-image"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 760px) 90vw, 40vw" className="object-cover" /></div>
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="section-block closing">
          <p className="lead">Explore the survivors, the world, and the game at the official Reverie of Fear website.</p>
          <ActionLink href={game.websiteUrl}>Visit the game website</ActionLink>
        </section>
      </div>
    </div>
  );
}

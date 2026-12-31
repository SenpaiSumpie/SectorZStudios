import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { games, getGameBySlug } from '@/data/games';
import { bands, spectrum } from '@/components/brand/spectrum';
import { Stage } from '@/components/games/Stage';
import { ScoreBuilder } from '@/components/play/ScoreBuilder';
import { StarPicker } from '@/components/play/StarPicker';
import { parks } from '@/data/star-sluggers';
import { Torch } from '@/components/games/Torch';
import { Trio } from '@/components/games/Trio';
import { Loop, PauseButton } from '@/components/motion/Loop';
import { Words } from '@/components/motion/Words';
import { ActionLink } from '@/components/ui/ActionLink';
import { pageMetadata } from '@/lib/site';
import { cn } from '@/lib/utils';

interface PageProps { params: Promise<{ slug: string }> }
export function generateStaticParams() { return games.map((game) => ({ slug: game.slug })); }
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const game = getGameBySlug((await params).slug);
  return game ? pageMetadata(game.title, game.description, `/games/${game.slug}`, game.socialImage) : { title: 'Game not found', robots: { index: false } };
}

export default async function GamePage({ params }: PageProps) {
  const game = getGameBySlug((await params).slug);
  if (!game) notFound();
  const { logo, cast } = game;

  return (
    <div style={{ '--band': bands[game.band].accent } as CSSProperties}>
      <section className={cn('game-hero', game.teaser && 'game-hero--teaser')}>
        <div className="game-hero-art"><Loop media={game.hero} sizes="100vw" priority /></div>
        {game.teaser && <Torch {...game.teaser} />}
        <div className="site-shell game-hero-copy">
          <h1><Image src={logo.src} alt={game.title} width={logo.width} height={logo.height} priority sizes="(max-width: 820px) 90vw, 900px" className={`game-logo game-logo--${logo.size}`} /></h1>
          <p className="hook">{game.hook}</p>
          <p className="status">{game.status}</p>
          {game.links.length > 0 && <div className="actions">{game.links.map(({ name, href }, n) => <ActionLink key={name} href={href} variant={n ? 'secondary' : 'primary'}>{name === 'Website' ? 'Visit the game website' : `Follow on ${name}`}</ActionLink>)}</div>}
        </div>
        <PauseButton />
      </section>

      {game.synopsis && <section className="site-shell statement" aria-label="About the game">
        <p><Words effect="light">{game.synopsis}</Words></p>
        <dl className="facts">
          {game.facts.map(({ name, value }) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
        </dl>
      </section>}

      {game.slug === 'elmetto' && <ScoreBuilder />}
      {game.slug === 'star-sluggers' && (
        <>
          <section aria-labelledby="parks-heading">
            <Stage items={parks} label="Pick a ballpark" className="stage--parks"><h2 id="parks-heading" className="heading"><span className="line">14 ballparks.</span> <span className="line">14 sets of rules.</span></h2></Stage>
          </section>
          <StarPicker />
        </>
      )}

      {game.features && <section className="site-shell section-block" aria-labelledby="features-heading">
        <h2 id="features-heading" className="heading"><Words effect="widen">{game.featuresHeading!}</Words></h2>
        <div className="experience-list">
          {game.features.map((item, i) => (
            <article key={item.title} style={{ '--c': spectrum[bands[game.band].from + (i % 3)] } as CSSProperties}><h3>{item.title}</h3><p>{item.text}</p></article>
          ))}
        </div>
      </section>}

      {cast && (
        <section className="section-block cast" aria-labelledby="cast-heading">
          <h2 id="cast-heading" className="heading site-shell"><Words effect="widen">{cast.heading}</Words></h2>
          <ul tabIndex={0} aria-labelledby="cast-heading" className="cast-row">
            {cast.names.map(([file, name]) => (
              <li key={file}><span className="cast-art"><Image src={`${cast.folder}/${file}.jpg`} alt="" fill sizes="(max-width: 820px) 60vw, 25vw" className="object-cover" /></span>{name}</li>
            ))}
          </ul>
        </section>
      )}

      {game.galleryHeading && <section aria-labelledby="gallery-heading">
        <Stage items={game.gallery} label={`${game.title} pictures`}><h2 id="gallery-heading" className="heading">{game.galleryHeading}</h2></Stage>
      </section>}

      <section className="more-games" aria-labelledby="more-heading">
        <h2 id="more-heading" className="heading site-shell"><Words effect="widen">More games</Words></h2>
        <Trio games={games.filter((other) => other !== game)} />
      </section>
    </div>
  );
}

import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Aperture } from '@/components/motion/Aperture';
import { Words } from '@/components/motion/Words';
import { Stage } from '@/components/games/Stage';
import { Trio } from '@/components/games/Trio';
import { ActionLink } from '@/components/ui/ActionLink';
import { Desk } from '@/components/brand/Desk';
import { Logotype } from '@/components/brand/Logotype';
import { bands } from '@/components/brand/spectrum';
import { games } from '@/data/games';
import { pageMetadata, siteDescription, studioSocialImage, tagline } from '@/lib/site';

const title = 'Sector Z Studios — Independent Games';
export const metadata: Metadata = { ...pageMetadata(title, siteDescription, '/', studioSocialImage), title: { absolute: title } };

export default function Home() {
  return (
    <>
      <Aperture
        logo={<h1 id="studio-name"><Logotype glow /></h1>}
        intro={<p>{tagline}</p>}
        art={<Trio games={games} priority />}
      />

      {games.map((game) => (
        <section key={game.slug} style={{ '--band': bands[game.band].accent } as CSSProperties} aria-labelledby={`${game.slug}-heading`}>
          <Stage items={game.preview} label={`${game.title} pictures`}>
            <h2 id={`${game.slug}-heading`}><Image src={game.logo.src} alt={game.title} width={game.logo.width} height={game.logo.height} sizes="520px" className={`game-logo game-logo--${game.logo.size}`} /></h2>
            <p className="lead">{game.description}</p>
            <ActionLink href={`/games/${game.slug}`}>{`See ${game.title}`}</ActionLink>
          </Stage>
        </section>
      ))}

      <section className="desk-section band-studio" aria-labelledby="about-heading">
        <Desk />
        <div className="desk-copy">
          <h2 id="about-heading" className="heading"><Words effect="widen">Small studio, big swings</Words></h2>
          <p className="lead">Hey, I&apos;m Max. Sometimes making games means surviving an &apos;80s horror movie with friends. Sometimes it means playing baseball on an asteroid.</p>
          <ActionLink href="/studio">Read the story</ActionLink>
        </div>
      </section>
    </>
  );
}

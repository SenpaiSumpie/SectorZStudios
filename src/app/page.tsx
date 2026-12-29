import type { CSSProperties } from 'react';
import { Aperture } from '@/components/motion/Aperture';
import { Words } from '@/components/motion/Words';
import { Shot } from '@/components/games/Shot';
import { Trio } from '@/components/games/Trio';
import { ActionLink } from '@/components/ui/ActionLink';
import { Logotype } from '@/components/brand/Logotype';
import { bands } from '@/components/brand/spectrum';
import { games } from '@/data/games';
import { pageMetadata, siteDescription, studioSocialImage } from '@/lib/site';

export const metadata = pageMetadata('Independent Games', siteDescription, '/', studioSocialImage);

export default function Home() {
  return (
    <>
      <Aperture
        logo={<h1 id="studio-name"><Logotype glow /></h1>}
        intro={<p>Independent games. A slasher night, a baseball league and a football season, all on the way.</p>}
        art={<Trio games={games} priority />}
      />

      <section className="site-shell statement band-studio" aria-label="What we make">
        <p><Words effect="light">A night you can only survive together. A ballpark with an ocean in the outfield. A football season built one draft pick at a time.</Words></p>
      </section>

      {games.map((game) => (
        <section key={game.slug} className="site-shell feature" style={{ '--band': bands[game.band].accent } as CSSProperties} aria-labelledby={`${game.slug}-heading`}>
          <Shot media={{ ...game.gameplay, wide: true }} />
          <div className="split">
            <h2 id={`${game.slug}-heading`} className="heading"><Words effect="widen">{game.title}</Words></h2>
            <div>
              <p className="lead">{game.description}</p>
              <ActionLink href={`/games/${game.slug}`}>{`See ${game.title}`}</ActionLink>
            </div>
          </div>
        </section>
      ))}

      <section className="site-shell split section-block band-studio" aria-labelledby="about-heading">
        <h2 id="about-heading" className="heading"><Words effect="widen">Small studio, big swings</Words></h2>
        <div>
          <p className="lead">I&apos;m the developer behind Sector Z Studios. I&apos;m making Reverie of Fear and Elmetto, and publishing Star Sluggers from Green Paint Productions.</p>
          <ActionLink href="/studio" variant="secondary">About the studio</ActionLink>
        </div>
      </section>
    </>
  );
}

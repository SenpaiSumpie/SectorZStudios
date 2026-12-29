import Image from 'next/image';
import { ActionLink } from '@/components/ui/ActionLink';
import { Logotype } from '@/components/brand/Logotype';
import { SpectrumBar } from '@/components/brand/SpectrumBar';
import { games } from '@/data/games';
import { pageMetadata, siteDescription, studioSocialImage } from '@/lib/site';

export const metadata = pageMetadata('Independent Games', siteDescription, '/', studioSocialImage);

export default function Home() {
  const game = games[0];
  return (
    <>
      <section className="marquee" aria-labelledby="studio-name">
        <SpectrumBar ignite />
        <h1 id="studio-name" className="site-shell"><Logotype glow /></h1>
        <SpectrumBar ignite reverse />
      </section>

      <section className="site-shell home-intro">
        <p>One developer making independent games, starting with a co-op horror deck-builder inspired by &apos;80s slashers.</p>
        <ActionLink href="/games/reverie-of-fear">See Reverie of Fear</ActionLink>
      </section>

      <section className="band-reverie" aria-labelledby="featured-heading">
        <div className="feature-art">
          <Image src={game.heroImage} alt="A lone survivor on a rain-soaked street beneath a teal sky and red streetlights" fill priority sizes="100vw" className="object-cover" />
          <h2 id="featured-heading"><Image src="/images/reverie/title.png" alt="Reverie of Fear" width={1530} height={277} sizes="(max-width: 760px) 90vw, 620px" /></h2>
        </div>
        <div className="site-shell feature-row">
          <div>
            <p className="lead">{game.synopsis[0]}</p>
            <ActionLink href="/games/reverie-of-fear" variant="secondary">About the game</ActionLink>
          </div>
          <dl className="facts">
            <div><dt>Players</dt><dd>1–5, solo or co-op</dd></div>
            <div><dt>Genre</dt><dd>Horror deck-builder</dd></div>
            <div><dt>Status</dt><dd>In development</dd></div>
          </dl>
        </div>
      </section>

      <section className="site-shell split band-studio" aria-labelledby="about-heading">
        <h2 id="about-heading" className="heading">One developer</h2>
        <div>
          <p className="lead">I&apos;m the developer behind Sector Z Studios. I&apos;m currently focused on bringing my first game, Reverie of Fear, to release.</p>
          <p>This is where I&apos;ll share the games I make and the progress along the way.</p>
          <ActionLink href="/studio" variant="secondary">About the studio</ActionLink>
        </div>
      </section>
    </>
  );
}

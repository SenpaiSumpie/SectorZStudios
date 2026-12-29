import Image from 'next/image';
import { Aperture } from '@/components/motion/Aperture';
import { Words } from '@/components/motion/Words';
import { ActionLink } from '@/components/ui/ActionLink';
import { Logotype } from '@/components/brand/Logotype';
import { games } from '@/data/games';
import { pageMetadata, siteDescription, studioSocialImage } from '@/lib/site';

export const metadata = pageMetadata('Independent Games', siteDescription, '/', studioSocialImage);

export default function Home() {
  const game = games[0];
  return (
    <>
      <Aperture
        logo={<h1 id="studio-name"><Logotype glow /></h1>}
        intro={<p>Independent games from one developer. First up, a co-op horror deck-builder.</p>}
        art={<Image src={game.heroImage} alt="A lone survivor on a rain-soaked street beneath a teal sky and red streetlights" fill priority sizes="100vw" className="object-cover" />}
        reveal={
          <>
            <h2><Image src="/images/reverie/title.png" alt="Reverie of Fear" width={1530} height={277} sizes="(max-width: 820px) 90vw, 680px" /></h2>
            <ActionLink href="/games/reverie-of-fear">See the game</ActionLink>
          </>
        }
      />

      <section className="site-shell statement band-reverie" aria-label="About Reverie of Fear">
        <p><Words effect="light">{game.synopsis[0]}</Words></p>
        <dl className="facts">
          <div><dt>Players</dt><dd>1–5</dd></div>
          <div><dt>Genre</dt><dd>Horror deck-builder</dd></div>
          <div><dt>Status</dt><dd>In development</dd></div>
        </dl>
      </section>

      <section className="site-shell duo band-reverie" aria-label="Survivors">
        {game.media.slice(0, 2).map((item) => (
          <figure key={item.src}>
            <div className="frame frame--portrait"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 820px) 100vw, 50vw" className="object-cover" /></div>
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </section>

      <section className="site-shell split section-block band-studio" aria-labelledby="about-heading">
        <h2 id="about-heading" className="heading"><Words effect="widen">Made by one person</Words></h2>
        <div>
          <p className="lead">I&apos;m the developer behind Sector Z Studios. I&apos;m currently focused on bringing my first game, Reverie of Fear, to release.</p>
          <ActionLink href="/studio" variant="secondary">About the studio</ActionLink>
        </div>
      </section>
    </>
  );
}

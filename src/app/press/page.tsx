import type { CSSProperties } from 'react';
import Image from 'next/image';
import { Logotype } from '@/components/brand/Logotype';
import { SpectrumBar } from '@/components/brand/SpectrumBar';
import { bands } from '@/components/brand/spectrum';
import { Words } from '@/components/motion/Words';
import { games } from '@/data/games';
import { pageMetadata, supportEmail } from '@/lib/site';

export const metadata = pageMetadata('Press Kit', 'Logos, screenshots and facts about Sector Z Studios, Reverie of Fear, Star Sluggers and Elmetto.', '/press');

export default function PressPage() {
  return (
    <div className="band-studio">
      <section className="site-shell page-top split">
        <h1 className="heading heading--now"><Words effect="widen">Press kit</Words></h1>
        <div>
          <p className="lead">Logos, pictures and facts for anyone writing, streaming or talking about the games.</p>
          <p>Sector Z Studios is an independent game development and publishing studio run by one developer, Max. For anything else, write to <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.</p>
        </div>
      </section>

      <section className="site-shell press-game" aria-labelledby="press-studio">
        <h2 id="press-studio" className="sr-only">Studio logo</h2>
        <a className="press-logo press-logo--studio" href="/brand/sector-z-studios-logo.svg" download>
          <span><SpectrumBar /><Logotype /><SpectrumBar /></span>
          <strong>Download the studio logo (SVG)</strong>
        </a>
      </section>

      {games.map((game) => (
        <section key={game.slug} className="site-shell press-game" style={{ '--band': bands[game.band].accent } as CSSProperties} aria-labelledby={`press-${game.slug}`}>
          <div className="split">
            <div>
              <h2 id={`press-${game.slug}`} className="heading">{game.title}</h2>
              <p className="lead">{game.description}</p>
              <p><a className="action-link action-link--primary" href={`/press/${game.slug}-press-kit.zip`} download><span>Download everything (ZIP)</span></a></p>
              <dl className="facts">{[...game.facts, { name: 'Status', value: game.status }].map(({ name, value }) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
            </div>
            <a className="press-logo" href={`/press/${game.slug}-logo.png`} download>
              <span><Image src={game.logo.src} alt="" width={game.logo.width} height={game.logo.height} sizes="480px" className={`game-logo game-logo--${game.logo.size}`} /></span>
              <strong>Download the logo (PNG)</strong>
            </a>
          </div>
          <ul className="press-shots">
            {game.gallery.map((item) => (
              <li key={item.src}><a href={item.src} download><Image src={item.src} alt={item.alt} fill sizes="(max-width: 820px) 50vw, 33vw" className="object-cover" /></a></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

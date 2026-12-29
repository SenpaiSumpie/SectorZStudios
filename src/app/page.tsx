import Image from 'next/image';
import Link from 'next/link';
import { ActionLink } from '@/components/ui/ActionLink';
import { ReverieArtwork } from '@/components/ReverieArtwork';
import { games } from '@/data/games';
import { pageMetadata, siteDescription } from '@/lib/site';

export const metadata = pageMetadata('Independent Games', siteDescription, '/');

export default function Home() {
  const game = games[0];
  return (
    <>
      <section className="site-shell home-hero" aria-labelledby="intro-heading">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" />Solo developer. Independent studio.</p>
          <h1 id="intro-heading">Independent<br />games.<span className="hero-subline">Starting with</span><span className="hero-game-name">Reverie of Fear.</span></h1>
          <p className="hero-description">A solo independent game studio. Currently developing Reverie of Fear, a cooperative horror deck-builder inspired by &apos;80s slashers.</p>
          <ActionLink href="/games/reverie-of-fear">Explore Reverie of Fear</ActionLink>
          <div className="hero-note"><span className="index-label">01 / THE FIRST GAME</span><span>In development</span></div>
        </div>
        <ReverieArtwork priority className="hero-art" />
      </section>

      <div className="site-shell">
        <div className="game-facts" aria-label="Reverie of Fear at a glance">
          <div><span className="eyebrow">Players</span><strong>1–5 survivors</strong></div>
          <div><span className="eyebrow">The experience</span><strong>Cooperative horror</strong></div>
          <div><span className="eyebrow">Your next move</span><strong>In the cards</strong></div>
          <span className="facts-end" aria-hidden="true">SZ / 001</span>
        </div>
      </div>

      <section className="site-shell featured-section" aria-labelledby="featured-heading">
        <div className="section-label"><span>01 — THE FIRST GAME</span><span>REVERIE OF FEAR</span></div>
        <div className="feature-grid">
          <figure className="night-art">
            <div><Image src="/images/reverie/night.png" alt="A survivor facing shadowy figures on a rain-soaked street" fill sizes="(max-width: 760px) 100vw, 55vw" className="object-cover" /></div>
            <figcaption>Reverie of Fear · Game artwork</figcaption>
          </figure>
          <div className="feature-copy">
            <p className="eyebrow">An &apos;80s nightmare. A shared survival story.</p>
            <h2 id="featured-heading">One night.<br />Survive <em>together.</em></h2>
            <p>{game.synopsis[0]}</p>
            <p className="small-copy">1–5 players · Cooperative horror deck-building</p>
            <ActionLink href="/games/reverie-of-fear" variant="secondary">Meet Reverie of Fear</ActionLink>
          </div>
        </div>
      </section>

      <section className="about-band" aria-labelledby="about-heading">
        <div className="site-shell about-grid">
          <div><p className="eyebrow">02 — BEHIND SECTOR Z</p><h2 id="about-heading">One developer.<br /><em>Sector Z Studios.</em></h2></div>
          <div className="about-copy">
            <p>I&apos;m the developer behind Sector Z Studios. I&apos;m currently focused on bringing my first game, Reverie of Fear, to release.</p>
            <p>This is where I&apos;ll share the games I make and the progress along the way.</p>
            <Link href="/studio" className="text-link">About the studio <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="site-shell closing-section">
        <p className="eyebrow">THE FIRST CHAPTER</p>
        <h2>Step into <em>Reverie.</em></h2>
        <ActionLink href="/games/reverie-of-fear">Explore the game</ActionLink>
      </section>
    </>
  );
}

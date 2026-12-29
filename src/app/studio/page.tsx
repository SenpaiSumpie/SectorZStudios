import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Wizard } from '@/components/brand/Wizard';
import { bands } from '@/components/brand/spectrum';
import { Words } from '@/components/motion/Words';
import { ActionLink } from '@/components/ui/ActionLink';
import { games } from '@/data/games';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('About the Studio', 'Meet the independent developer behind Sector Z Studios.', '/studio');

const roles = [
  { role: 'Developed', heading: 'Developed by Sector Z' },
  { role: 'Published', heading: 'Published by Sector Z' },
];

export default function StudioPage() {
  return (
    <div className="band-studio">
      <section className="desk-section desk-section--top" aria-labelledby="studio-heading">
        <Wizard />
        <div className="desk-copy">
          <h1 id="studio-heading" className="heading heading--now"><Words effect="widen">Small studio, big swings</Words></h1>
        </div>
      </section>

      <section className="site-shell section-block split" aria-labelledby="story-heading">
        <h2 id="story-heading" className="heading"><Words effect="widen">Hey, I&apos;m Max</Words></h2>
        <div className="story">
          <p className="lead">I&apos;m the developer behind Sector Z Studios. I grew up spending countless hours exploring fictional worlds, playing games with friends, and imagining what it would be like to create something of my own. Eventually, I decided to find out.</p>
          <p>Sector Z Studios is an independent game development and publishing studio built around the kinds of games I love playing. Sometimes that means surviving an &apos;80s horror movie with friends. Sometimes it means playing baseball on an asteroid.</p>
          <p>There&apos;s a lot I want to make. This is just the beginning.</p>
        </div>
      </section>

      {roles.map(({ role, heading }) => {
        const list = games.filter((game) => game.role === role);
        return (
          <section key={role} className="made" aria-labelledby={`${role}-heading`}>
            <h2 id={`${role}-heading`} className="site-shell">{heading}</h2>
            <div className="made-row">
              {list.map((game) => (
                <Link key={game.slug} href={`/games/${game.slug}`} style={{ '--band': bands[game.band].accent } as CSSProperties}>
                  <Image src={game.hero.src} alt="" fill sizes={list.length > 1 ? '(max-width: 820px) 100vw, 50vw' : '100vw'} className="object-cover" />
                  <Image src={game.logo.src} alt={game.title} width={game.logo.width} height={game.logo.height} sizes="420px" className={`game-logo game-logo--${game.logo.size}`} />
                  {role === 'Published' && <span>Developed by Green Paint Productions</span>}
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <section className="site-shell section-block split" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="heading"><Words effect="widen">Say hello</Words></h2>
        <div>
          <p className="lead">Questions, feedback, or a game that needs fixing: it all reaches me. Writing about the games? Logos and screenshots are on the press page.</p>
          <div className="actions">
            <ActionLink href="/support">Contact and support</ActionLink>
            <ActionLink href="/press" variant="secondary">Press kit</ActionLink>
          </div>
        </div>
      </section>
    </div>
  );
}

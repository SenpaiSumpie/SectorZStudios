'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { encounter, type EncounterCard } from '@/data/encounter';
import { ActionLink } from '@/components/ui/ActionLink';
import { gameWebsiteUrl } from '@/lib/site';

/** Health and Sanity as pips. The one he takes flashes before it goes dark. */
function Vitals({ card, answered }: { card: EncounterCard; answered: boolean }) {
  const { health, sanity, sanityNow = sanity, heal = 0, lose } = card.vitals;
  const rows = [
    { name: 'Health', max: health, now: health, lost: lose === 'health' },
    { name: 'Sanity', max: sanity, now: Math.min(sanity, sanityNow + heal), lost: lose === 'sanity' },
  ];
  return (
    <dl className="vitals" aria-label={card.role}>
      {rows.map(({ name, max, now, lost }) => {
        const left = answered && lost ? now - 1 : now;
        return (
          <div key={name} className={`vital vital--${name.toLowerCase()}`}>
            <dt>{name}</dt>
            <dd><span className="pips" aria-hidden="true">{Array.from({ length: max }, (_, i) => <i key={i} data-full={i < left || undefined} data-lost={(answered && lost && i === left) || undefined} />)}</span><b>{left}<span className="sr-only"> of {max}</span></b></dd>
          </div>
        );
      })}
    </dl>
  );
}

/** A hand of real cards. Play one and the Slasher turns over one of his. */
export function Encounter() {
  const [at, setAt] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const play = (i: number) => {
    clearTimeout(timer.current);
    setAt(i);
    setAnswered(false);
    timer.current = window.setTimeout(() => setAnswered(true), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1250);
  };
  const card = at === null ? null : encounter[at];

  return (
    <section id="play" className="encounter" aria-labelledby="encounter-heading" data-answered={answered || undefined} data-waiting={(card && !answered) || undefined} data-hit={(answered && card?.vitals.lose) || undefined}>
      <div className="encounter-scene" aria-hidden="true">
        <Image src="/images/reverie/fog.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <Image src="/images/reverie/angler.webp" alt="" width={955} height={1464} sizes="(max-width: 820px) 60vw, 45vw" className="angler" />
      </div>
      <div className="encounter-hit" aria-hidden="true" />
      <div className="site-shell encounter-inner">
        <div className="encounter-copy">
          <h2 id="encounter-heading" className="heading">Play a card</h2>
          <div className="encounter-reply" aria-live="polite">
            {card && answered
              ? <p className="lead">{card.reply}</p>
              : <p className="lead">This is The Angler. He drowned in Lake Elaine, and he came back. Whatever you play, he turns over a card of his own.</p>}
          </div>
          {card && <Vitals key={card.id} card={card} answered={answered} />}
          <div className="encounter-links">
            <ActionLink href={`${gameWebsiteUrl}/cards`}>Browse the cards</ActionLink>
            <ActionLink href={`${gameWebsiteUrl}/deck-builder`} variant="secondary">Build a deck</ActionLink>
          </div>
        </div>

        <div className="table">
          <div className="slot">
            {card ? (
              <article key={card.id} className="card card--played" style={{ '--c': card.color } as CSSProperties} aria-label={`You played ${card.name}`}>
                <span className="card-art"><Image src={`/images/reverie/cards/${card.id}.jpg`} alt="" fill sizes="300px" className="object-cover" /></span>
                <span className="card-cost" aria-label={`Cost ${card.cost}`}>{card.cost}</span>
                <h3>{card.name}</h3>
                <p>{card.text}</p>
              </article>
            ) : <p className="slot-empty">Your card</p>}
          </div>
          <div className="slot slot--his">
            <div className="flip">
              <div className="flip-back"><Image src="/images/reverie/cards/back-angler.jpg" alt="The Angler's card, face down" fill sizes="300px" className="object-cover" /></div>
              <div className="flip-face" aria-hidden={!answered}>
                {card && (
                  <article className="his-card">
                    <span className="card-art"><Image src="/images/reverie/angler.webp" alt="" fill sizes="300px" className="object-cover" /></span>
                    <h3>{card.slasher.name}</h3>
                    <dl><div><dt>Move</dt><dd>{card.slasher.move}</dd></div><div><dt>If he reaches you</dt><dd>{card.slasher.effect}</dd></div></dl>
                    <p>{card.slasher.flavor}</p>
                  </article>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="hand" role="group" aria-label="Your hand">
          {encounter.map((c, i) => (
            <button key={c.id} type="button" className="card" aria-pressed={i === at} onClick={() => play(i)} style={{ '--c': c.color, '--i': i - 2 } as CSSProperties} aria-label={`Play ${c.name}, ${c.role}`}>
              <span className="card-art"><Image src={`/images/reverie/cards/${c.id}.jpg`} alt="" fill sizes="220px" className="object-cover" /></span>
              <span className="card-cost">{c.cost}</span>
              <span className="card-name">{c.name}<small>{c.role}</small></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

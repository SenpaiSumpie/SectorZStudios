'use client';

import { useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { stars } from '@/data/star-sluggers';
import { Loop } from '@/components/motion/Loop';

const bars: [group: 'batting' | 'pitching', title: string, labels: string[]][] = [
  ['batting', 'At bat', ['Power', 'Contact', 'Running']],
  ['pitching', 'On the mound', ['Speed', 'Break', 'Stamina']],
];

/** Pick any of the 24 stars and see who they are and what they do. */
export function StarPicker() {
  const [at, setAt] = useState(0);
  const star = stars[at];
  const art = '/images/star-sluggers';
  return (
    <section id="play" className="picker" aria-labelledby="picker-heading" style={{ '--c': star.color } as CSSProperties}>
      <div className="picker-art" key={star.id}>
        {star.clip
          ? <Loop media={{ src: `${art}/${star.id}.jpg`, video: `/videos/star-sluggers-${star.id}.mp4`, alt: star.name }} sizes="(max-width: 820px) 100vw, 50vw" />
          : <Image src={`${art}/stars/${star.id}.jpg`} alt={star.name} width={720} height={840} sizes="(max-width: 820px) 100vw, 50vw" />}
        <span className="picker-wipe" aria-hidden="true" />
      </div>
      <div className="picker-info">
        <h2 id="picker-heading" className="sr-only">Meet the stars</h2>
        <div aria-live="polite">
          <h3 className="heading"><span key={star.id} className="picker-name">{star.name}</span></h3>
          <p className="picker-type"><span>{star.type}</span></p>
          <p className="lead">{star.bio}</p>
        </div>
        <dl className="moves">
          <div><dt>Star Swing <strong>{star.swing[0]}</strong></dt><dd>{star.swing[1]}</dd></div>
          <div><dt>Star Pitch <strong>{star.pitch[0]}</strong></dt><dd>{star.pitch[1]}</dd></div>
        </dl>
        <div className="stats">
          {bars.map(([group, title, labels]) => (
            <div key={group}>
              <h4>{title}</h4>
              {labels.map((label, i) => (
                <div key={label} className="stat"><span>{label}</span><span className="sr-only">{star[group][i]} out of 10</span><i aria-hidden="true" style={{ '--v': star[group][i] } as CSSProperties} /></div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="faces" role="group" aria-label="Pick a star">
        {stars.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={i === at} aria-label={s.name} onClick={() => setAt(i)} style={{ '--c': s.color } as CSSProperties}>
            <Image src={`${art}/faces/${s.id}.webp`} alt="" width={96} height={96} sizes="96px" />
          </button>
        ))}
      </div>
    </section>
  );
}

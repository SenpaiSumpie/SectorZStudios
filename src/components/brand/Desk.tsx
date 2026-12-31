import Image from 'next/image';

const screens = ['/images/reverie/gameplay.jpg', '/images/star-sluggers/home_run.jpg', '/images/elmetto/score.jpg'];

/** Pixel-art desk late at night, with the three games taking turns on the monitor. */
export function Desk() {
  return (
    <div className="desk" role="img" aria-label="Pixel art of a desk at 1:47 in the morning, with a game running on the monitor">
      <div className="desk-scene">
        <Image src="/images/studio/desk.png" alt="" fill unoptimized loading="eager" className="desk-pixels" />
        <div className="desk-screen">{screens.map((src) => <Image key={src} src={src} alt="" fill loading="eager" sizes="50vw" className="object-cover" />)}</div>
      </div>
    </div>
  );
}

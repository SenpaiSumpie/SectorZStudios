import { Loop, PauseButton } from '@/components/motion/Loop';

/** The About page's pixel-art wizard: codes, then casts a spell, and one of the three games appears on screen. */
export function Wizard() {
  return (
    <>
      <div className="desk">
        <div className="desk-scene">
          <Loop priority sizes="100vw" media={{
            src: '/images/studio/coding-wizard.png',
            video: '/videos/coding-wizard.mp4',
            alt: 'Pixel art of a smiling wizard in glasses and a white starry hat, coding at a computer in a candlelit attic, then raising a wand to turn the code into a game',
          }} />
        </div>
      </div>
      <PauseButton />
    </>
  );
}

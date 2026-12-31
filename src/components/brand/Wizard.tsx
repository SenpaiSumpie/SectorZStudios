import { Loop, PauseButton } from '@/components/motion/Loop';

/** The About page's pixel-art wizard: types some code, casts it, and one of the three games appears on screen. */
export function Wizard() {
  return (
    <>
      <div className="desk">
        <div className="desk-scene">
          <Loop priority sizes="100vw" media={{
            src: '/images/studio/first-wizard.png',
            video: '/videos/first-wizard.mp4',
            alt: 'Pixel art of a wizard at a computer late at night, turning code into games while a cat sleeps on the windowsill',
          }} />
        </div>
      </div>
      <PauseButton />
    </>
  );
}

import { Beam } from '@/components/brand/Beam';
import { Words } from '@/components/motion/Words';
import { ActionLink } from '@/components/ui/ActionLink';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('About the Studio', 'Meet the solo independent developer behind Sector Z Studios and Reverie of Fear.', '/studio');

export default function StudioPage() {
  return (
    <div className="band-studio">
      <Beam band="studio" />
      <section className="site-shell page-top split">
        <h1 className="heading heading--now"><Words effect="widen">Made by one person</Words></h1>
        <div>
          <p className="lead">I&apos;m the developer behind Sector Z Studios. I&apos;m currently focused on bringing my first game, Reverie of Fear, to release.</p>
          <p>This is where I&apos;ll share the games I make and the progress along the way.</p>
          <p>Right now, that starts with an &apos;80s slasher-inspired cooperative horror deck-builder. Face the night alone or bring your friends. Everyone plays a survivor.</p>
          <ActionLink href="/games/reverie-of-fear">See Reverie of Fear</ActionLink>
        </div>
      </section>
      <section className="site-shell section-block split">
        <h2 className="heading"><Words effect="widen">Get in touch</Words></h2>
        <div>
          <p className="lead">For questions about Sector Z, feedback, or help with a game, you can reach me through the support page.</p>
          <ActionLink href="/support" variant="secondary">Contact and support</ActionLink>
        </div>
      </section>
    </div>
  );
}

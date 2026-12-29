import { ActionLink } from '@/components/ui/ActionLink';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('About the Studio', 'Meet the solo independent developer behind Sector Z Studios and Reverie of Fear.', '/studio');

export default function StudioPage() {
  return (
    <>
      <section className="site-shell page-section">
        <p className="eyebrow">BEHIND SECTOR Z</p>
        <h1 className="page-heading">One developer.<br /><em>Sector Z Studios.</em></h1>
        <div className="studio-story">
          <div className="studio-mark" aria-hidden="true">SECTOR Z</div>
          <div>
            <p>I&apos;m the developer behind Sector Z Studios. I&apos;m currently focused on bringing my first game, Reverie of Fear, to release.</p>
            <p>This is where I&apos;ll share the games I make and the progress along the way.</p>
            <p>Right now, that starts with an &apos;80s slasher-inspired cooperative horror deck-builder. Face the night alone or bring your friends. Everyone plays a survivor.</p>
            <ActionLink href="/games/reverie-of-fear">Meet the first game</ActionLink>
          </div>
        </div>
      </section>
      <section className="about-band">
        <div className="site-shell about-grid">
          <div><p className="eyebrow">GET IN TOUCH</p><h2>A question?<br /><em>I&apos;m listening.</em></h2></div>
          <div className="about-copy"><p>For questions about Sector Z, feedback, or help with a game, you can reach me through the support page.</p><ActionLink href="/support" variant="secondary">Contact & support</ActionLink></div>
        </div>
      </section>
    </>
  );
}

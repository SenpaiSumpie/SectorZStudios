import { Beam } from '@/components/brand/Beam';
import { Words } from '@/components/motion/Words';
import { ActionLink } from '@/components/ui/ActionLink';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('About the Studio', 'Meet the independent developer behind Sector Z Studios.', '/studio');

export default function StudioPage() {
  return (
    <div className="band-studio">
      <Beam band="studio" />
      <section className="site-shell page-top split">
        <h1 className="heading heading--now"><Words effect="widen">Small studio, big swings</Words></h1>
        <div>
          <p className="lead">I&apos;m the developer behind Sector Z Studios. Three games are on the way.</p>
          <p>I&apos;m making Reverie of Fear, a co-op horror deck-builder inspired by &apos;80s slashers, and Elmetto, a fantasy football roguelike.</p>
          <p>I&apos;m also publishing Star Sluggers, an arcade baseball game developed by Green Paint Productions.</p>
          <ActionLink href="/games">See the games</ActionLink>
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

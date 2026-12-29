import { Beam } from '@/components/brand/Beam';
import { Words } from '@/components/motion/Words';
import { SupportForm } from './SupportForm';
import { pageMetadata, supportEmail } from '@/lib/site';

export const metadata = pageMetadata('Contact & Support', 'Contact the developer behind Sector Z Studios for help, feedback, or questions about Reverie of Fear.', '/support');
export default function SupportPage() {
  return (
    <div className="band-support">
      <Beam band="support" />
      <section className="site-shell page-top split">
        <div>
          <h1 className="heading heading--now"><Words effect="widen">Contact and support</Words></h1>
          <p className="lead">Something broken? An idea to share? Tell me what&apos;s on your mind and I&apos;ll get back to you as soon as I can.</p>
          <p>One developer, reading every message.<br /><a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
        </div>
        <SupportForm />
      </section>
    </div>
  );
}

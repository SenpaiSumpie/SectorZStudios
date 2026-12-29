import { SupportForm } from './SupportForm';
import { pageMetadata, supportEmail } from '@/lib/site';

export const metadata = pageMetadata('Contact & Support', 'Contact the developer behind Sector Z Studios for help, feedback, or questions about Reverie of Fear.', '/support');
export default function SupportPage() {
  return <section className="site-shell page-section support-layout">
    <div>
      <p className="eyebrow">CONTACT & SUPPORT</p>
      <h1 className="page-heading">Let&apos;s<br /><em>talk.</em></h1>
      <p className="page-lead">Something broken? An idea to share? Tell me what&apos;s on your mind and I&apos;ll get back to you as soon as I can.</p>
      <p className="support-note">One developer, reading every message.<br /><a href={`mailto:${supportEmail}`} className="text-link">{supportEmail}</a></p>
    </div>
    <SupportForm />
  </section>;
}

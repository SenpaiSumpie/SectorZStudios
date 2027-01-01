import { pageMetadata, supportEmail } from '@/lib/site';

export const metadata = pageMetadata('Privacy Policy', 'How the Sector Z Studios website handles contact messages and website information.', '/privacy');

export default function PrivacyPage() {
  return (
    <>
      <div className="site-shell page-top legal">
        <h1 className="heading">Privacy Policy</h1>
        <div className="space-y-6 text-muted leading-relaxed">
          <p>Last updated: September 30, 2026</p>
          <p>
            This policy covers the Sector Z Studios website. Sector Z Studios is
            an independent game studio. Games and other websites linked here
            may have their own privacy policies. Elmetto&apos;s is{' '}
            <a href="/elmetto/privacy" className="text-accent hover:text-accent-hover transition-colors">here</a>.
          </p>
          <h2 className="text-foreground text-lg font-medium pt-4">When you get in touch</h2>
          <p>
            The contact form prepares a message in your email application. It does
            not send the message or upload what you type to this website. You
            choose whether to send it from your email application.
          </p>
          <p>
            If you send an email, I receive your email address, your message, and
            any name or attachments you include. I use this information to respond
            to your request and handle related follow-up. Email providers process
            the message as part of delivering and storing email. Please avoid
            including passwords, payment details, or other sensitive information.
          </p>
          <h2 className="text-foreground text-lg font-medium pt-4">Website hosting</h2>
          <p>
            Vercel hosts this website. Hosting services process technical request
            information, such as IP addresses and browser information, to deliver
            and secure the site. You can read more in{' '}
            <a href="https://vercel.com/legal/privacy-notice" className="text-accent hover:text-accent-hover transition-colors">
              Vercel&apos;s privacy notice
            </a>.
          </p>
          <h2 className="text-foreground text-lg font-medium pt-4">Cookies and subscriptions</h2>
          <p>
            This website does not offer accounts or newsletter subscriptions and
            does not use advertising cookies or visitor analytics scripts.
            Following a link to another website is subject to that site&apos;s practices.
          </p>
          <h2 className="text-foreground text-lg font-medium pt-4">Questions and requests</h2>
          <p>
            For privacy questions or to request access, correction, or deletion
            of information you have sent me, contact{' '}
            <a href={`mailto:${supportEmail}`} className="text-accent hover:text-accent-hover transition-colors break-words">
              {supportEmail}
            </a>.
          </p>
        </div>
      </div>
    </>
  );
}

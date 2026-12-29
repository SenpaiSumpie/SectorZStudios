import { pageMetadata, supportEmail } from '@/lib/site';

export const metadata = pageMetadata('Website Terms', 'Terms for using the Sector Z Studios website and its development information.', '/terms');

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-24 lg:pt-32 pb-20">
      <div className="max-w-[65ch] mx-auto px-6 lg:px-8">
        <h1 className="text-display text-3xl text-foreground mb-8">Website Terms</h1>
        <div className="space-y-6 text-muted leading-relaxed">
          <p>Last updated: September 30, 2026</p>
          <p>
            These terms apply to the Sector Z Studios website. The site provides
            information about the studio and its games, along with a way to
            prepare an email to the developer.
          </p>
          <h2 className="text-foreground text-lg font-medium pt-4">Website content</h2>
          <p>
            Game descriptions, artwork, and development information may change
            as work progresses. Artwork is labeled as such and should not be
            taken as a gameplay screenshot. Nothing on this website guarantees
            a release date or the availability of a particular feature.
          </p>
          <h2 className="text-foreground text-lg font-medium pt-4">Games and purchases</h2>
          <p>
            Visiting this website does not grant a license to a game. Any game
            access, purchase, or download is governed by the terms provided with
            that game or by the relevant store. This website does not process purchases.
          </p>
          <h2 className="text-foreground text-lg font-medium pt-4">Links and contact</h2>
          <p>
            Linked websites have their own terms and privacy practices. The
            contact form opens your email application; sending a message requires
            completing that step in your email application.
          </p>
          <p>
            For questions about these terms or permission to use website materials,
            contact{' '}
            <a href={`mailto:${supportEmail}`} className="text-accent hover:text-accent-hover transition-colors break-words">
              {supportEmail}
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}

import { pageMetadata, supportEmail } from '@/lib/site';

export const metadata = pageMetadata('Elmetto Privacy Policy', 'Elmetto collects no personal information. What stays on your device, and how to reach us.', '/elmetto/privacy');

const heading = 'text-foreground text-lg font-medium pt-4';

export default function ElmettoPrivacyPage() {
  return (
    <div className="site-shell page-top legal">
      <h1 className="heading">Elmetto Privacy Policy</h1>
      <div className="space-y-6 text-muted leading-relaxed">
        <p>Last updated: December 31, 2026</p>
        <p>This policy covers the game Elmetto, made by Sector Z Studios LLC.</p>
        <h2 className={heading}>What we collect</h2>
        <p>
          Nothing. Elmetto does not collect, send or share personal information.
          It has no accounts, ads or analytics, and it plays offline.
        </p>
        <h2 className={heading}>What stays on your device</h2>
        <p>
          Your saved seasons, unlocks and settings are stored on your device. We
          cannot see them. Deleting the game deletes them, unless your device
          keeps its own backup.
        </p>
        <h2 className={heading}>The store you got it from</h2>
        <p>
          The store handles your purchase and may share sales and crash reports
          with us. Its own privacy policy covers that information.
        </p>
        <h2 className={heading}>If you email us</h2>
        <p>
          We receive your address and whatever you write, and use it only to
          answer you. We keep it while we need it for that. Ask us and we will
          delete it.
        </p>
        <h2 className={heading}>Children</h2>
        <p>Elmetto is meant for players 13 and over, and collects no information from anyone.</p>
        <h2 className={heading}>Changes</h2>
        <p>If the game ever starts collecting information, this page will say so first.</p>
        <h2 className={heading}>Contact</h2>
        <p>
          <a href={`mailto:${supportEmail}`} className="text-accent hover:text-accent-hover transition-colors break-words">
            {supportEmail}
          </a>
        </p>
      </div>
    </div>
  );
}

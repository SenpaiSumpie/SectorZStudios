import Link from 'next/link';
import { Logotype } from '@/components/brand/Logotype';
import { SpectrumBar } from '@/components/brand/SpectrumBar';
import { games } from '@/data/games';
import { socialLinks } from '@/lib/site';

export function Signal() {
  return (
    <footer className="site-footer">
      <div className="outro" aria-hidden="true">
        <SpectrumBar />
        <div className="site-shell"><Logotype glow id="outro" /></div>
        <SpectrumBar />
      </div>
      <div className="site-shell">
        <div className="footer-top">
          <p>An independent game studio. Three games on the way.</p>
          <nav aria-label="Footer navigation">
            {games.map(({ slug, title }) => <Link key={slug} href={`/games/${slug}`}>{title}</Link>)}
            <Link href="/studio">About the studio</Link>
            <Link href="/support">Contact & support</Link>
          </nav>
          {socialLinks.length > 0 && (
            <ul className="social-links" aria-label="Follow Sector Z Studios">
              {socialLinks.map(({ name, href }) => (
                <li key={name}><a href={href} rel="me">{name} <span aria-hidden="true">↗</span></a></li>
              ))}
            </ul>
          )}
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sector Z Studios</p>
          <div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
        </div>
      </div>
    </footer>
  );
}

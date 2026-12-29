import Link from 'next/link';
import { gameWebsiteUrl, socialLinks } from '@/lib/site';

export function Signal() {
  return (
    <footer className="site-footer">
      <div className="site-shell">
        <div className="footer-top">
          <Link href="/" className="wordmark" aria-label="Sector Z Studios home">SECTOR Z<span>STUDIOS</span></Link>
          <p>A solo independent game studio.<br />Currently making Reverie of Fear.</p>
          <nav aria-label="Footer navigation">
            <Link href="/studio">About the studio</Link>
            <Link href="/support">Contact & support</Link>
            <a href={gameWebsiteUrl}>Reverie of Fear <span aria-hidden="true">↗</span></a>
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
          <span>Independent by design.</span>
        </div>
      </div>
    </footer>
  );
}

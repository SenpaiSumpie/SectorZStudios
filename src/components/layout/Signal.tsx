import Link from 'next/link';
import { Logotype } from '@/components/brand/Logotype';
import { SpectrumBar } from '@/components/brand/SpectrumBar';
import { games } from '@/data/games';
import { socialLinks, tagline } from '@/lib/site';

// The studio's own accounts first, then each game's.
const follow = [...socialLinks, ...games.flatMap(({ title, links }) => links.map(({ name, href }) => ({ name: `${title} ${name === 'Website' ? 'website' : `on ${name}`}`, href })))];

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
          <p>{tagline}</p>
          <nav aria-label="Footer navigation">
            {games.map(({ slug, title }) => <Link key={slug} href={`/games/${slug}`}>{title}</Link>)}
            <Link href="/studio">About the studio</Link>
            <Link href="/press">Press kit</Link>
            <Link href="/support">Contact & support</Link>
          </nav>
          <div className="follow">
            <h2>Follow along</h2>
            <ul>
              {follow.map(({ name, href }) => <li key={href}><a href={href}>{name} <span aria-hidden="true">↗</span></a></li>)}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sector Z Studios</p>
          <div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
        </div>
      </div>
    </footer>
  );
}

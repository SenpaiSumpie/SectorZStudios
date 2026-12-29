'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigation = [
  { name: 'Reverie of Fear', href: '/games/reverie-of-fear' },
  { name: 'About', href: '/studio' },
  { name: 'Support', href: '/support' },
];

export function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <Link href="/" className="wordmark" aria-label="Sector Z Studios home">SECTOR Z<span>STUDIOS</span></Link>
        <nav aria-label="Main navigation">
          {navigation.map(({ name, href }) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{name}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

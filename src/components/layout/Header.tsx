'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logotype } from '@/components/brand/Logotype';
import { bands } from '@/components/brand/spectrum';

const navigation = [
  { name: 'Reverie of Fear', href: '/games/reverie-of-fear', band: bands.reverie },
  { name: 'About', href: '/studio', band: bands.studio },
  { name: 'Support', href: '/support', band: bands.support },
];

export function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <Link href="/" className="wordmark" aria-label="Sector Z Studios home"><Logotype /></Link>
        <nav aria-label="Main navigation">
          {navigation.map(({ name, href, band }) => (
            <Link key={href} href={href} style={{ '--band': band.accent } as CSSProperties} aria-current={pathname === href ? 'page' : undefined}>{name}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

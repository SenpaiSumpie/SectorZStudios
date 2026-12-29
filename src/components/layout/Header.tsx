'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logotype, ZMark } from '@/components/brand/Logotype';
import { SpectrumBar } from '@/components/brand/SpectrumBar';
import { bands, type Band } from '@/components/brand/spectrum';

const navigation: { name: string; href: string; band: Band }[] = [
  { name: 'Reverie of Fear', href: '/games/reverie-of-fear', band: 'reverie' },
  { name: 'About', href: '/studio', band: 'studio' },
  { name: 'Support', href: '/support', band: 'support' },
];

// The header stays mounted between pages, so the lit part of the line travels as you navigate.
export function Header() {
  const pathname = usePathname();
  const band = navigation.find(({ href }) => href === pathname)?.band;
  return (
    <header className={pathname === '/' ? 'site-header site-header--home' : 'site-header'}>
      <div className="site-shell header-inner">
        <Link href="/" className="wordmark" aria-label="Sector Z Studios home" onClick={() => { if (pathname === '/') window.scrollTo(0, 0); }}><Logotype /><ZMark /></Link>
        <nav aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} style={{ '--band': bands[item.band].accent } as CSSProperties} aria-current={pathname === item.href ? 'page' : undefined}>{item.name}</Link>
          ))}
        </nav>
      </div>
      <SpectrumBar band={band} className="header-line" />
    </header>
  );
}

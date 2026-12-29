import type { Metadata } from 'next';
import { Instrument_Serif, Bebas_Neue } from 'next/font/google';
import { GeistSans } from 'geist/font/sans';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Signal } from '@/components/layout/Signal';
import { siteDescription, siteOrigin, socialImage } from '@/lib/site';

const instrumentSerif = Instrument_Serif({ variable: '--font-heading', weight: '400', style: ['normal', 'italic'], subsets: ['latin'], display: 'swap' });
const bebasNeue = Bebas_Neue({ variable: '--font-brand', weight: '400', subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: 'Sector Z Studios — Independent Games', template: '%s — Sector Z Studios' },
  description: siteDescription,
  openGraph: { siteName: 'Sector Z Studios', type: 'website', locale: 'en_US', title: 'Sector Z Studios — Independent Games', description: siteDescription, images: [socialImage] },
  twitter: { card: 'summary_large_image', title: 'Sector Z Studios — Independent Games', description: siteDescription, images: [socialImage] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${instrumentSerif.variable} ${GeistSans.variable} ${bebasNeue.variable}`}>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Signal />
      </body>
    </html>
  );
}

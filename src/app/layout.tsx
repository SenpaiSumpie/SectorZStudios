import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Signal } from '@/components/layout/Signal';
import { siteDescription, siteOrigin, studioSocialImage } from '@/lib/site';

// Archivo's wide, heavy end echoes the logo lettering; its normal width sets the text.
const archivo = Archivo({ variable: '--font-archivo', axes: ['wdth'], subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: 'Sector Z Studios — Independent Games', template: '%s — Sector Z Studios' },
  description: siteDescription,
  openGraph: { siteName: 'Sector Z Studios', type: 'website', locale: 'en_US', title: 'Sector Z Studios — Independent Games', description: siteDescription, images: [studioSocialImage] },
  twitter: { card: 'summary_large_image', title: 'Sector Z Studios — Independent Games', description: siteDescription, images: [studioSocialImage] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={archivo.variable}>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Signal />
      </body>
    </html>
  );
}

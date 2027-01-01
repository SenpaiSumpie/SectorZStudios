import type { Metadata } from 'next';

export const siteOrigin = 'https://www.sectorzstudios.com';
export const gameWebsiteUrl = 'https://reverieoffear.com';
export const supportEmail = 'support@sectorzstudios.com';
// Studio profiles shown in the footer. Add an entry only once the account is live.
export const socialLinks: { name: string; href: string }[] = [
  { name: 'YouTube', href: 'https://www.youtube.com/channel/UC9BZAcyQi3RLf3nrxHp7vzQ' },
  { name: 'Instagram', href: 'https://www.instagram.com/sectorzstudios/' },
  { name: 'X', href: 'https://x.com/SectorZStudios' },
];
export const studioSocialImage = {
  url: '/brand/social.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'Sector Z Studios',
};
export const tagline = 'Games worth staying up for.';
export const siteDescription = "Sector Z Studios is an independent game studio. Home of Reverie of Fear, Star Sluggers and Elmetto.";

export function pageMetadata(title: string, description: string, path: string, image = studioSocialImage): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description,
      url: new URL(path, siteOrigin).href,
      siteName: 'Sector Z Studios', type: 'website',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

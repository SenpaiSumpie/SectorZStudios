import type { Metadata } from 'next';

export const siteOrigin = 'https://www.sectorzstudios.com';
export const gameWebsiteUrl = 'https://reverieoffear.com';
export const supportEmail = 'support@sectorzstudios.com';
// Studio profiles shown in the footer. Add an entry only once the account is live.
export const socialLinks: { name: string; href: string }[] = [];
export const reverieSocialImage = {
  url: '/images/reverie/social.jpg',
  width: 1200,
  height: 673,
  type: 'image/jpeg',
  alt: 'Reverie of Fear promotional artwork',
};
export const studioSocialImage = {
  url: '/brand/social.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'Sector Z Studios',
};
export const siteDescription = "Sector Z Studios is a solo independent game studio, currently developing Reverie of Fear, a cooperative horror deck-builder inspired by '80s slashers.";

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

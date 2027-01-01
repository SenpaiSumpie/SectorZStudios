import type { MetadataRoute } from 'next';
import { games } from '@/data/games';
import { siteOrigin } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/games', ...games.map(({ slug }) => `/games/${slug}`), '/studio', '/press', '/support', '/privacy', '/elmetto/privacy', '/terms'].map((path) => ({
    url: new URL(path, siteOrigin).href,
  }));
}

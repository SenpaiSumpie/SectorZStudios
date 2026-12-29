import type { MetadataRoute } from 'next';
import { siteOrigin } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/games/reverie-of-fear', '/studio', '/support', '/privacy', '/terms'].map((path) => ({
    url: new URL(path, siteOrigin).href,
  }));
}

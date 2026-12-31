export interface DevlogPost {
  slug: string;
  title: string;
  date: string;
  tag: 'Art' | 'Engineering' | 'Design' | 'Audio' | 'Community';
  excerpt: string;
  thumbnail: string;
  content: string[];
  headerImage?: string;
  relatedGame?: string;
}

// Publish only real, reviewed development updates.
export const devlogPosts: DevlogPost[] = [];
export const allTags = ['Art', 'Engineering', 'Design', 'Audio', 'Community'] as const;
export function getPostBySlug(slug: string): DevlogPost | undefined {
  return devlogPosts.find((post) => post.slug === slug);
}

import { gameWebsiteUrl } from '@/lib/site';

export interface Game {
  slug: string;
  title: string;
  tagline: string;
  status: 'Released' | 'In Development' | 'Early Development' | 'Concept' | 'Prototype' | 'Planning';
  year: string;
  genre: string[];
  platforms: string[];
  synopsis: string[];
  heroImage: string;
  screenshots: string[];
  websiteUrl: string;
  steamUrl?: string;
  trailerUrl?: string;
  media: { src: string; alt: string; caption: string; kind: 'artwork' | 'gameplay' }[];
}

export const games: Game[] = [{
  slug: 'reverie-of-fear',
  title: 'Reverie of Fear',
  tagline: 'One night. An unstoppable Slasher. Survive together.',
  status: 'In Development',
  year: '',
  genre: ['Cooperative', 'Horror', 'Deck-building'],
  platforms: [],
  synopsis: [
    "Face an unstoppable Slasher alone or with friends. Play as familiar '80s survivor archetypes, build your deck, and work together to survive an escalating night of horror.",
    'A cooperative horror deck-builder for 1–5 players. No one plays the monster: the Slasher runs itself, keeping every survivor on edge.',
  ],
  heroImage: '/images/reverie/hero.png',
  screenshots: [],
  websiteUrl: gameWebsiteUrl,
  media: [
    { src: '/images/reverie/jock.png', alt: 'The Jock holding a baseball bat beneath a red, lightning-filled sky', caption: 'The Jock · Character artwork', kind: 'artwork' },
    { src: '/images/reverie/final-girl.png', alt: 'The Final Girl searching a dark street with a flashlight', caption: 'The Final Girl · Character artwork', kind: 'artwork' },
    { src: '/images/reverie/night.png', alt: 'A survivor surrounded by shadowy figures on a rain-soaked street', caption: 'A night in Reverie · Game artwork', kind: 'artwork' },
  ],
}];

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug);
}

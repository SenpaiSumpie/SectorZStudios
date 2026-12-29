import type { Band } from '@/components/brand/spectrum';
import { gameWebsiteUrl } from '@/lib/site';

export interface Media {
  src: string;
  /** Short silent loop shown over the picture. The picture stays for reduced motion. */
  video?: string;
  alt: string;
  caption?: string;
  /** Wide items take the full row, the rest share one. */
  wide?: boolean;
  position?: string;
  /** Upright picture. */
  tall?: boolean;
  /** Show every edge, with no slow drift. For screens with an interface. */
  whole?: boolean;
}

export interface Game {
  slug: string;
  title: string;
  band: Band;
  /** One line, used on cards. */
  tagline: string;
  description: string;
  synopsis: string;
  status: string;
  facts: { name: string; value: string }[];
  logo: { src: string; width: number; height: number; size: 'wide' | 'block' };
  hero: Media;
  panel: Media;
  /** The game being played, never artwork. */
  gameplay: Media;
  featuresHeading: string;
  features: { title: string; text: string }[];
  cast?: { heading: string; folder: string; names: [file: string, name: string][] };
  galleryHeading: string;
  gallery: Media[];
  websiteUrl?: string;
  credit?: string;
  socialImage: { url: string; width: number; height: number; type: string; alt: string };
}

const social = (slug: string, title: string, height = 630) => ({
  url: `/images/${slug}/social.jpg`, width: 1200, height, type: 'image/jpeg', alt: title,
});

export const games: Game[] = [
  {
    slug: 'reverie-of-fear',
    title: 'Reverie of Fear',
    band: 'reverie',
    tagline: 'Co-op horror deck-builder',
    description: "A cooperative horror deck-builder for 1–5 players, inspired by '80s slashers. No one plays the monster: the Slasher runs itself.",
    synopsis: "Face an unstoppable Slasher alone or with friends. Play as familiar '80s survivor archetypes, build your deck, and work together to survive an escalating night of horror.",
    status: 'In development',
    facts: [
      { name: 'Players', value: '1–5, co-op' },
      { name: 'Genre', value: 'Horror deck-builder' },
      { name: 'Status', value: 'In development' },
    ],
    logo: { src: '/images/reverie/title.png', width: 1530, height: 277, size: 'wide' },
    hero: { src: '/images/reverie/hero.jpg', video: '/videos/reverie-hero.mp4', alt: 'A lone survivor on a rain-soaked street beneath a teal sky and red streetlights' },
    panel: { src: '/images/reverie/panel.jpg', video: '/videos/reverie-panel.mp4', alt: '' },
    gameplay: { whole: true, src: '/images/reverie/gameplay.jpg', alt: 'Two survivors at a dark lakeside campfire, with a hand of cards along the bottom of the screen', caption: 'Gameplay, still in development' },
    featuresHeading: 'Your part in the horror',
    features: [
      { title: 'Find your role', text: "Step into an '80s slasher archetype and work together to keep your fellow survivors alive." },
      { title: 'Make every card count', text: 'Build your deck and weigh your next move. The cards in your hand fuel your actions, making every decision part of the fight to survive.' },
      { title: 'Stay one step ahead', text: 'An automated Slasher keeps the pressure on as the night escalates. No one plays the monster. Everyone faces the same nightmare.' },
    ],
    cast: {
      heading: 'Who makes it to morning?',
      folder: '/images/reverie',
      names: [['jock', 'The Jock'], ['nerd', 'The Nerd'], ['popular', 'The Popular'], ['final-girl', 'The Final Girl'], ['class-clown', 'The Class Clown']],
    },
    galleryHeading: 'The world of Reverie',
    gallery: [
      { src: '/images/reverie/survivors.jpg', alt: 'Five survivors standing together under a yellow streetlight in the rain', caption: 'Artwork', wide: true, position: '50% 30%' },
      { tall: true, src: '/images/reverie/slasher.jpg', alt: 'A masked figure in a long coat holding a red blade', caption: 'Artwork' },
      { tall: true, src: '/images/reverie/saving-friend.jpg', alt: 'A survivor pulling a fallen friend to safety in the rain', caption: 'Artwork' },
      { src: '/images/reverie/video-store.jpg', alt: 'An empty video store at dusk with tapes scattered across the floor', caption: 'Artwork', wide: true },
    ],
    websiteUrl: gameWebsiteUrl,
    socialImage: social('reverie', 'Reverie of Fear promotional artwork', 673),
  },
  {
    slug: 'star-sluggers',
    title: 'Star Sluggers',
    band: 'starSluggers',
    tagline: 'Arcade baseball with jet skis',
    description: 'Arcade baseball where the outfield might be an ocean, and the shortstop might be an octopus. Coming to Steam.',
    synopsis: 'Arcade baseball where the outfield might be an ocean, and the shortstop might be an octopus. Every ballpark has its own rules, and every star has a swing nobody else can do.',
    status: 'Coming to Steam',
    facts: [
      { name: 'Players', value: 'Up to 4 on a couch, or online' },
      { name: 'Genre', value: 'Arcade baseball' },
      { name: 'Status', value: 'Coming to Steam' },
    ],
    logo: { src: '/images/star-sluggers/logo.webp', width: 1000, height: 595, size: 'block' },
    hero: { src: '/images/star-sluggers/hero.jpg', video: '/videos/star-sluggers-hero.mp4', alt: 'An outfielder on a jet ski leaps for a fly ball at a beach ballpark' },
    panel: { src: '/images/star-sluggers/panel.jpg', video: '/videos/star-sluggers-panel.mp4', alt: '' },
    gameplay: { whole: true, src: '/images/star-sluggers/home_run.jpg', alt: 'A home run celebration above the waterfalls of a golf course ballpark', caption: 'Gameplay' },
    featuresHeading: 'Not your usual nine innings',
    features: [
      { title: '14 ballparks, 14 sets of rules', text: 'Play on an ice rink, inside a volcano, or on an asteroid where 900-yard homers are real. The gophers have a tee time.' },
      { title: 'A move for every star', text: 'Each star has their own Star Swing and Star Pitch. Freeze a fielder, hatch three eggs from one ball, or steer it yourself until it lands.' },
      { title: 'Play it your way', text: 'Share a couch with up to four players, go online with friends, or take on a tournament and mini games like Home Run Derby.' },
    ],
    cast: {
      heading: '24 stars, and 8 more to earn',
      folder: '/images/star-sluggers/stars',
      names: [['kip', 'Comet Kip'], ['cinder', 'Captain Cinder'], ['pip', 'Professor Pip'], ['frostbite', 'Frostbite'], ['bruno', 'Brickjaw Bruno'], ['zora', 'Zippy Zora'], ['presto', 'Presto'], ['mabel', 'Magma Mabel'], ['rook', 'Captain Rook'], ['fenn', 'Flicker Fenn'], ['sunny', 'Sunny'], ['sasha', 'Silk Sasha'], ['rocky', 'Rocky Rooster'], ['quill', 'Quill'], ['shelly', 'Turtlebraw'], ['pixel', 'Pixel'], ['grizz', 'Grizz'], ['juno', 'Dusty Juno'], ['gus', 'Gizmo Gus'], ['oskar', 'Ironclad Oskar'], ['moe', 'Moe the Mole'], ['cactus_jack', 'Cactus Jack'], ['ramsey', 'Ramsey'], ['amigo', 'Amigo']],
    },
    galleryHeading: 'Pick a ballpark',
    gallery: [
      { src: '/images/star-sluggers/parks/stardust_station.webp', alt: 'A purple baseball field on an asteroid station', caption: 'Stardust Station. The ball flies twice as far.', wide: true },
      { src: '/images/star-sluggers/parks/glacier_peak.webp', alt: 'A baseball field made of ice, ringed by snowy cabins', caption: 'Glacier Peak. The whole field is an ice rink.' },
      { src: '/images/star-sluggers/parks/haunted_hollow.webp', alt: 'A dark baseball field surrounded by crooked houses and a giant pumpkin', caption: 'Haunted Hollow. Only the ball glows.' },
      { src: '/images/star-sluggers/parks/magma_foundry.webp', alt: 'A baseball field inside a glowing volcano', caption: 'Magma Foundry. Lava takes more of the outfield every inning.' },
      { src: '/images/star-sluggers/parks/casino_heist.webp', alt: 'A baseball field inside a red and gold casino with a roulette wheel behind home plate', caption: 'Casino Heist. The crew is already at the vault.' },
      { src: '/images/star-sluggers/rocky.jpg', video: '/videos/star-sluggers-rocky.mp4', alt: 'Rocky Rooster making his entrance', caption: 'Rocky Rooster makes an entrance.' },
      { src: '/images/star-sluggers/cinder.jpg', video: '/videos/star-sluggers-cinder.mp4', alt: 'Captain Cinder, a parrot pirate, taking aim', caption: 'Captain Cinder takes aim.' },
    ],
    credit: 'Developed by Green Paint Productions. Published by Sector Z Studios.',
    socialImage: social('star-sluggers', 'Star Sluggers gameplay at a beach ballpark'),
  },
  {
    slug: 'elmetto',
    title: 'Elmetto',
    band: 'elmetto',
    tagline: 'The fantasy football roguelike',
    description: 'Elmetto is the fantasy football roguelike. Draft a team, stack upgrades, and beat a new rival every week. Coming to Steam.',
    synopsis: 'Draft a team of football players, set your lineup, and watch every play turn into points. Win the week, spend your winnings, and come back with something ridiculous.',
    status: 'Coming to Steam',
    facts: [
      { name: 'Players', value: '1' },
      { name: 'Genre', value: 'Fantasy football roguelike' },
      { name: 'Status', value: 'Coming to Steam' },
    ],
    logo: { src: '/images/elmetto/logo.webp', width: 1200, height: 687, size: 'block' },
    hero: { src: '/images/elmetto/hero.jpg', video: '/videos/elmetto-hero.mp4', alt: 'An inked running back leaping out of a torn red background with the ball under one arm' },
    panel: { src: '/images/elmetto/panel.jpg', video: '/videos/elmetto-panel.mp4', alt: '', position: '50% 14%' },
    gameplay: { whole: true, src: '/images/elmetto/score.jpg', video: '/videos/elmetto-score.mp4', alt: 'A quarterback scores fantasy points while the total climbs toward the rival team', caption: 'Gameplay, still in development' },
    featuresHeading: 'One more week',
    features: [
      { title: 'Draft your squad', text: 'Three players on offer, one pick. Build around a star quarterback or load up on receivers, then live with it.' },
      { title: 'Stack the upgrades', text: 'Rip packs, hire a coach, and find the combination that sends your score through the roof.' },
      { title: 'Survive the season', text: 'A new rival every week, and boss weeks that bend the rules. Lose too often and the run is over.' },
    ],
    galleryHeading: 'From draft day to kickoff',
    gallery: [
      { whole: true, src: '/images/elmetto/draft.jpg', alt: 'Three player cards on offer in the draft', caption: 'Pick one.', wide: true },
      { whole: true, src: '/images/elmetto/coaches.jpg', alt: 'Four coaches to choose from, each with a bonus and a drawback', caption: 'Pick your coach.' },
      { whole: true, src: '/images/elmetto/lineup.jpg', alt: 'A weekly matchup with seven starters, a bench and the projected score', caption: 'Set your lineup.' },
      { whole: true, wide: true, src: '/images/elmetto/bonus.jpg', alt: 'A diving receiver as a team bonus pushes the score to 81.3', caption: 'Start two from the same team and collect.' },
    ],
    socialImage: social('elmetto', 'Elmetto, the fantasy football roguelike'),
  },
];

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug);
}

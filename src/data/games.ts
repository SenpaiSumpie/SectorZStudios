import type { Band } from '@/components/brand/spectrum';
import { gameWebsiteUrl } from '@/lib/site';
import { parks } from './star-sluggers';

export interface Media {
  src: string;
  /** Short silent loop shown over the picture. The picture stays for reduced motion. */
  video?: string;
  alt: string;
  title?: string;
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
  /** The line under the logo on the game's own page. */
  hook: string;
  /** The homepage button. It lands on the part of the page you can play. */
  play: string;
  role: 'Developed' | 'Published';
  description: string;
  synopsis: string;
  status: string;
  facts: { name: string; value: string }[];
  logo: { src: string; width: number; height: number; size: 'wide' | 'block' };
  hero: Media;
  panel: Media;
  /** What fills the screen on the homepage. The first is always the game being played, never artwork. */
  preview: Media[];
  featuresHeading: string;
  features: { title: string; text: string }[];
  cast?: { heading: string; folder: string; names: [file: string, name: string][] };
  galleryHeading: string;
  gallery: Media[];
  websiteUrl?: string;
  /** Live places to follow this game. Check each one opens before adding it. */
  links: { name: string; href: string }[];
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
    hook: 'Nobody plays the killer. Everybody fears it.',
    play: 'Face the Slasher',
    role: 'Developed',
    description: "A cooperative horror deck-builder for 1–5 players, inspired by '80s slashers. No one plays the monster: the Slasher runs itself.",
    synopsis: "Face an unstoppable Slasher alone or with friends. Play as familiar '80s survivor archetypes, build your deck, and work together to survive an escalating night of horror.",
    status: 'In development',
    facts: [
      { name: 'Players', value: '1–5, co-op' },
      { name: 'Genre', value: 'Horror deck-builder' },
      { name: 'Developed by', value: 'Sector Z Studios' },
    ],
    logo: { src: '/images/reverie/title.png', width: 1530, height: 277, size: 'wide' },
    hero: { src: '/images/reverie/hero.jpg', video: '/videos/reverie-hero.mp4', alt: 'A lone survivor on a rain-soaked street beneath a teal sky and red streetlights' },
    panel: { src: '/images/reverie/panel.jpg', video: '/videos/reverie-panel.mp4', alt: '' },
    preview: [
      { whole: true, src: '/images/reverie/gameplay.jpg', alt: 'Two survivors at a dark lakeside campfire, with a hand of cards along the bottom of the screen', caption: 'Gameplay, still in development' },
      { src: '/images/reverie/lake.jpg', alt: 'Two survivors holding each other at the edge of a dark lake', caption: 'Artwork' },
      { src: '/images/reverie/hook.jpg', alt: 'A rusted hook hanging beside a cabin door as a survivor looks in', caption: 'Artwork' },
      { src: '/images/reverie/tapes.jpg', alt: 'A camcorder pointed at a shelf of horror tapes, one of them glowing red', caption: 'Artwork' },
    ],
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
      { src: '/images/reverie/video-store.jpg', alt: 'An empty video store at dusk with tapes scattered across the floor', caption: 'Artwork' },
      { src: '/images/reverie/lake-man.jpg', alt: 'A drowned man face down in a lake lit by dock lights', caption: 'Artwork' },
      { whole: true, src: '/images/reverie/gameplay.jpg', alt: 'Two survivors at a dark lakeside campfire, with a hand of cards along the bottom of the screen', caption: 'Gameplay, still in development' },
      { src: '/images/reverie/dock.jpg', alt: 'A boot smashing through the boards of a dock', caption: 'Artwork' },
      { src: '/images/reverie/hook.jpg', alt: 'A rusted hook hanging beside a cabin door as a survivor looks in', caption: 'Artwork' },
      { src: '/images/reverie/survivors.jpg', alt: 'Five survivors standing together under a yellow streetlight in the rain', caption: 'Artwork', position: '50% 30%' },
    ],
    websiteUrl: gameWebsiteUrl,
    links: [{ name: 'Website', href: gameWebsiteUrl }],
    socialImage: social('reverie', 'Reverie of Fear promotional artwork', 673),
  },
  {
    slug: 'star-sluggers',
    title: 'Star Sluggers',
    band: 'starSluggers',
    tagline: 'Arcade baseball',
    hook: 'Arcade baseball with jet skis.',
    play: 'Meet the stars',
    role: 'Published',
    description: 'Arcade baseball where the outfield might be an ocean, and the shortstop might be an octopus. Coming to Steam.',
    synopsis: 'Arcade baseball where the outfield might be an ocean, and the shortstop might be an octopus. Every ballpark has its own rules, and every star has a swing nobody else can do.',
    status: 'Coming to Steam',
    facts: [
      { name: 'Players', value: 'Up to 4 on a couch, or online' },
      { name: 'Developed by', value: 'Green Paint Productions' },
      { name: 'Published by', value: 'Sector Z Studios' },
    ],
    logo: { src: '/images/star-sluggers/logo.webp', width: 1000, height: 595, size: 'block' },
    hero: { src: '/images/star-sluggers/hero.jpg', video: '/videos/star-sluggers-hero.mp4', alt: 'An outfielder on a jet ski leaps for a fly ball at a beach ballpark' },
    panel: { src: '/images/star-sluggers/panel.jpg', video: '/videos/star-sluggers-panel.mp4', alt: '' },
    preview: [
      { whole: true, src: '/images/star-sluggers/home_run.jpg', alt: 'A home run celebration above the waterfalls of a golf course ballpark', caption: 'Gameplay' },
      ...parks.filter(({ title }) => ['Stardust Station', 'Glacier Peak', 'Casino Heist'].includes(title!)),
    ],
    featuresHeading: 'Bring a friend, or three',
    features: [
      { title: 'One couch', text: 'Up to four players on one screen. Face off, or share a team and split the jobs.' },
      { title: 'Or two couches', text: 'Invite your friends and play online.' },
      { title: 'A cup to win', text: 'A knockout tournament for four or eight teams, with friends or the computer in any seat.' },
      { title: 'Mini games', text: 'Home Run Derby, Target Smash, Pitcher\'s Gauntlet, Glove Work and Base Dash.' },
    ],
    galleryHeading: 'Play ball',
    gallery: [
      { whole: true, src: '/images/star-sluggers/home_run.jpg', alt: 'A home run celebration above the waterfalls of a golf course ballpark', caption: 'Gone.' },
      { src: '/images/star-sluggers/hero.jpg', video: '/videos/star-sluggers-hero.mp4', alt: 'An outfielder on a jet ski leaps for a fly ball at a beach ballpark', caption: 'A jet ski makes the catch.' },
      { whole: true, src: '/images/star-sluggers/couch.jpg', alt: 'The couch versus screen, with four controllers split between two teams', caption: 'Four players, two teams, one couch.' },
      { src: '/images/star-sluggers/frostbite.jpg', video: '/videos/star-sluggers-frostbite.mp4', alt: 'Frostbite the yeti making his entrance', caption: 'Frostbite makes an entrance.' },
    ],
    links: [{ name: 'Discord', href: 'https://discord.gg/APmqta8nAQ' }, { name: 'YouTube', href: 'https://www.youtube.com/@StarSluggers' }],
    socialImage: social('star-sluggers', 'Star Sluggers gameplay at a beach ballpark'),
  },
  {
    slug: 'elmetto',
    title: 'Elmetto',
    band: 'elmetto',
    tagline: 'Fantasy football roguelike',
    hook: 'Draft a team. Break the league.',
    play: 'Break the scoreboard',
    role: 'Developed',
    description: 'Elmetto is the fantasy football roguelike. Draft a team, stack upgrades, and beat a new rival every week. Coming to Steam.',
    synopsis: 'Draft a team of football players, set your lineup, and watch every play turn into points. Win the week, spend your winnings, and come back with something ridiculous.',
    status: 'Coming to Steam',
    facts: [
      { name: 'Players', value: '1' },
      { name: 'Genre', value: 'Fantasy football roguelike' },
      { name: 'Developed by', value: 'Sector Z Studios' },
    ],
    logo: { src: '/images/elmetto/logo.webp', width: 1200, height: 687, size: 'block' },
    hero: { src: '/images/elmetto/hero.jpg', video: '/videos/elmetto-hero.mp4', alt: 'An inked running back leaping out of a torn red background with the ball under one arm' },
    panel: { src: '/images/elmetto/panel.jpg', video: '/videos/elmetto-panel.mp4', alt: '', position: '50% 14%' },
    preview: [
      { whole: true, src: '/images/elmetto/score.jpg', video: '/videos/elmetto-score.mp4', alt: 'A quarterback scores fantasy points while the total climbs toward the rival team', caption: 'Gameplay, still in development' },
      { whole: true, src: '/images/elmetto/draft.jpg', alt: 'Three player cards on offer in the draft', caption: 'Pick one of three.' },
      { whole: true, src: '/images/elmetto/shop.jpg', alt: 'The shop between weeks, with players, upgrades, packs and a perk for sale', caption: 'Spend your winnings.' },
      { whole: true, src: '/images/elmetto/bonus.jpg', alt: 'A diving receiver as a team bonus pushes the score to 81.3', caption: 'Start two from the same team and collect.' },
    ],
    featuresHeading: 'One more week',
    features: [
      { title: 'Draft your squad', text: 'Three players on offer, one pick. Build around a star quarterback or load up on receivers, then live with it.' },
      { title: 'Stack the upgrades', text: 'Rip packs, hire a coach, and find the combination that sends your score through the roof.' },
      { title: 'Survive the season', text: 'A new rival every week, and boss weeks that bend the rules. Lose too often and the run is over.' },
    ],
    galleryHeading: 'From draft day to kickoff',
    gallery: [
      { whole: true, src: '/images/elmetto/draft.jpg', alt: 'Three player cards on offer in the draft', caption: 'Pick one of three.' },
      { whole: true, src: '/images/elmetto/coaches.jpg', alt: 'Four coaches to choose from, each with a bonus and a drawback', caption: 'Pick your coach.' },
      { whole: true, src: '/images/elmetto/lineup.jpg', alt: 'A weekly matchup with seven starters, a bench and the projected score', caption: 'Set your lineup.' },
      { whole: true, src: '/images/elmetto/score.jpg', video: '/videos/elmetto-score.mp4', alt: 'A quarterback scores fantasy points while the total climbs toward the rival team', caption: 'Watch it add up.' },
      { whole: true, src: '/images/elmetto/results.jpg', alt: 'A 97.4 to 81.3 loss to the Iron Wolves', caption: 'Lose by 16.' },
      { whole: true, src: '/images/elmetto/shop.jpg', alt: 'The shop between weeks, with players, upgrades, packs and a perk for sale', caption: 'Go shopping about it.' },
    ],
    links: [],
    socialImage: social('elmetto', 'Elmetto, the fantasy football roguelike'),
  },
];

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug);
}

// Five real cards, one from each archetype, and what The Angler can turn over in reply.
// Card text and numbers come from the game. `reply` tells what those two cards do together.
export interface EncounterCard {
  id: string; name: string; role: string; color: string; cost: number; kind: string; text: string;
  slasher: { name: string; move: number; effect: string; flavor: string };
  reply: string;
  /** The survivor's own pools in the game, and what this exchange does to them. */
  vitals: { health: number; sanity: number; sanityNow?: number; heal?: number; lose?: 'health' | 'sanity' };
}

export const encounter: EncounterCard[] = [
  {
    id: 'jock-tackle', name: 'Tackle', role: 'The Jock', color: '#ff4058', cost: 1, kind: 'Event',
    text: 'Push the Slasher one Location away. Deal 1 damage to the Slasher.',
    slasher: { name: 'Relentless', move: 3, effect: '1 damage', flavor: 'It does not tire. It does not stop.' },
    reply: 'You knock him back one location. His card lets him move three. He is on you again, and you take 1 damage.',
    vitals: { health: 8, sanity: 4, lose: 'health' },
  },
  {
    id: 'nerd-rigged-alarm', name: 'Rigged Alarm', role: 'The Nerd', color: '#2f9bff', cost: 2, kind: 'Asset',
    text: 'Place on a Location. When the Slasher enters that Location, all survivors there draw 1 card.',
    slasher: { name: 'Stalking Tread', move: 2, effect: '1 damage', flavor: 'Wet footprints on dry boards.' },
    reply: 'The cans rattle as he walks in, and everyone there draws a card. He still gets his swing: 1 damage.',
    vitals: { health: 4, sanity: 8, lose: 'health' },
  },
  {
    id: 'popular-pep-talk', name: 'Pep Talk', role: 'The Popular', color: '#b26bff', cost: 3, kind: 'Skill',
    text: 'All survivors at your Location restore 2 Sanity.',
    slasher: { name: 'Chill Current', move: 2, effect: '1 Sanity damage', flavor: 'The cold gets into your thoughts first.' },
    reply: 'Everyone around you gets 2 Sanity back. Then the cold rolls in and takes 1 of yours away again.',
    vitals: { health: 5, sanity: 7, sanityNow: 4, heal: 2, lose: 'sanity' },
  },
  {
    id: 'final-girl-vanish', name: 'Vanish', role: 'The Final Girl', color: '#ffcf33', cost: 0, kind: 'Event',
    text: 'Become Hidden until end of round. While Bloodied: also move to an adjacent Location.',
    slasher: { name: 'Patient Ambush', move: 0, effect: '3 damage', flavor: 'It was already there. It was always there.' },
    reply: 'He was waiting for you with 3 damage. He can\'t target someone who is Hidden. Your friends are another story.',
    vitals: { health: 6, sanity: 6 },
  },
  {
    id: 'class-clown-hey-ugly', name: 'Hey, Ugly!', role: 'The Class Clown', color: '#3ddc4e', cost: 0, kind: 'Event',
    text: 'Force the Slasher to target you for its next activation.',
    slasher: { name: 'Hook and Drag', move: 2, effect: 'Dragged to the nearest water', flavor: 'The barb bites deep, and the water calls.' },
    reply: 'He was after your friend. Now he is after you, and his hook drags you toward the lake.',
    vitals: { health: 6, sanity: 6 },
  },
];

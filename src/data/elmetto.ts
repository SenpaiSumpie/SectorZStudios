// Elmetto's own scoring, from the game's rules: a catch is 1, ten receiving yards are 1, a receiving
// touchdown is 6. A row is Points × Mult. Upgrades add points first, then Mult, then multiply Mult.
export const catchers = [
  { name: 'Receiver one', catches: 9, yards: 142, touchdowns: 2 },
  { name: 'Receiver two', catches: 6, yards: 58, touchdowns: 0 },
].map((p) => ({ ...p, points: p.catches + p.yards / 10 + p.touchdowns * 6 }));

const sum = (key: 'catches' | 'yards' | 'touchdowns' | 'points') => catchers.reduce((n, p) => n + p[key], 0);
export const base = sum('points');

/** The rival from the game's own week 1, as shown in the screenshots on this site. */
export const rival = { name: 'Iron Wolves', logo: '/images/elmetto/iron-wolves.webp', score: 97.4 };

type Kind = 'points' | 'mult' | 'times';
interface Upgrade { id: string; name: string; text: string; color: string; kind: Kind; value: number; gain: string }

const upgrade = (id: string, name: string, text: string, color: string, kind: Kind, value: number): Upgrade => ({
  id, name, text, color, kind, value,
  gain: kind === 'points' ? `+${value}` : kind === 'mult' ? `+${value.toFixed(1)} Mult` : `×${value} Mult`,
});

/** In firing order. A run starts with room for five. */
export const upgrades: Upgrade[] = [
  upgrade('ppr-machine', 'PPR Machine', '+1 point per catch', '#ff3b8d', 'points', sum('catches')),
  upgrade('deep-threat', 'Deep Threat', '+0.2 Mult per 90 receiving yards', '#2ba0ff', 'mult', 0.2 * Math.floor(sum('yards') / 90)),
  upgrade('red-zone', 'Red Zone', '+0.2 Mult per touchdown', '#f03038', 'mult', 0.2 * sum('touchdowns')),
  upgrade('hall-of-famer', 'Hall of Famer', '×1.5 Mult if your top scorer has 30 or more', '#ffc21a', 'times', 1.5),
  upgrade('closer', 'Closer', '×1.4 Mult on your best row, last in the rack', '#f03038', 'times', 1.4),
];

/** The running score after each held upgrade. */
export function applied(held: string[]) {
  let points = base, mult = 1;
  return upgrades.filter((u) => held.includes(u.id)).map((u) => {
    if (u.kind === 'points') points += u.value;
    else if (u.kind === 'mult') mult += u.value;
    else mult *= u.value;
    return { id: u.id, points, mult };
  });
}

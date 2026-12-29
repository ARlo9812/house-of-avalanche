// Rival skips with readable intent: draw, guard, or takeout, chosen from
// who holds shot stone. Ladder level tightens their error.
import { HOUSE } from './physics.js';
export const RIVALS = [
  { name: 'MIRA THE QUIET', err: 46, color: '#e8b13c' },
  { name: 'OLD TOMAS', err: 34, color: '#e07b39' },
  { name: 'THE CARTOGRAPHER', err: 24, color: '#c94f6d' },
  { name: 'AVALANCHE QUEEN', err: 14, color: '#9b5de5' },
];
export function planThrow(stones, level, rng) {
  const inHouse = stones.filter(s => s.live && Math.hypot(s.x - HOUSE.x, s.y - HOUSE.y) < HOUSE.r)
    .sort((a, b) => Math.hypot(a.x - HOUSE.x, a.y - HOUSE.y) - Math.hypot(b.x - HOUSE.x, b.y - HOUSE.y));
  const shot = inHouse[0];
  let intent, tx, ty, power;
  if (shot && shot.team === 'you') { intent = 'TAKEOUT — smash your shot stone'; tx = shot.x; ty = shot.y; power = 0.86; }
  else if (shot && shot.team === 'rival') { intent = 'GUARD — wall off the button'; tx = HOUSE.x - 235; ty = HOUSE.y + (rng() - .5) * 70; power = 0.52; }
  else { intent = 'DRAW — creep onto the button'; tx = HOUSE.x + (rng() - .5) * 50; ty = HOUSE.y + (rng() - .5) * 50; power = 0.66; }
  const err = RIVALS[level].err;
  return { intent, tx: tx + (rng() - .5) * err, ty: ty + (rng() - .5) * err * .7, power: power + (rng() - .5) * .07 };
}

import { HOUSE, HACK, stepStones, moving, scoreEnd } from './physics.js';
import { RIVALS, planThrow } from './ai.js';
import { draw } from './render.js';

const cv = document.getElementById('game'), c = cv.getContext('2d');
const params = new URLSearchParams(location.search);
let seed = Number(params.get('seed') || 7);
const rng = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;

const g = {
  time: 0, stones: [], cracks: [], phase: 'aim', end: 1, score: { you: 0, rival: 0 },
  left: { you: 8, rival: 8 }, hammer: 'you', turn: 'rival', aimY: HOUSE.y, spin: 1,
  power: 0, sweeping: false, banner: '', tilt: { x: 0, y: 0 }, tiltDeg: 0, tiltAngle: 0,
  level: Math.min(3, Math.max(0, Number(params.get('rival') || 0))), rivalName: '',
};
g.rivalName = RIVALS[g.level].name;
let bannerUntil = 0, aiAt = 0, chargeDir = 1;

function banner(text, ms = 2600) { g.banner = text; bannerUntil = performance.now() + ms; }
function addCrack(x, y, imp) {
  const branches = [];
  const n = 5 + Math.floor(imp / 40);
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2 + rng() * .6, segs = [];
    let a = a0;
    for (let s = 0; s < 4; s++) { segs.push({ a, l: 22 + rng() * 46 * (imp / 120) }); a += (rng() - .5) * .7; }
    branches.push(segs);
  }
  g.cracks.push({ x, y, branches });
  // The lake tips toward the impact: tilt gravity grows with every smash.
  const dx = (x - HOUSE.x) / HOUSE.r, dy = (y - HOUSE.y) / HOUSE.r;
  g.tilt.x += dx * imp * .10; g.tilt.y += dy * imp * .10 + imp * .012;
  const mag = Math.hypot(g.tilt.x, g.tilt.y), cap = 34;
  if (mag > cap) { g.tilt.x *= cap / mag; g.tilt.y *= cap / mag; }
  g.tiltDeg = Math.hypot(g.tilt.x, g.tilt.y) / cap * 12;
  g.tiltAngle = Math.atan2(g.tilt.y, g.tilt.x);
  if (imp > 150) banner('CRACK! THE LAKE TILTS — THE WHOLE PACK SLIDES');
}
function throwStone(team, tx, ty, power, spin, hero = false) {
  const dx = tx - HACK.x, dy = ty - HACK.y, d = Math.hypot(dx, dy);
  const speed = 250 + power * 430;
  const s = { x: HACK.x, y: HACK.y, vx: dx / d * speed, vy: dy / d * speed, team, spin, live: true, angle: 0, trail: [], hero, swept: team === 'you' };
  g.stones.push(s); g.left[team]--; g.phase = 'slide';
  return s;
}
function nextTurn() {
  const sc = scoreEnd(g.stones);
  g.stones.forEach(s => s.shot = s === sc.shot);
  if (g.left.you === 0 && g.left.rival === 0) return endEnd(sc);
  // Hammer team throws last: alternate, non-hammer starts the end.
  g.turn = g.turn === 'you' ? 'rival' : 'you';
  if (g.left[g.turn] === 0) g.turn = g.turn === 'you' ? 'rival' : 'you';
  if (g.turn === 'rival') { g.phase = 'ai'; aiAt = performance.now() + 900; }
  else { g.phase = 'aim'; banner('YOUR STONE — RIDE THE TILT'); }
}
function endEnd(sc) {
  if (sc.team) { g.score[sc.team] += sc.points; g.hammer = sc.team === 'you' ? 'rival' : 'you'; }
  if (g.end >= 4) {
    g.phase = 'over';
    banner(g.score.you > g.score.rival ? `YOU WIN ${g.score.you}–${g.score.rival} — THE LAKE BOWS TO YOU`
      : g.score.you < g.score.rival ? `${g.rivalName} WINS ${g.score.rival}–${g.score.you} — REMATCH? PRESS R`
      : 'TIED ON A TILTING LAKE — PRESS R', 999999);
    return;
  }
  banner(sc.team ? `END ${g.end}: ${sc.team === 'you' ? 'YOU' : g.rivalName} +${sc.points}` : `END ${g.end}: BLANK — THE ICE KEEPS ITS SECRET`, 3400);
  g.phase = 'between'; aiAt = performance.now() + 3400;
}
function startEnd() {
  g.stones = []; g.cracks = []; g.tilt = { x: 0, y: 0 }; g.tiltDeg = 0;
  g.left = { you: 8, rival: 8 }; g.end++;
  g.turn = g.hammer === 'you' ? 'rival' : 'you';
  g.turn = g.turn === 'you' ? 'rival' : 'you'; // nextTurn flips to starter
  nextTurn();
}
// Hero preset: mid-end, house packed with 15 stones, your last stone
// sliding in big in the foreground, lake already cracked and tilting.
function heroScene() {
  g.end = 3; g.score = { you: 4, rival: 3 }; g.hammer = 'you';
  g.left = { you: 0, rival: 1 }; g.rivalName = RIVALS[3].name;
  const spots = [
    ['rival', 0, -6], ['you', 52, 30], ['rival', -58, 42], ['you', 96, -52], ['rival', -104, -64],
    ['you', 128, 66], ['rival', -140, 30], ['you', 30, -118], ['rival', -34, 128], ['you', 158, -18],
    ['rival', -166, -96], ['you', 74, 128], ['rival', 150, 118], ['you', -128, 116], ['rival', -300, -30], ['you', -262, 96],
  ];
  for (const [team, dx, dy] of spots)
    g.stones.push({ x: HOUSE.x + dx, y: HOUSE.y + dy, vx: 0, vy: 0, team, spin: 0, live: true, angle: rng() * 3, trail: [] });
  const hero = { x: 360, y: 512, vx: 210, vy: -46, team: 'you', spin: 1, live: true, angle: .4, hero: true, swept: true,
    trail: Array.from({ length: 26 }, (_, i) => ({ x: 360 - i * 12, y: 512 + i * 3 })) };
  g.stones.push(hero);
  g.cracks = [];
  for (const [x, y, imp] of [[HOUSE.x - 40, HOUSE.y + 30, 150], [HOUSE.x + 90, HOUSE.y - 70, 120], [HOUSE.x - 170, HOUSE.y - 20, 100]]) addCrack(x, y, imp);
  g.tiltDeg = 7.4; g.tilt = { x: 15, y: 17 };
  g.phase = 'slide'; g.sweeping = true;
  banner('LAST STONE — THE HOUSE IS CRACKING, THE PACK IS SLIDING', 999999);
  const sc = scoreEnd(g.stones); g.stones.forEach(s => s.shot = s === sc.shot);
}
function ladderScene() {
  heroScene(); g.phase = 'over';
  banner('RIVAL LADDER: MIRA → TOMAS → CARTOGRAPHER → AVALANCHE QUEEN', 999999);
}

const shot = params.get('shot');
if (shot === 'hero') heroScene();
else if (shot === 'ladder') ladderScene();
else { g.turn = 'you'; nextTurn(); banner(`${g.rivalName} OPENS — WATCH THE ICE`, 3000); }

let mouse = { x: 900, y: HOUSE.y };
cv.addEventListener('mousemove', e => { const r = cv.getBoundingClientRect(); mouse = { x: (e.clientX - r.left) / r.width * 1280, y: (e.clientY - r.top) / r.height * 720 }; g.aimY = Math.max(150, Math.min(634, mouse.y)); });
cv.addEventListener('mousedown', () => { if (g.phase === 'aim') { g.phase = 'charge'; g.power = 0; chargeDir = 1; } });
addEventListener('mouseup', () => {
  if (g.phase === 'charge') throwStone('you', HOUSE.x, g.aimY, Math.max(.18, g.power), g.spin);
});
addEventListener('keydown', e => {
  if (e.code === 'Space') { g.sweeping = true; e.preventDefault(); }
  if (e.key === 'a' || e.key === 'A') g.spin = -1;
  if (e.key === 'd' || e.key === 'D') g.spin = 1;
  if (e.key >= '1' && e.key <= '4') { g.level = Number(e.key) - 1; g.rivalName = RIVALS[g.level].name; banner(`RIVAL: ${g.rivalName}`); }
  if (e.key === 'r' || e.key === 'R') location.search = `?rival=${g.level}`;
});
addEventListener('keyup', e => { if (e.code === 'Space') g.sweeping = false; });

let last = performance.now();
function frame(now) {
  const dt = Math.min(.033, (now - last) / 1000); last = now; g.time = now;
  if (g.banner && now > bannerUntil) g.banner = '';
  if (g.phase === 'charge') { g.power += chargeDir * dt * .85; if (g.power > 1) { g.power = 1; chargeDir = -1; } if (g.power < 0) { g.power = 0; chargeDir = 1; } }
  if (g.phase === 'ai' && now > aiAt) {
    const plan = planThrow(g.stones, g.level, rng);
    banner(`${g.rivalName}: ${plan.intent}`);
    throwStone('rival', plan.tx, plan.ty, plan.power, rng() > .5 ? 1 : -1);
  }
  if (g.phase === 'between' && now > aiAt) startEnd();
  if (!shot && (g.phase === 'slide' || g.stones.some(s => s.live && Math.hypot(s.vx, s.vy) > 7))) {
    stepStones(g.stones, dt, g.tilt, g.sweeping, addCrack);
    if (g.phase === 'slide' && !moving(g.stones)) nextTurn();
  }
  draw(c, g);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__game = g; // for play-tests

// Cinematic night final on a cracking frozen lake: floodlit dark ice,
// glowing house rings, granite stones with real handles, flying ice shards,
// an avalanche snow wave, and the whole slab visibly tilting under the pack.
import { HOUSE, HACK, STONE_R } from './physics.js';
const YOU = '#22d3ee', RIVAL = '#fb923c';
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const rnd = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

export function draw(c, g) {
  const W = 1280, H = 720, t = g.time;
  // storm sky + aurora + mountain silhouette
  const sky = c.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#020617'); sky.addColorStop(.45, '#0b2239'); sky.addColorStop(1, '#071626');
  c.fillStyle = sky; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 130; i++) { c.fillStyle = `rgba(255,255,255,${.2 + rnd(i) * .7})`; c.fillRect(rnd(i + 9) * W, rnd(i + 40) * 120, 2, 2); }
  for (let b = 0; b < 3; b++) {
    c.beginPath();
    for (let x = 0; x <= W; x += 14) { const y = 26 + b * 20 + Math.sin(x / 150 + b * 2.1 + t / 1400) * 18; x ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.strokeStyle = `rgba(${52 + b * 40},255,190,${.20 - b * .05})`; c.lineWidth = 16 - b * 4; c.lineCap = 'round'; c.stroke();
  }
  c.fillStyle = '#0a1c2e'; c.beginPath(); c.moveTo(0, 128);
  for (let i = 0; i <= 16; i++) c.lineTo(i * 80, 128 - (30 + rnd(i + 3) * 62));
  c.lineTo(W, 128); c.closePath(); c.fill();
  c.fillStyle = 'rgba(226,242,255,.85)';
  for (let i = 0; i < 16; i++) { const x = i * 80 + 40, y = 128 - (30 + rnd(i + 3) * 62); c.beginPath(); c.moveTo(x - 13, y + 16); c.lineTo(x, y); c.lineTo(x + 13, y + 16); c.lineTo(x + 4, y + 11); c.lineTo(x - 4, y + 15); c.closePath(); c.fill(); }
  // floodlight beams
  for (const fx of [70, 1210]) {
    const beam = c.createLinearGradient(fx, 90, 640, 430);
    beam.addColorStop(0, 'rgba(190,230,255,.30)'); beam.addColorStop(1, 'rgba(190,230,255,0)');
    c.fillStyle = beam; c.beginPath(); c.moveTo(fx, 86); c.lineTo(360, 470); c.lineTo(920, 470); c.closePath(); c.fill();
    c.fillStyle = '#e0f2fe'; c.beginPath(); c.arc(fx, 86, 9, 0, 7); c.fill();
    c.strokeStyle = '#334155'; c.lineWidth = 5; c.beginPath(); c.moveTo(fx, 94); c.lineTo(fx, 150); c.stroke();
  }

  // the tilting slab: whole sheet leans, far edge lifted with a dark chasm
  c.save(); c.translate(640, 420); c.rotate(-.012 - g.tiltDeg * .0022); c.translate(-640, -420);
  c.fillStyle = '#020b16'; rr(c, 6, 132, 1268, 566, 30); c.fill();
  const ice = c.createRadialGradient(HOUSE.x, HOUSE.y, 60, HOUSE.x, HOUSE.y, 760);
  ice.addColorStop(0, '#7fb6cf'); ice.addColorStop(.45, '#3d7191'); ice.addColorStop(.8, '#1d4258'); ice.addColorStop(1, '#122f42');
  rr(c, 14, 118, 1252, 566, 28); c.fillStyle = ice; c.fill();
  c.strokeStyle = 'rgba(186,230,253,.75)'; c.lineWidth = 3; c.stroke();
  // deep-ice texture: bubbles, scratches, pressure ridges
  for (let i = 0; i < 240; i++) {
    c.fillStyle = `rgba(224,242,254,${.05 + rnd(i) * .16})`;
    c.beginPath(); c.arc(30 + rnd(i + 70) * 1220, 132 + rnd(i + 130) * 536, 1 + rnd(i + 7) * 3.4, 0, 7); c.fill();
  }
  c.lineWidth = 1.6;
  for (let i = 0; i < 90; i++) {
    const x = 30 + rnd(i + 200) * 1100, y = 140 + rnd(i + 260) * 520;
    c.strokeStyle = `rgba(224,242,254,${.08 + rnd(i) * .18})`;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + 40 + rnd(i + 5) * 130, y + (rnd(i + 8) - .5) * 26); c.stroke();
  }
  // avalanche snow wave rolling in from the left shore
  for (let i = 0; i < 46; i++) {
    const x = -30 + rnd(i + 400) * 190, y = 150 + rnd(i + 460) * 520, r = 12 + rnd(i + 9) * 30;
    const puff = c.createRadialGradient(x, y - r * .3, 2, x, y, r);
    puff.addColorStop(0, 'rgba(255,255,255,.55)'); puff.addColorStop(1, 'rgba(186,220,240,0)');
    c.fillStyle = puff; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  }
  // sheet lines, glowing
  c.strokeStyle = 'rgba(186,230,253,.5)'; c.lineWidth = 3;
  for (const x of [HACK.x, HOUSE.x - HOUSE.r - 46, HOUSE.x, HOUSE.x + HOUSE.r + 46]) { c.beginPath(); c.moveTo(x, 126); c.lineTo(x, 676); c.stroke(); }
  c.beginPath(); c.moveTo(22, HOUSE.y); c.lineTo(1258, HOUSE.y); c.stroke();
  // house rings with neon rim light
  const rings = [[HOUSE.r, '#1d4ed8'], [HOUSE.r * .67, '#e8f4fa'], [HOUSE.r * .39, '#dc2626'], [HOUSE.r * .17, '#f8fafc']];
  for (const [r, col] of rings) {
    c.save(); c.shadowColor = col; c.shadowBlur = 26;
    c.beginPath(); c.arc(HOUSE.x, HOUSE.y, r, 0, 7); c.fillStyle = col; c.globalAlpha = .94; c.fill(); c.restore();
    c.beginPath(); c.arc(HOUSE.x, HOUSE.y, r, 0, 7); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3; c.stroke();
  }
  c.beginPath(); c.arc(HOUSE.x, HOUSE.y, 8, 0, 7); c.fillStyle = '#0f172a'; c.fill();
  // the great chasm splitting the house, glowing from below
  c.save(); c.shadowColor = '#38bdf8'; c.shadowBlur = 22;
  c.strokeStyle = '#e0f2fe'; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath();
  const chasm = [[452, 618], [560, 540], [618, 470], [700, 438], [768, 398], [850, 352], [928, 300], [1036, 214]];
  chasm.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  c.strokeStyle = 'rgba(56,189,248,.85)'; c.lineWidth = 13; c.globalAlpha = .35; c.stroke(); c.restore();
  // impact cracks
  for (const cr of g.cracks) {
    c.strokeStyle = 'rgba(224,242,254,.55)'; c.lineWidth = 1.7; c.lineJoin = 'round';
    for (const br of cr.branches) {
      c.beginPath(); c.moveTo(cr.x, cr.y);
      let x = cr.x, y = cr.y;
      for (const seg of br) { x += Math.cos(seg.a) * seg.l; y += Math.sin(seg.a) * seg.l; c.lineTo(x, y); }
      c.stroke();
    }
  }
  // motion trails: speed streaks behind every moving stone
  for (const s of g.stones) {
    if (!s.live) continue;
    const sp = Math.hypot(s.vx || 0, s.vy || 0);
    if (s.trail && s.trail.length > 2) {
      c.beginPath(); s.trail.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y));
      c.strokeStyle = s.team === 'you' ? 'rgba(34,211,238,.34)' : 'rgba(251,146,60,.34)';
      c.lineWidth = s.hero ? 26 : 15; c.lineCap = 'round'; c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3; c.stroke();
    }
    if (sp > 40) for (let i = 1; i <= 4; i++) {
      c.strokeStyle = `rgba(255,255,255,${.5 - i * .1})`; c.lineWidth = 3;
      c.beginPath(); c.moveTo(s.x - s.vx * i * .09, s.y - s.vy * i * .09 + (i - 2.5) * 9);
      c.lineTo(s.x - s.vx * (i * .09 + .16), s.y - s.vy * (i * .09 + .16) + (i - 2.5) * 9); c.stroke();
    }
  }
  if (g.phase === 'aim') {
    c.setLineDash([12, 10]); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(HACK.x, HACK.y);
    c.quadraticCurveTo(520, HACK.y + (g.aimY - HACK.y) * .4 + g.spin * 60, HOUSE.x, g.aimY); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.arc(HOUSE.x, g.aimY, 20, 0, 7); c.strokeStyle = '#facc15'; c.lineWidth = 4; c.stroke();
  }
  const sorted = [...g.stones].filter(s => s.live).sort((a, b) => (a.y + (a.hero ? 300 : 0)) - (b.y + (b.hero ? 300 : 0)));
  for (const s of sorted) drawStone(c, s, t);
  const active = g.stones.find(s => s.live && s.hero) || g.stones.find(s => s.live && Math.hypot(s.vx, s.vy) > 25);
  if (active) for (const side of [-1, 1])
    drawSweeper(c, active.x + (active.hero ? 78 : 46), active.y + side * (active.hero ? 62 : 56), side, t, active.team, g.sweeping, active.hero ? 1.12 : 1);
  // flying ice shards + snow spray around impacts and the hero stone
  for (let i = 0; i < 90; i++) {
    const src = i < 55 && active ? active : { x: HOUSE.x + (rnd(i) - .5) * 380, y: HOUSE.y + (rnd(i + 3) - .5) * 320 };
    const a = rnd(i + 500) * 6.28, d = 24 + rnd(i + 520) * 130;
    const x = src.x + Math.cos(a) * d, y = src.y + Math.sin(a) * d * .72 - rnd(i + 540) * 44;
    const sz = 3 + rnd(i + 560) * 9;
    c.save(); c.translate(x, y); c.rotate(a + t / 300);
    c.fillStyle = i % 3 ? 'rgba(224,242,254,.95)' : 'rgba(125,211,252,.95)';
    c.beginPath(); c.moveTo(-sz, sz * .5); c.lineTo(0, -sz); c.lineTo(sz, sz * .5); c.lineTo(0, sz * .2); c.closePath(); c.fill(); c.restore();
  }
  c.restore();
  // falling snow
  for (let i = 0; i < 150; i++) {
    const x = (rnd(i + 700) * W + t * .03 * (1 + rnd(i))) % W, y = (rnd(i + 760) * H + t * .05) % H;
    c.fillStyle = `rgba(255,255,255,${.35 + rnd(i) * .6})`; c.beginPath(); c.arc(x, y, 1.4 + rnd(i + 2) * 2.4, 0, 7); c.fill();
  }
  drawHud(c, g);
}

function drawStone(c, s, t) {
  const r = s.hero ? 56 : STONE_R + 7;
  // contact shadow + spray
  c.beginPath(); c.ellipse(s.x + 8, s.y + r * .78, r * 1.05, r * .34, 0, 0, 7); c.fillStyle = 'rgba(2,12,24,.5)'; c.fill();
  // granite body with side wall
  const side = c.createLinearGradient(s.x, s.y, s.x, s.y + r);
  side.addColorStop(0, '#64748b'); side.addColorStop(1, '#1e293b');
  c.beginPath(); c.ellipse(s.x, s.y + r * .34, r, r * .8, 0, 0, Math.PI); c.fillStyle = side; c.fill();
  const top = c.createRadialGradient(s.x - r * .4, s.y - r * .45, r * .15, s.x, s.y, r);
  top.addColorStop(0, '#cbd5e1'); top.addColorStop(.55, '#7d8b9c'); top.addColorStop(1, '#3f4c5c');
  c.beginPath(); c.ellipse(s.x, s.y, r, r * .82, 0, 0, 7); c.fillStyle = top; c.fill();
  c.strokeStyle = 'rgba(226,242,255,.9)'; c.lineWidth = 2.5; c.stroke();
  for (let i = 0; i < 26; i++) { // granite speckle
    const a = rnd(i + s.x) * 6.28, d = rnd(i + s.y) * r * .86;
    c.fillStyle = i % 2 ? 'rgba(255,255,255,.5)' : 'rgba(15,23,42,.45)';
    c.fillRect(s.x + Math.cos(a) * d, s.y + Math.sin(a) * d * .8, 2.4, 2.4);
  }
  // coloured running band + bolted handle arch
  const col = s.team === 'you' ? YOU : RIVAL;
  c.beginPath(); c.ellipse(s.x, s.y, r * .72, r * .58, 0, 0, 7); c.fillStyle = col; c.fill();
  c.beginPath(); c.ellipse(s.x, s.y, r * .72, r * .58, 0, 0, 7); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 3; c.stroke();
  c.beginPath(); c.ellipse(s.x, s.y, r * .46, r * .36, 0, 0, 7); c.fillStyle = '#e2e8f0'; c.fill();
  c.save(); c.translate(s.x, s.y); c.rotate((s.angle || 0) * .35);
  c.strokeStyle = '#111827'; c.lineWidth = r * .2; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-r * .42, r * .1); c.quadraticCurveTo(0, -r * .34, r * .42, r * .1); c.stroke();
  c.strokeStyle = '#f8fafc'; c.lineWidth = r * .07;
  c.beginPath(); c.moveTo(-r * .42, r * .04); c.quadraticCurveTo(0, -r * .38, r * .42, r * .04); c.stroke();
  c.fillStyle = '#111827';
  for (const bx of [-r * .42, r * .42]) { c.beginPath(); c.arc(bx, r * .12, r * .11, 0, 7); c.fill(); }
  c.restore();
  if (s.shot) {
    c.save(); c.shadowColor = '#facc15'; c.shadowBlur = 24;
    c.beginPath(); c.ellipse(s.x, s.y, r + 10 + Math.sin(t / 220) * 3, (r + 10) * .82, 0, 0, 7);
    c.strokeStyle = '#facc15'; c.lineWidth = 5; c.stroke(); c.restore();
  }
}

function drawSweeper(c, x, y, side, t, team, sweeping, k = 1) {
  const col = team === 'you' ? '#0891b2' : '#ea580c', dark = team === 'you' ? '#164e63' : '#7c2d12';
  const run = Math.sin(t / 70 + side * 2), bob = Math.abs(Math.sin(t / 70)) * -5 * k;
  c.save(); c.translate(x, y + bob); c.scale(k, k); c.lineCap = 'round';
  c.beginPath(); c.ellipse(0, 46, 30, 8, 0, 0, 7); c.fillStyle = 'rgba(2,12,24,.45)'; c.fill();
  // running legs with skates
  c.strokeStyle = dark; c.lineWidth = 11;
  c.beginPath(); c.moveTo(0, 8); c.lineTo(-16 + run * 13, 34); c.moveTo(0, 8); c.lineTo(18 - run * 13, 34); c.stroke();
  c.strokeStyle = '#e2e8f0'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(-26 + run * 13, 40); c.lineTo(-6 + run * 13, 40); c.moveTo(8 - run * 13, 40); c.lineTo(28 - run * 13, 40); c.stroke();
  // jacket torso leaning into the sweep
  c.strokeStyle = col; c.lineWidth = 24;
  c.beginPath(); c.moveTo(0, 10); c.lineTo(-13, -30); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(-4, -4); c.lineTo(-15, -28); c.stroke();
  // head, beanie, scarf
  c.beginPath(); c.arc(-17, -46, 13, 0, 7); c.fillStyle = '#f0c297'; c.fill();
  c.beginPath(); c.arc(-17, -51, 13.5, Math.PI * .95, Math.PI * 2.05); c.fillStyle = dark; c.fill();
  c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(-17, -63, 5, 0, 7); c.fill();
  c.strokeStyle = '#facc15'; c.lineWidth = 7;
  c.beginPath(); c.moveTo(-14, -34); c.quadraticCurveTo(8, -30 + run * 4, 24, -20 + run * 7); c.stroke();
  // arms driving the broom
  const bx = -58, by = 26 + (sweeping ? Math.sin(t / 38) * 12 : side * 5);
  c.strokeStyle = col; c.lineWidth = 10;
  c.beginPath(); c.moveTo(-12, -24); c.lineTo(-36, -2); c.moveTo(-10, -16); c.lineTo(-30, 10); c.stroke();
  c.strokeStyle = '#92400e'; c.lineWidth = 6;
  c.beginPath(); c.moveTo(-24, -8); c.lineTo(bx, by); c.stroke();
  c.strokeStyle = '#facc15'; c.lineWidth = 13;
  c.beginPath(); c.moveTo(bx - 15, by - 7); c.lineTo(bx + 15, by + 9); c.stroke();
  if (sweeping) for (let i = 0; i < 14; i++) {
    c.fillStyle = 'rgba(255,255,255,.95)';
    c.beginPath(); c.arc(bx - 22 + rnd(i + (t / 90 | 0)) * 48, by - 16 + rnd(i + 4) * 26, 2.6, 0, 7); c.fill();
  }
  c.restore();
}

function drawHud(c, g) {
  // compact scoreboard, top-left; the action owns the frame
  c.fillStyle = 'rgba(2,12,24,.82)'; rr(c, 18, 14, 430, 86, 14); c.fill();
  c.strokeStyle = 'rgba(125,211,252,.6)'; c.lineWidth = 2; c.stroke();
  c.fillStyle = '#facc15'; c.font = 'bold 31px Georgia'; c.fillText('HOUSE OF AVALANCHE', 34, 50);
  c.font = 'bold 19px Georgia';
  c.fillStyle = '#e2e8f0'; c.fillText(`END ${g.end}/4`, 34, 82);
  c.fillStyle = YOU; c.fillText(`YOU ${g.score.you}`, 132, 82);
  c.fillStyle = RIVAL; c.fillText(`${g.rivalName.split(' ').at(-1)} ${g.score.rival}`, 232, 82);
  c.fillStyle = '#facc15'; c.font = 'bold 16px Georgia';
  c.fillText(g.hammer === 'you' ? 'HAMMER: YOU' : 'HAMMER: RIVAL', 332, 82);
  // tilt gauge, top-right, as a leaning level
  c.fillStyle = 'rgba(2,12,24,.82)'; rr(c, 1022, 14, 240, 86, 14); c.fill();
  c.strokeStyle = 'rgba(125,211,252,.6)'; c.stroke();
  c.fillStyle = '#bae6fd'; c.font = 'bold 17px Georgia'; c.fillText(`LAKE TILT ${g.tiltDeg.toFixed(0)}°`, 1042, 42);
  c.save(); c.translate(1142, 70); c.rotate(-g.tiltDeg * .016);
  rr(c, -84, -8, 168, 16, 8); c.fillStyle = 'rgba(255,255,255,.16)'; c.fill();
  rr(c, -84, -8, Math.min(168, g.tiltDeg / 12 * 168), 16, 8);
  c.fillStyle = g.tiltDeg > 8 ? '#ef4444' : g.tiltDeg > 4 ? '#f59e0b' : '#22c55e'; c.fill(); c.restore();
  // small banner pill at the bottom, never over the house
  if (g.banner) {
    c.font = 'bold 22px Georgia'; const w = c.measureText(g.banner).width + 40;
    rr(c, 640 - w / 2, 664, w, 40, 20); c.fillStyle = 'rgba(2,12,24,.88)'; c.fill();
    c.strokeStyle = '#facc15'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(g.banner, 640, 692); c.textAlign = 'left';
  }
  if (g.phase === 'charge') {
    rr(c, 440, 612, 400, 24, 12); c.fillStyle = 'rgba(2,12,24,.85)'; c.fill();
    rr(c, 444, 616, 392 * g.power, 16, 8); c.fillStyle = g.power > .85 ? '#ef4444' : '#facc15'; c.fill();
    c.fillStyle = '#fff'; c.font = 'bold 16px Georgia'; c.textAlign = 'center'; c.fillText('WEIGHT', 640, 604); c.textAlign = 'left';
  }
  if (g.phase === 'aim') {
    c.fillStyle = 'rgba(2,12,24,.88)'; rr(c, 300, 656, 680, 40, 12); c.fill();
    c.fillStyle = '#e0f2fe'; c.font = '18px Georgia'; c.textAlign = 'center';
    c.fillText(`Your stone — mouse aim, hold for weight, A/D spin (${g.spin < 0 ? 'in-turn' : g.spin > 0 ? 'out-turn' : 'straight'}), SPACE sweep`, 640, 682);
    c.textAlign = 'left';
  }
}

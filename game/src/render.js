// All art is drawn in code: a frozen lake at dusk, aurora, pine shore,
// cracked tilting house, granite stones, sweepers and brush trails.
import { HOUSE, HACK, STONE_R } from './physics.js';
const YOU = '#37c8e8', RIVAL = '#f2a541';

function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
export function draw(c, g) {
  const W = 1280, H = 720;
  const sky = c.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#0a2438'); sky.addColorStop(.55, '#123a52'); sky.addColorStop(1, '#0d2c40');
  c.fillStyle = sky; c.fillRect(0, 0, W, H);
  // aurora ribbons + stars
  for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(255,255,255,${.25 + (i % 5) * .12})`; c.fillRect((i * 137) % W, (i * 53) % 90, 2, 2); }
  for (let b = 0; b < 3; b++) {
    c.beginPath();
    for (let x = 0; x <= W; x += 16) { const y = 18 + b * 16 + Math.sin(x / 180 + b * 2 + g.time / 900) * 14; x ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.strokeStyle = `rgba(${70 + b * 30},255,190,${.16 - b * .04})`; c.lineWidth = 13 - b * 3; c.stroke();
  }
  // pine shores top and bottom
  for (const baseY of [86, 706]) for (let i = 0; i < 46; i++) {
    const x = i * 29 + (i % 3) * 7, h = 34 + (i * 17) % 30, dir = baseY < 200 ? -1 : 1;
    c.fillStyle = i % 4 ? '#0e3a2e' : '#14503c';
    c.beginPath(); c.moveTo(x, baseY); c.lineTo(x + 11, baseY + dir * h); c.lineTo(x + 22, baseY); c.fill();
    c.fillStyle = 'rgba(230,245,255,.8)'; c.beginPath(); c.moveTo(x + 7, baseY + dir * h * .72); c.lineTo(x + 11, baseY + dir * h); c.lineTo(x + 15, baseY + dir * h * .72); c.fill();
  }
  for (let i = 0; i < 64; i++) { const x = 30 + i * 20, y = i % 2 ? 78 : 700;
    c.beginPath(); c.arc(x, y, 6, 0, 7); c.fillStyle = ['#e8b98d','#c98d64','#f0d0b0'][i % 3]; c.fill();
    c.fillStyle = ['#c93b3b','#2b6ea8','#e8b13c','#37c8e8'][i % 4]; c.fillRect(x - 6, y + (y < 200 ? 5 : -13), 12, 8); }
  for (let i = 0; i < 8; i++) { const x = 90 + i * 155; c.strokeStyle = '#d9e6ee'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x, 96); c.lineTo(x, 58); c.stroke();
    c.fillStyle = i % 2 ? '#37c8e8' : '#f2a541'; c.beginPath(); c.moveTo(x, 58); c.lineTo(x + 34, 66); c.lineTo(x, 74); c.fill(); }
  // lake sheet, slightly rotated by the tilt so the whole world leans
  c.save(); c.translate(640, 392); c.rotate(g.tiltAngle * .006); c.translate(-640, -392);
  const ice = c.createLinearGradient(0, 90, 0, 700);
  ice.addColorStop(0, '#cfeaf4'); ice.addColorStop(.5, '#a9d4e6'); ice.addColorStop(1, '#8fc3da');
  rr(c, 34, 96, 1212, 592, 26); c.fillStyle = ice; c.fill();
  c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 3; c.stroke();
  // ice grain streaks
  c.strokeStyle = 'rgba(255,255,255,.20)'; c.lineWidth = 2;
  for (let i = 0; i < 60; i++) { const y = 110 + (i * 41) % 560, x = 60 + (i * 97) % 900; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 90 + (i % 5) * 30, y + (i % 7) - 3); c.stroke(); }
  // sheet lines
  c.strokeStyle = 'rgba(30,90,120,.55)'; c.lineWidth = 3;
  for (const x of [HACK.x, HOUSE.x - HOUSE.r - 40, HOUSE.x, HOUSE.x + HOUSE.r + 40]) { c.beginPath(); c.moveTo(x, 104); c.lineTo(x, 680); c.stroke(); }
  c.beginPath(); c.moveTo(44, HOUSE.y); c.lineTo(1236, HOUSE.y); c.stroke();
  // house rings
  const rings = [[HOUSE.r, '#2b6ea8'], [HOUSE.r * .66, '#eef6fa'], [HOUSE.r * .38, '#c93b3b'], [HOUSE.r * .16, '#f4f8fa']];
  for (const [r, col] of rings) { c.beginPath(); c.arc(HOUSE.x, HOUSE.y, r, 0, 7); c.fillStyle = col; c.globalAlpha = .92; c.fill(); c.globalAlpha = 1; c.strokeStyle = 'rgba(10,40,60,.35)'; c.lineWidth = 2; c.stroke(); }
  c.beginPath(); c.arc(HOUSE.x, HOUSE.y, 7, 0, 7); c.fillStyle = '#123'; c.fill();
  // cracks radiating from impacts
  for (const cr of g.cracks) {
    c.strokeStyle = 'rgba(20,70,100,.55)'; c.lineWidth = 1.8;
    for (const br of cr.branches) {
      c.beginPath(); c.moveTo(cr.x, cr.y);
      let x = cr.x, y = cr.y;
      for (const seg of br) { x += Math.cos(seg.a) * seg.l; y += Math.sin(seg.a) * seg.l; c.lineTo(x, y); }
      c.stroke();
    }
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 1;
    c.beginPath(); c.arc(cr.x, cr.y, 12, 0, 7); c.stroke();
  }
  // both teams waiting on the bench shore, stone rack beside them
  for (let i = 0; i < 7; i++) {
    drawSweeper(c, 86, 190 + i * 62, i % 2 ? 1 : -1, g.time + i * 300, i % 2 ? 'rival' : 'you', false);
    drawStone(c, { x: 150, y: 190 + i * 62, team: i % 2 ? 'rival' : 'you', angle: i });
  }
  c.fillStyle = 'rgba(6,26,40,.75)'; rr(c, 40, 128, 196, 30, 8); c.fill();
  c.fillStyle = '#dff3fb'; c.font = 'bold 15px Georgia'; c.fillText('BOTH TEAMS ON ICE', 58, 148);
  // brush trails
  for (const s of g.stones) if (s.trail && s.trail.length > 2) {
    c.beginPath(); s.trail.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y));
    c.strokeStyle = s.team === 'you' ? 'rgba(30,160,200,.45)' : 'rgba(230,140,40,.45)'; c.lineWidth = 15; c.lineCap = 'round'; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.stroke();
  }
  // aim guide
  if (g.phase === 'aim') {
    c.setLineDash([10, 9]); c.strokeStyle = 'rgba(10,60,90,.8)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(HACK.x, HACK.y);
    c.quadraticCurveTo(520, HACK.y + (g.aimY - HACK.y) * .4 + g.spin * 60, HOUSE.x, g.aimY); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.arc(HOUSE.x, g.aimY, 16, 0, 7); c.strokeStyle = '#c93b3b'; c.stroke();
  }
  // stones, big foreground stone last
  const sorted = [...g.stones].filter(s => s.live).sort((a, b) => (a.hero ? 1 : 0) - (b.hero ? 1 : 0));
  for (const s of sorted) drawStone(c, s);
  // sweepers beside the sliding stone
  const active = g.stones.find(s => s.live && Math.hypot(s.vx, s.vy) > 25);
  if (active) for (const side of [-1, 1]) drawSweeper(c, active.x + 34, active.y + side * 52, side, g.time, active.team, g.sweeping);
  c.restore();
  drawHud(c, g);
}
function drawStone(c, s) {
  const r = s.hero ? 34 : STONE_R;
  c.beginPath(); c.ellipse(s.x + 5, s.y + 8, r, r * .82, 0, 0, 7); c.fillStyle = 'rgba(10,40,60,.30)'; c.fill();
  const grad = c.createRadialGradient(s.x - r * .35, s.y - r * .4, r * .2, s.x, s.y, r);
  grad.addColorStop(0, '#8d99a4'); grad.addColorStop(.6, '#5b6771'); grad.addColorStop(1, '#39434c');
  c.beginPath(); c.arc(s.x, s.y, r, 0, 7); c.fillStyle = grad; c.fill();
  c.strokeStyle = 'rgba(15,25,35,.6)'; c.lineWidth = 2; c.stroke();
  c.beginPath(); c.arc(s.x, s.y, r * .78, 0, 7); c.fillStyle = s.team === 'you' ? YOU : RIVAL; c.fill();
  c.beginPath(); c.arc(s.x, s.y, r * .78, 0, 7); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; c.stroke();
  c.save(); c.translate(s.x, s.y); c.rotate(s.angle || 0);
  rr(c, -r * .45, -r * .13, r * .9, r * .26, r * .13); c.fillStyle = '#2c353d'; c.fill();
  rr(c, -r * .45, -r * .13, r * .9, r * .1, r * .05); c.fillStyle = '#e8edf0'; c.fill(); c.restore();
  if (s.shot) { c.beginPath(); c.arc(s.x, s.y, r + 7 + Math.sin(performance.now() / 240) * 2, 0, 7); c.strokeStyle = '#ffd94d'; c.lineWidth = 4; c.stroke(); }
}
function drawSweeper(c, x, y, side, t, team, sweeping) {
  const bob = Math.sin(t / 90 + side) * 3, col = team === 'you' ? '#146b8a' : '#a85a14';
  c.strokeStyle = '#22303a'; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y + bob); c.lineTo(x - 12, y + 24); c.moveTo(x, y + bob); c.lineTo(x + 14, y + 24); c.stroke();
  c.beginPath(); c.moveTo(x, y - 22 + bob); c.lineTo(x, y + 2 + bob); c.strokeStyle = col; c.lineWidth = 10; c.stroke();
  c.beginPath(); c.arc(x, y - 32 + bob, 10, 0, 7); c.fillStyle = '#e8b98d'; c.fill();
  c.beginPath(); c.arc(x, y - 36 + bob, 10, Math.PI, 0); c.fillStyle = col; c.fill();
  // broom to the ice in front of the stone
  const bx = x - 38, by = y - side * 18 + (sweeping ? Math.sin(t / 45) * 9 : 0);
  c.strokeStyle = '#7a5230'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y - 12 + bob); c.lineTo(bx, by); c.stroke();
  c.strokeStyle = '#d9b45b'; c.lineWidth = 7; c.beginPath(); c.moveTo(bx - 8, by - 6); c.lineTo(bx + 8, by + 8); c.stroke();
  if (sweeping) { c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 6; i++) c.fillRect(bx - 14 + (i * 7 + t / 30) % 26, by - 12 + (i % 3) * 7, 3, 3); }
}
function drawHud(c, g) {
  c.fillStyle = 'rgba(6,26,40,.88)'; rr(c, 0, 0, 1280, 84, 0); c.fill();
  c.fillStyle = '#ffd94d'; c.font = 'bold 34px Georgia'; c.fillText('HOUSE OF AVALANCHE', 26, 40);
  c.fillStyle = '#bfe3f2'; c.font = '16px Georgia';
  c.fillText('the house cracks and tilts under every stone — sink your rivals, ride the tilt', 28, 66);
  c.font = 'bold 24px Georgia'; c.fillStyle = '#fff';
  c.fillText(`END ${g.end}/4`, 660, 38);
  c.fillStyle = YOU; c.fillText(`YOU ${g.score.you}`, 790, 38);
  c.fillStyle = RIVAL; c.fillText(`${g.rivalName.split(' ').at(-1)} ${g.score.rival}`, 920, 38);
  c.fillStyle = '#ffd94d'; c.font = 'bold 18px Georgia';
  c.fillText(g.hammer === 'you' ? 'HAMMER: YOU' : 'HAMMER: RIVAL', 660, 66);
  // stones remaining pips
  for (let i = 0; i < 8; i++) {
    c.beginPath(); c.arc(820 + i * 24, 60, 8, 0, 7); c.fillStyle = i < g.left.you ? YOU : 'rgba(255,255,255,.18)'; c.fill();
    c.beginPath(); c.arc(1040 + i * 24, 60, 8, 0, 7); c.fillStyle = i < g.left.rival ? RIVAL : 'rgba(255,255,255,.18)'; c.fill();
  }
  // tilt meter
  const tx = 1090, ty = 16;
  c.fillStyle = '#bfe3f2'; c.font = 'bold 14px Georgia'; c.fillText(`LAKE TILT ${g.tiltDeg.toFixed(0)}°`, tx, ty + 2);
  rr(c, tx, ty + 8, 160, 14, 7); c.fillStyle = 'rgba(255,255,255,.18)'; c.fill();
  rr(c, tx, ty + 8, Math.min(160, g.tiltDeg / 12 * 160), 14, 7);
  c.fillStyle = g.tiltDeg > 8 ? '#ff5d47' : g.tiltDeg > 4 ? '#ffb347' : '#57d977'; c.fill();
  // banner
  if (g.banner) {
    c.font = 'bold 27px Georgia'; const w = c.measureText(g.banner).width + 44;
    rr(c, 640 - w / 2, 96, w, 44, 12); c.fillStyle = 'rgba(6,26,40,.86)'; c.fill();
    c.strokeStyle = '#ffd94d'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(g.banner, 640, 127); c.textAlign = 'left';
  }
  // power bar while charging
  if (g.phase === 'charge') {
    rr(c, 440, 660, 400, 22, 11); c.fillStyle = 'rgba(6,26,40,.8)'; c.fill();
    rr(c, 444, 664, 392 * g.power, 14, 7); c.fillStyle = g.power > .85 ? '#ff5d47' : '#ffd94d'; c.fill();
    c.fillStyle = '#fff'; c.font = 'bold 16px Georgia'; c.fillText('WEIGHT', 600, 652);
  }
  if (g.phase === 'aim') { c.fillStyle = 'rgba(6,26,40,.85)'; rr(c, 330, 652, 620, 34, 10); c.fill(); c.fillStyle = '#dff3fb'; c.font = '18px Georgia'; c.textAlign = 'center'; c.fillText(`Your stone — aim with mouse, hold to charge weight, A/D spin (${g.spin < 0 ? 'in-turn' : g.spin > 0 ? 'out-turn' : 'straight'})`, 640, 675); c.textAlign = 'left'; }
}

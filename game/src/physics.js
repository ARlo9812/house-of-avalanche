// Stone physics: friction, curl, elastic pack collisions, and the tilt
// gravity that makes the whole house slide once the lake ice cracks.
export const HOUSE = { x: 770, y: 398, r: 218 };
export const HACK = { x: 130, y: 398 };
export const STONE_R = 23;

export function stepStones(stones, dt, tilt, sweeping, onImpact) {
  for (const s of stones) {
    if (!s.live) continue;
    const speed = Math.hypot(s.vx, s.vy);
    if (speed > 0.01) {
      // Curl: spin bends the path sideways, more as the stone slows.
      const curl = s.spin * 14 * Math.min(1, 140 / Math.max(speed, 40));
      s.vx += (-s.vy / speed) * curl * dt;
      s.vy += (s.vx / speed) * curl * dt;
      // Tilt gravity drags every stone on the cracked lake, moving or not.
      s.vx += tilt.x * dt; s.vy += tilt.y * dt;
      const fric = (s.swept && sweeping) ? 30 : 58;
      const ns = Math.max(0, speed - fric * dt);
      const k = speed ? ns / speed : 0;
      // keep tilt drift even at rest
      if (speed > 4) { s.vx *= k; s.vy *= k; }
      s.x += s.vx * dt; s.y += s.vy * dt;
      s.angle = (s.angle||0) + s.spin * dt * 2;
      if (s.trail) { s.trail.push({ x: s.x, y: s.y }); if (s.trail.length > 90) s.trail.shift(); }
    } else if (Math.hypot(tilt.x, tilt.y) > 18) {
      s.vx += tilt.x * dt; s.vy += tilt.y * dt;
      s.x += s.vx * dt; s.y += s.vy * dt;
    }
    if (s.x < 30 || s.x > 1260 || s.y < 70 || s.y > 700) { s.live = false; s.out = true; }
  }
  // Pack collisions: equal-mass elastic, the chain reaction is the game.
  for (let i = 0; i < stones.length; i++) for (let j = i + 1; j < stones.length; j++) {
    const a = stones[i], b = stones[j];
    if (!a.live || !b.live) continue;
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), min = STONE_R * 2;
    if (d > 0 && d < min) {
      const nx = dx / d, ny = dy / d, overlap = (min - d) / 2;
      a.x -= nx * overlap; a.y -= ny * overlap; b.x += nx * overlap; b.y += ny * overlap;
      const p = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      if (p < 0) {
        const imp = -p * 0.94;
        a.vx -= imp * nx; a.vy -= imp * ny; b.vx += imp * nx; b.vy += imp * ny;
        if (imp > 55 && onImpact) onImpact((a.x + b.x) / 2, (a.y + b.y) / 2, imp);
      }
    }
  }
}
export const moving = stones => stones.some(s => s.live && Math.hypot(s.vx, s.vy) > 7);
export function scoreEnd(stones) {
  const inHouse = stones.filter(s => s.live && Math.hypot(s.x - HOUSE.x, s.y - HOUSE.y) < HOUSE.r + STONE_R)
    .sort((a, b) => Math.hypot(a.x - HOUSE.x, a.y - HOUSE.y) - Math.hypot(b.x - HOUSE.x, b.y - HOUSE.y));
  if (!inHouse.length) return { team: null, points: 0, shot: null };
  const team = inHouse[0].team;
  let points = 0;
  for (const s of inHouse) { if (s.team === team) points++; else break; }
  return { team, points, shot: inHouse[0] };
}

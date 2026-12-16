// Paper-cut drawing primitives shared by every scene.
// All scenes are code-drawn in deep indigo, cream paper and gold foil.

export const INK = '#141a3a';
export const INDIGO = '#232c5e';
export const INDIGO2 = '#323e7d';
export const CREAM = '#f3e9d2';
export const PAPER = '#efe0bd';
export const GOLD = '#e8b64c';
export const GOLD_LT = '#ffd97a';
export const TEAL = '#7fd4c1';
export const ROSE = '#e88ca0';
export const RUST = '#d97b4f';

/** Deterministic RNG so both panels scatter identical stars, dots and grain. */
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function circle(ctx, x, y, r, fill, stroke, lw = 2) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function rect(ctx, x, y, w, h, fill, r = 0) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, lw = 2, dash = null) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.setLineDash(dash || []);
  ctx.stroke();
  ctx.setLineDash([]);
}

export function poly(ctx, pts, fill, stroke = null, lw = 2) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

/** Four-point paper star (the observatory's motif). */
export function spark(ctx, x, y, r, color = GOLD_LT, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    const b = a + Math.PI / 4;
    ctx.lineTo(Math.cos(b) * r * 0.32, Math.sin(b) * r * 0.32);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

/** Classic five-point star. */
export function star5(ctx, x, y, r, color = GOLD) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

/** Brass gear with teeth and a hub hole. */
export function gear(ctx, x, y, r, teeth, color = GOLD, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  const steps = teeth * 4;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const rad = i % 4 === 1 || i % 4 === 2 ? r : r * 0.82;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  circle(ctx, 0, 0, r * 0.34, INDIGO, INK, 1.6);
  circle(ctx, 0, 0, r * 0.13, GOLD_LT);
  ctx.restore();
}

/** Crescent moon; `full` draws a round gold moon instead. */
export function moon(ctx, x, y, r, full = false) {
  circle(ctx, x, y, r + 9, 'rgba(255,217,122,0.16)');
  circle(ctx, x, y, r, GOLD_LT, GOLD, 2);
  if (!full) circle(ctx, x + r * 0.45, y - r * 0.22, r * 0.84, '#1b2250');
  circle(ctx, x - r * 0.3, y + r * 0.25, r * 0.13, 'rgba(201,155,69,0.55)');
  circle(ctx, x - r * 0.05, y - r * 0.42, r * 0.09, 'rgba(201,155,69,0.5)');
}

/** A book with a coloured spine, gold bands and a title spark. */
export function book(ctx, x, y, w, h, color, tilt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  rect(ctx, -w / 2, -h, w, h, color, 2);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(-w / 2, -h, w, h);
  rect(ctx, -w / 2 + 2, -h + 5, w - 4, 2.4, GOLD_LT);
  rect(ctx, -w / 2 + 2, -9, w - 4, 2.4, GOLD_LT);
  spark(ctx, 0, -h / 2, Math.min(6, w * 0.32), CREAM);
  ctx.restore();
}

/** Potted plant / glowing sprout with paper leaves. */
export function plant(ctx, x, y, s, leaf = TEAL, glow = false) {
  if (glow) circle(ctx, x, y - 26 * s, 30 * s, 'rgba(127,212,193,0.18)');
  poly(ctx, [[x - 13 * s, y], [x + 13 * s, y], [x + 9 * s, y + 20 * s], [x - 9 * s, y + 20 * s]], RUST, INK, 1.6);
  rect(ctx, x - 14 * s, y - 4 * s, 28 * s, 6 * s, '#b85f38', 2);
  line(ctx, x, y - 2 * s, x, y - 26 * s, '#3f7d63', 3 * s);
  for (const [dx, dy, rot] of [[-13, -30, -0.8], [13, -34, 0.8], [-8, -44, -0.35], [9, -48, 0.35], [0, -56, 0]]) {
    ctx.save();
    ctx.translate(x + dx * s, y + dy * s);
    ctx.rotate(rot);
    ellipse(ctx, 0, 0, 6 * s, 13 * s, leaf);
    ctx.restore();
  }
}

/** Arched lit window with mullions. */
export function windowLit(ctx, x, y, w, h, lit = true, arch = true) {
  ctx.beginPath();
  if (arch) {
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + w / 2);
    ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
    ctx.lineTo(x + w, y + h);
  } else {
    ctx.rect(x, y, w, h);
  }
  ctx.closePath();
  ctx.fillStyle = lit ? GOLD_LT : '#2a3266';
  ctx.fill();
  ctx.strokeStyle = CREAM;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  line(ctx, x + w / 2, y + 3, x + w / 2, y + h, INK, 1.8);
  line(ctx, x + 2, y + h * 0.55, x + w - 2, y + h * 0.55, INK, 1.8);
}

/** Paper cloud: overlapping cream ellipses with an indigo shade. */
export function cloud(ctx, x, y, s, color = CREAM) {
  ellipse(ctx, x, y + 6 * s, 46 * s, 15 * s, 'rgba(20,26,58,0.35)');
  ellipse(ctx, x - 30 * s, y, 28 * s, 16 * s, color);
  ellipse(ctx, x + 2 * s, y - 11 * s, 34 * s, 21 * s, color);
  ellipse(ctx, x + 34 * s, y, 27 * s, 15 * s, color);
  ellipse(ctx, x + 2 * s, y + 5 * s, 44 * s, 14 * s, color);
}

/** Seashell with fan ridges. */
export function shell(ctx, x, y, r, color = ROSE) {
  ctx.beginPath();
  ctx.arc(x, y, r, Math.PI * 0.95, Math.PI * 2.05);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  for (let i = -2; i <= 2; i++) {
    line(ctx, x, y, x + Math.sin(i * 0.42) * r * 0.92, y - Math.cos(i * 0.42) * r * 0.92, 'rgba(20,26,58,0.45)', 1.4);
  }
  circle(ctx, x, y, r * 0.22, CREAM, INK, 1.2);
}

/** Little paper cat silhouette, sitting. */
export function cat(ctx, x, y, s = 1, color = INK) {
  ellipse(ctx, x, y, 13 * s, 10 * s, color);
  circle(ctx, x + 9 * s, y - 12 * s, 8 * s, color);
  poly(ctx, [[x + 3 * s, y - 17 * s], [x + 5 * s, y - 25 * s], [x + 9 * s, y - 18 * s]], color);
  poly(ctx, [[x + 11 * s, y - 18 * s], [x + 15 * s, y - 25 * s], [x + 16 * s, y - 16 * s]], color);
  ctx.beginPath();
  ctx.arc(x - 14 * s, y - 4 * s, 9 * s, Math.PI * 0.4, Math.PI * 1.5);
  ctx.strokeStyle = color;
  ctx.lineWidth = 4 * s;
  ctx.stroke();
  circle(ctx, x + 12 * s, y - 13 * s, 1.4 * s, GOLD_LT);
}

/** Hanging paper lantern with a warm glow. */
export function lantern(ctx, x, y, s = 1, color = GOLD_LT, lit = true) {
  if (lit) circle(ctx, x, y, 26 * s, 'rgba(255,217,122,0.20)');
  line(ctx, x, y - 34 * s, x, y - 13 * s, CREAM, 1.6);
  ellipse(ctx, x, y, 12 * s, 15 * s, lit ? color : '#4a548f');
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(x, y, 12 * s, 15 * s, 0, 0, Math.PI * 2); ctx.stroke();
  for (const f of [-0.55, 0, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * 12 * s + 1, 15 * s, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(20,26,58,0.4)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  rect(ctx, x - 6 * s, y - 17 * s, 12 * s, 4 * s, RUST, 1);
  rect(ctx, x - 6 * s, y + 13 * s, 12 * s, 4 * s, RUST, 1);
  line(ctx, x, y + 17 * s, x, y + 27 * s, ROSE, 2.4);
}

/** Night-sky backdrop: indigo gradient, blueprint grid, seeded stars. */
export function sky(ctx, w, h, seed, top = '#171e49', bottom = '#2b346e') {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(243,233,210,0.055)';
  ctx.lineWidth = 1;
  for (let x = 28; x < w; x += 28) line(ctx, x, 0, x, h, 'rgba(243,233,210,0.055)', 1);
  for (let y = 28; y < h; y += 28) line(ctx, 0, y, w, y, 'rgba(243,233,210,0.055)', 1);
  const r = rng(seed);
  for (let i = 0; i < 110; i++) {
    const x = r() * w;
    const y = r() * h * 0.72;
    const s = r();
    if (s > 0.9) spark(ctx, x, y, 4 + r() * 4, 'rgba(255,217,122,0.9)');
    else circle(ctx, x, y, 0.8 + r() * 1.5, `rgba(243,233,210,${0.35 + r() * 0.6})`);
  }
  // Paper grain.
  for (let i = 0; i < 260; i++) {
    circle(ctx, r() * w, r() * h, 0.7, 'rgba(243,233,210,0.05)');
  }
}

/** Cream double-rule frame printed inside each panel. */
export function frame(ctx, w, h) {
  ctx.strokeStyle = 'rgba(243,233,210,0.75)';
  ctx.lineWidth = 2;
  ctx.strokeRect(9, 9, w - 18, h - 18);
  ctx.strokeStyle = 'rgba(232,182,76,0.55)';
  ctx.lineWidth = 1;
  ctx.strokeRect(15, 15, w - 30, h - 30);
  for (const [x, y] of [[9, 9], [w - 9, 9], [9, h - 9], [w - 9, h - 9]]) spark(ctx, x, y, 7, GOLD);
}

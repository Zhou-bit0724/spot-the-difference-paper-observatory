// The five paper places. Each scene is drawn twice from the same code;
// on the altered panel, the level's difference ids switch small details.

import {
  INK, INDIGO, INDIGO2, CREAM, PAPER, GOLD, GOLD_LT, TEAL, ROSE, RUST,
  rng, circle, ellipse, rect, line, poly, spark, star5, gear, moon, book,
  plant, windowLit, cloud, shell, cat, lantern, sky, frame,
} from './draw.js';
import { PANEL_W as W, PANEL_H as H } from './levels.js';

export function drawScene(ctx, levelIndex, altered, diffIds) {
  const has = (id) => altered && diffIds.has(id);
  [rooftop, greenhouse, station, shore, library][levelIndex](ctx, has);
  frame(ctx, W, H);
}

function clockFace(ctx, x, y, r, hourAngle, minAngle) {
  circle(ctx, x, y, r + 5, GOLD, INK, 2);
  circle(ctx, x, y, r, CREAM);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82, i % 3 === 0 ? 2.6 : 1.4, INK);
  }
  line(ctx, x, y, x + Math.cos(hourAngle) * r * 0.52, y + Math.sin(hourAngle) * r * 0.52, INK, 4);
  line(ctx, x, y, x + Math.cos(minAngle) * r * 0.78, y + Math.sin(minAngle) * r * 0.78, RUST, 3);
  circle(ctx, x, y, 3.4, GOLD, INK, 1.4);
}

function stringLights(ctx, x1, y1, x2, y2, sag, count, seed) {
  const r = rng(seed);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(243,233,210,0.65)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  for (let i = 1; i < count; i++) {
    const t = i / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    const colors = [GOLD_LT, ROSE, TEAL, CREAM];
    circle(ctx, x, y + 7, 9, 'rgba(255,217,122,0.16)');
    circle(ctx, x, y + 7, 4.2, colors[Math.floor(r() * 4)], INK, 1.1);
  }
}

/* ---------------- Level 1 · Rooftop Observatory ---------------- */
function rooftop(ctx, has) {
  sky(ctx, W, H, 1101);
  moon(ctx, 478, 72, 30, has('moon'));
  spark(ctx, 70, 66, 10); spark(ctx, 150, 110, 7, CREAM); spark(ctx, 382, 52, 8);
  // Distant paper skyline.
  const r = rng(77);
  for (let x = -10; x < W; x += 52) {
    const hgt = 60 + r() * 70;
    rect(ctx, x, 340 - hgt, 46, hgt + 100, 'rgba(24,30,70,0.75)');
    for (let i = 0; i < 5; i++) {
      if (r() > 0.45) rect(ctx, x + 7 + r() * 30, 350 - hgt + r() * (hgt - 16), 5, 7, 'rgba(255,217,122,0.75)');
    }
  }
  stringLights(ctx, 18, 128, 368, 96, 46, 9, 5);
  // Main house and dome.
  rect(ctx, 36, 318, 272, 124, INDIGO);
  ctx.strokeStyle = CREAM; ctx.lineWidth = 2; ctx.strokeRect(36, 318, 272, 124);
  for (let x = 48; x < 300; x += 26) line(ctx, x, 318, x, 442, 'rgba(243,233,210,0.10)', 1);
  ctx.beginPath();
  ctx.arc(170, 318, 94, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = INDIGO2; ctx.fill();
  ctx.strokeStyle = CREAM; ctx.lineWidth = 2.6; ctx.stroke();
  for (const f of [-0.66, -0.33, 0, 0.33, 0.66]) {
    ctx.beginPath();
    ctx.ellipse(170, 318, Math.abs(f) * 94 + 2, 94, 0, Math.PI, Math.PI * 2);
    ctx.strokeStyle = 'rgba(243,233,210,0.35)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  for (const rr of [34, 62]) {
    ctx.beginPath(); ctx.arc(170, 318, rr, Math.PI, 0);
    ctx.strokeStyle = 'rgba(243,233,210,0.28)'; ctx.stroke();
  }
  spark(ctx, 122, 262, 8, GOLD_LT); spark(ctx, 224, 282, 6, CREAM);
  // Telescope poking from the dome slit toward the moon.
  line(ctx, 196, 262, 294, 166, INK, 24);
  line(ctx, 196, 262, 294, 166, RUST, 17);
  line(ctx, 226, 232, 244, 214, GOLD, 20);
  line(ctx, 262, 198, 276, 184, GOLD, 19);
  circle(ctx, 294, 166, 15, INK);
  circle(ctx, 294, 166, 11, has('lens') ? '#2a3266' : TEAL);
  if (!has('lens')) {
    circle(ctx, 294, 166, 22, 'rgba(127,212,193,0.22)');
    spark(ctx, 294, 166, 8, CREAM);
  }
  line(ctx, 214, 292, 196, 330, GOLD, 5);
  line(ctx, 214, 292, 238, 330, GOLD, 5);
  // Pennant on the dome.
  line(ctx, 170, 228, 170, 146, CREAM, 3.4);
  circle(ctx, 170, 143, 5, GOLD, INK, 1.4);
  poly(ctx, [[170, 150], [230, 163], [170, 178]], has('flag') ? TEAL : ROSE, INK, 1.8);
  spark(ctx, 188, 163, 6, CREAM);
  // House windows and door.
  windowLit(ctx, 74, 342, 36, 54, !has('window'));
  windowLit(ctx, 132, 342, 36, 54, true);
  windowLit(ctx, 190, 342, 36, 54, true);
  rect(ctx, 248, 356, 40, 86, '#3a2a4e', 16);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.roundRect(248, 356, 40, 86, 16); ctx.stroke();
  circle(ctx, 268, 382, 9, GOLD_LT, INK, 1.6);
  circle(ctx, 280, 408, 3.4, GOLD);
  gear(ctx, 58, 300, 15, 8, GOLD, 0.4);
  gear(ctx, 286, 306, 11, 7, TEAL, 1.1);
  // Right tower with the clock.
  rect(ctx, 384, 272, 132, 170, '#20295c');
  ctx.strokeStyle = CREAM; ctx.lineWidth = 2; ctx.strokeRect(384, 272, 132, 170);
  poly(ctx, [[372, 274], [450, 220], [528, 274]], RUST, INK, 2);
  for (let i = 0; i < 6; i++) line(ctx, 392 + i * 20, 266 - Math.abs(i - 2.5) * 7, 402 + i * 20, 274, 'rgba(20,26,58,0.4)', 2);
  rect(ctx, 396, 228, 22, 34, INDIGO2);
  ctx.strokeStyle = CREAM; ctx.strokeRect(396, 228, 22, 34);
  ellipse(ctx, 404, 214, 9, 6, 'rgba(243,233,210,0.55)');
  ellipse(ctx, 414, 200, 12, 8, 'rgba(243,233,210,0.4)');
  if (!has('cat')) cat(ctx, 408, 246, 1.05, CREAM);
  clockFace(ctx, 450, 302, 27, has('clock') ? -0.4 : -2.2, has('clock') ? 2.4 : -1.2);
  windowLit(ctx, 402, 352, 34, 52, true);
  windowLit(ctx, 464, 352, 34, 52, true);
  plant(ctx, 450, 420, 0.8, TEAL, true);
  // Star-chart easel on the terrace.
  line(ctx, 312, 392, 300, 438, RUST, 5);
  line(ctx, 356, 392, 368, 438, RUST, 5);
  rect(ctx, 300, 316, 68, 76, PAPER, 3);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(300, 316, 68, 76);
  circle(ctx, 334, 354, 27, 'none', INDIGO2, 1.4);
  const pts = [[316, 368], [326, 348], [340, 358], [350, 336], [358, 352]];
  for (let i = 0; i < pts.length - 1; i++) line(ctx, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], INDIGO2, 1.4);
  for (const [x, y] of pts) spark(ctx, x, y, 4.5, INDIGO);
  if (has('chart')) spark(ctx, 334, 346, 8, RUST);
  rect(ctx, 308, 380, 52, 3, INDIGO2);
  // Terrace floor, railing, clutter.
  rect(ctx, 0, 440, W, 20, '#171e49');
  line(ctx, 0, 440, W, 440, GOLD, 2.4);
  for (let x = 14; x < W; x += 30) line(ctx, x, 440, x, 452, 'rgba(243,233,210,0.35)', 2);
  plant(ctx, 52, 414, 0.95, TEAL, true);
  book(ctx, 526, 440, 17, 42, ROSE, 0.06);
  book(ctx, 508, 440, 15, 36, TEAL, -0.05);
  book(ctx, 490, 440, 14, 30, GOLD, 0.1);
  lantern(ctx, 96, 300, 0.8);
  lantern(ctx, 520, 150, 0.85, ROSE);
  circle(ctx, 334, 428, 12, GOLD, INK, 1.6);
  spark(ctx, 334, 428, 6, INK);
}

/* ---------------- Level 2 · Moonlit Greenhouse ---------------- */
function greenhouse(ctx, has) {
  sky(ctx, W, H, 2202, '#14204a', '#27406b');
  moon(ctx, 492, 62, 25, false);
  if (has('comet')) {
    spark(ctx, 332, 72, 11, GOLD_LT);
    line(ctx, 326, 66, 282, 40, 'rgba(255,217,122,0.8)', 3.4);
    line(ctx, 328, 76, 292, 62, 'rgba(127,212,193,0.7)', 2.6);
  }
  spark(ctx, 66, 70, 9); spark(ctx, 170, 44, 7, CREAM);
  // Garden silhouettes outside the glass.
  for (const [x, s] of [[26, 1.2], [522, 1.35], [492, 0.9]]) {
    line(ctx, x, 440, x, 440 - 90 * s, '#10203c', 9);
    circle(ctx, x, 440 - 118 * s, 42 * s, '#16294a');
    circle(ctx, x - 30 * s, 440 - 92 * s, 28 * s, '#16294a');
    circle(ctx, x + 30 * s, 440 - 94 * s, 30 * s, '#16294a');
  }
  // Glass dome and walls.
  ctx.beginPath();
  ctx.arc(280, 302, 212, Math.PI, 0);
  ctx.lineTo(492, 442);
  ctx.lineTo(68, 442);
  ctx.closePath();
  ctx.fillStyle = 'rgba(127,212,193,0.10)';
  ctx.fill();
  ctx.strokeStyle = CREAM; ctx.lineWidth = 3; ctx.stroke();
  for (const f of [-0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75]) {
    ctx.beginPath();
    ctx.ellipse(280, 302, Math.abs(f) * 212 + 2, 212, 0, Math.PI, Math.PI * 2);
    ctx.strokeStyle = 'rgba(243,233,210,0.4)'; ctx.lineWidth = 1.8; ctx.stroke();
  }
  for (const rr of [70, 128, 178]) {
    ctx.beginPath(); ctx.arc(280, 302, rr, Math.PI, 0);
    ctx.strokeStyle = 'rgba(243,233,210,0.32)'; ctx.lineWidth = 1.8; ctx.stroke();
  }
  line(ctx, 68, 302, 492, 302, CREAM, 3);
  for (let x = 122; x < 492; x += 54) line(ctx, x, 302, x, 442, 'rgba(243,233,210,0.4)', 1.8);
  rect(ctx, 262, 92, 36, 18, GOLD, 4);
  spark(ctx, 280, 84, 9, GOLD_LT);
  if (!has('pane')) spark(ctx, 262, 140, 10, CREAM);
  spark(ctx, 382, 196, 6, 'rgba(243,233,210,0.8)');
  spark(ctx, 168, 210, 5, 'rgba(243,233,210,0.7)');
  // Hanging lanterns.
  lantern(ctx, 128, 122, 1, GOLD_LT, !has('lantern'));
  lantern(ctx, 280, 168, 0.9, ROSE, true);
  lantern(ctx, 432, 122, 1, TEAL, true);
  // Shelves of plants.
  rect(ctx, 84, 368, 392, 9, '#5a3d2e', 2);
  rect(ctx, 84, 424, 392, 9, '#5a3d2e', 2);
  for (const x of [96, 464]) { rect(ctx, x, 368, 8, 74, '#4a3226'); }
  plant(ctx, 206, 336, 0.95, TEAL, true);
  plant(ctx, 262, 340, 0.8, '#9fe0a8', false);
  plant(ctx, 414, 338, 0.9, ROSE, true);
  plant(ctx, 150, 394, 0.85, '#9fe0a8', false);
  plant(ctx, 216, 396, 0.75, TEAL, true);
  plant(ctx, 392, 394, 0.8, GOLD_LT, false);
  // The great bloom.
  line(ctx, 150, 368, 150, 330, '#3f7d63', 5);
  ellipse(ctx, 132, 352, 15, 7, '#3f7d63', -0.6);
  ellipse(ctx, 168, 356, 15, 7, '#3f7d63', 0.6);
  const petal = has('flower') ? GOLD : ROSE;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ellipse(ctx, 150 + Math.cos(a) * 17, 328 + Math.sin(a) * 17, 13, 9, petal, a);
  }
  circle(ctx, 150, 328, 12, GOLD_LT, INK, 1.6);
  spark(ctx, 150, 328, 6, RUST);
  poly(ctx, [[134, 368], [166, 368], [160, 392], [140, 392]], INDIGO2, INK, 1.6);
  // Striped pot (difference: stripe vanishes).
  plant(ctx, 358, 322, 0.9, '#9fe0a8', true);
  poly(ctx, [[340, 344], [376, 344], [370, 368], [346, 368]], RUST, INK, 1.8);
  if (!has('pot')) rect(ctx, 343, 352, 30, 7, CREAM);
  // Moth / butterfly.
  if (!has('butterfly')) {
    ellipse(ctx, 394, 142, 15, 10, ROSE, -0.7);
    ellipse(ctx, 422, 142, 15, 10, TEAL, 0.7);
    ellipse(ctx, 397, 160, 11, 8, GOLD_LT, 0.6);
    ellipse(ctx, 419, 160, 11, 8, ROSE, -0.6);
    ellipse(ctx, 408, 150, 4.5, 13, INK);
    line(ctx, 408, 138, 398, 126, INK, 1.8);
    line(ctx, 408, 138, 418, 126, INK, 1.8);
    circle(ctx, 398, 125, 3, GOLD); circle(ctx, 418, 125, 3, GOLD);
  }
  // Fountain at the centre.
  ellipse(ctx, 280, 418, 52, 15, INDIGO2);
  ellipse(ctx, 280, 414, 46, 12, TEAL);
  rect(ctx, 274, 378, 12, 38, GOLD, 3);
  circle(ctx, 280, 372, 11, GOLD_LT, INK, 1.6);
  for (const dx of [-30, -15, 15, 30]) {
    ctx.beginPath();
    ctx.moveTo(280, 374);
    ctx.quadraticCurveTo(280 + dx, 388, 280 + dx * 1.25, 412);
    ctx.strokeStyle = 'rgba(127,212,193,0.85)'; ctx.lineWidth = 2.4; ctx.stroke();
  }
  spark(ctx, 280, 356, 7, TEAL);
  // Mushrooms, snail, watering can, tools and books.
  const shroom = (x, y, s, c) => {
    rect(ctx, x - 4 * s, y, 8 * s, 14 * s, CREAM, 3);
    ctx.beginPath(); ctx.arc(x, y + 2 * s, 13 * s, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
    circle(ctx, x - 5 * s, y - 5 * s, 2.4 * s, CREAM);
    circle(ctx, x + 5 * s, y - 3 * s, 1.8 * s, CREAM);
  };
  shroom(226, 406, 1, ROSE);
  shroom(254, 410, 0.8, TEAL);
  if (has('mushrooms')) shroom(240, 398, 0.9, GOLD);
  if (!has('snail')) {
    ellipse(ctx, 96, 412, 24, 9, '#9fe0a8');
    circle(ctx, 88, 400, 15, RUST, INK, 1.8);
    ctx.beginPath(); ctx.arc(88, 400, 9, 0, Math.PI * 1.7);
    ctx.strokeStyle = CREAM; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.beginPath(); ctx.arc(88, 400, 4, 0, Math.PI * 1.7); ctx.stroke();
    line(ctx, 116, 406, 124, 392, '#9fe0a8', 3);
    line(ctx, 110, 405, 114, 390, '#9fe0a8', 3);
    circle(ctx, 124, 391, 3.4, INK); circle(ctx, 114, 389, 3.4, INK);
  }
  const canColor = has('can') ? RUST : TEAL;
  rect(ctx, 430, 380, 44, 30, canColor, 5);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.strokeRect(430, 380, 44, 30);
  poly(ctx, [[430, 388], [404, 372], [410, 364], [432, 378]], canColor, INK, 1.6);
  circle(ctx, 406, 368, 7, GOLD, INK, 1.6);
  ctx.beginPath(); ctx.arc(452, 380, 15, Math.PI, 0);
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
  spark(ctx, 452, 395, 6, CREAM);
  book(ctx, 512, 442, 16, 40, ROSE, 0.05);
  book(ctx, 48, 442, 15, 36, INDIGO2, -0.06);
  gear(ctx, 512, 330, 16, 8, GOLD, 0.3);
  // Fireflies and ground.
  const fr = rng(31);
  for (let i = 0; i < 26; i++) circle(ctx, 90 + fr() * 380, 180 + fr() * 220, 2, 'rgba(255,217,122,0.75)');
  rect(ctx, 0, 442, W, 18, '#12244a');
  line(ctx, 0, 442, W, 442, TEAL, 2);
}

/* ---------------- Level 3 · Clockwork Train Station ---------------- */
function station(ctx, has) {
  sky(ctx, W, H, 3303, '#151c46', '#332f63');
  moon(ctx, 66, 60, 24, false);
  spark(ctx, 452, 56, 9); spark(ctx, 524, 104, 7, CREAM);
  // Station building.
  rect(ctx, 30, 196, 252, 246, INDIGO);
  ctx.strokeStyle = CREAM; ctx.lineWidth = 2.2; ctx.strokeRect(30, 196, 252, 246);
  poly(ctx, [[18, 198], [156, 150], [294, 198]], '#3a2a4e', INK, 2);
  for (let x = 44; x < 282; x += 24) line(ctx, x, 196, x, 442, 'rgba(243,233,210,0.09)', 1);
  // Clock tower.
  rect(ctx, 112, 92, 76, 108, INDIGO2);
  ctx.strokeStyle = CREAM; ctx.strokeRect(112, 92, 76, 108);
  poly(ctx, [[104, 94], [150, 52], [196, 94]], RUST, INK, 2);
  line(ctx, 150, 52, 150, 34, CREAM, 3);
  spark(ctx, 150, 30, 7, GOLD_LT);
  clockFace(ctx, 150, 128, 27, has('clock') ? 0.9 : -2.4, has('clock') ? -0.6 : -1.57);
  windowLit(ctx, 136, 164, 28, 34, true);
  // Bunting across the canopy.
  ctx.beginPath();
  ctx.moveTo(196, 78);
  ctx.quadraticCurveTo(300, 116, 420, 82);
  ctx.strokeStyle = CREAM; ctx.lineWidth = 1.8; ctx.stroke();
  const buntColors = [ROSE, TEAL, GOLD, CREAM, ROSE, TEAL, GOLD, CREAM];
  for (let i = 0; i < 8; i++) {
    const t = (i + 0.5) / 8;
    const x = (1 - t) * (1 - t) * 196 + 2 * (1 - t) * t * 300 + t * t * 420;
    const y = (1 - t) * (1 - t) * 78 + 2 * (1 - t) * t * 116 + t * t * 82;
    const c = i === 1 && has('bunting') ? RUST : buntColors[i];
    poly(ctx, [[x - 11, y], [x + 11, y], [x, y + 22]], c, INK, 1.2);
  }
  // Sign, poster, wall gears.
  rect(ctx, 92, 206, 116, 26, PAPER, 4);
  ctx.fillStyle = INK;
  ctx.font = 'bold 13.5px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('★ MIDNIGHT LINE ★', 150, 223);
  rect(ctx, 44, 222, 44, 62, PAPER, 3);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.strokeRect(44, 222, 44, 62);
  if (!has('poster')) star5(ctx, 66, 250, 15, GOLD);
  rect(ctx, 52, 270, 28, 3, INDIGO2);
  rect(ctx, 56, 277, 20, 3, INDIGO2);
  gear(ctx, 226, 198, 25, 9, GOLD, 0.2);
  if (!has('gear')) gear(ctx, 264, 180, 17, 8, TEAL, 0.9);
  gear(ctx, 248, 230, 14, 7, ROSE, 0.5);
  windowLit(ctx, 118, 252, 40, 62, true);
  windowLit(ctx, 182, 252, 40, 62, true);
  rect(ctx, 52, 318, 52, 84, '#3a2a4e', 8);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2.2; ctx.strokeRect(52, 318, 52, 84);
  circle(ctx, 78, 344, 11, GOLD_LT, INK, 1.6);
  // Platform canopy and lamp.
  poly(ctx, [[282, 236], [540, 214], [540, 232], [282, 256]], '#3a2a4e', INK, 2);
  for (const x of [300, 420, 528]) line(ctx, x, 248, x, 442, '#4a3a63', 6);
  line(ctx, 318, 252, 318, 176, INK, 6);
  if (!has('lamp')) circle(ctx, 318, 150, 30, 'rgba(255,217,122,0.22)');
  poly(ctx, [[302, 158], [334, 158], [326, 138], [310, 138]], GOLD, INK, 1.8);
  circle(ctx, 318, 150, 9, has('lamp') ? '#3a4276' : GOLD_LT, INK, 1.6);
  lantern(ctx, 452, 262, 0.8, ROSE);
  // Signal gantry.
  line(ctx, 502, 300, 502, 186, CREAM, 5);
  rect(ctx, 488, 186, 28, 46, INK, 6);
  circle(ctx, 502, 200, 8, has('signal') ? '#ff6b57' : '#5a2e35', CREAM, 1.6);
  circle(ctx, 502, 218, 8, has('signal') ? '#2e4a3a' : TEAL, CREAM, 1.6);
  if (has('signal')) circle(ctx, 502, 200, 16, 'rgba(255,107,87,0.25)');
  else circle(ctx, 502, 218, 16, 'rgba(127,212,193,0.25)');
  // Carriage with windows and a passenger.
  rect(ctx, 290, 292, 158, 92, '#274a63', 10);
  ctx.strokeStyle = CREAM; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.roundRect(290, 292, 158, 92, 10); ctx.stroke();
  rect(ctx, 290, 292, 158, 14, GOLD, 6);
  for (const x of [304, 344, 420]) windowLit(ctx, x, 316, 30, 42, true, false);
  windowLit(ctx, 380, 316, 30, 42, true, false);
  if (!has('passenger')) {
    circle(ctx, 395, 334, 8, INK);
    ellipse(ctx, 395, 354, 11, 9, INK);
    poly(ctx, [[385, 328], [405, 328], [400, 318], [390, 318]], RUST);
  }
  rect(ctx, 290, 366, 158, 8, GOLD);
  // Engine.
  rect(ctx, 448, 318, 84, 66, RUST, 8);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(448, 318, 84, 66);
  rect(ctx, 448, 282, 40, 52, INDIGO2, 5);
  windowLit(ctx, 456, 290, 24, 30, true, false);
  rect(ctx, 506, 286, 18, 36, INK, 3);
  rect(ctx, 500, 278, 30, 12, GOLD, 3);
  if (!has('steam')) {
    ellipse(ctx, 452, 234, 24, 15, 'rgba(243,233,210,0.92)');
    ellipse(ctx, 472, 220, 19, 13, 'rgba(243,233,210,0.8)');
    ellipse(ctx, 432, 246, 17, 11, 'rgba(243,233,210,0.75)');
    spark(ctx, 452, 232, 6, GOLD);
  }
  ellipse(ctx, 512, 258, 16, 11, 'rgba(243,233,210,0.7)');
  circle(ctx, 432, 362, 17, GOLD, INK, 2);
  ctx.fillStyle = INK;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText(has('plate') ? '9' : '7', 432, 369);
  circle(ctx, 526, 348, 10, GOLD_LT, INK, 1.8);
  circle(ctx, 526, 348, 20, 'rgba(255,217,122,0.2)');
  // Wheels and track.
  for (const [x, r] of [[326, 23], [398, 23], [470, 27], [518, 19]]) {
    circle(ctx, x, 408, r, INK, GOLD, 3);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI + 0.4;
      line(ctx, x - Math.cos(a) * r * 0.8, 408 - Math.sin(a) * r * 0.8,
        x + Math.cos(a) * r * 0.8, 408 + Math.sin(a) * r * 0.8, GOLD, 2.6);
    }
    circle(ctx, x, 408, 5, GOLD_LT);
  }
  rect(ctx, 0, 430, W, 30, '#171233');
  line(ctx, 0, 432, W, 432, CREAM, 3);
  line(ctx, 0, 446, W, 446, 'rgba(243,233,210,0.5)', 2);
  for (let x = 10; x < W; x += 34) rect(ctx, x, 434, 18, 7, '#4a3226');
  // Luggage, bench, cat, crates.
  const caseColor = has('suitcase') ? TEAL : ROSE;
  rect(ctx, 66, 382, 64, 30, caseColor, 6);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(66, 382, 64, 30);
  line(ctx, 66, 397, 130, 397, INK, 2.4);
  rect(ctx, 88, 372, 20, 12, 'none', GOLD, 3);
  spark(ctx, 98, 397, 6, CREAM);
  rect(ctx, 140, 398, 52, 24, GOLD, 5);
  ctx.strokeStyle = INK; ctx.strokeRect(140, 398, 52, 24);
  line(ctx, 140, 410, 192, 410, INK, 2);
  rect(ctx, 206, 392, 70, 9, '#5a3d2e', 3);
  rect(ctx, 206, 374, 70, 8, '#5a3d2e', 3);
  for (const x of [214, 262]) rect(ctx, x, 382, 7, 44, INK);
  cat(ctx, 240, 366, 0.95);
  plant(ctx, 24, 410, 0.8, TEAL, true);
  book(ctx, 286, 430, 14, 30, ROSE, 0.08);
  stringLights(ctx, 30, 150, 190, 120, 30, 6, 9);
}

/* ---------------- Level 4 · Tide-Pool Shore ---------------- */
function shore(ctx, has) {
  sky(ctx, W, 210, 4404, '#131b47', '#2b4470');
  moon(ctx, 492, 60, 26, false);
  // Constellation with one star that may join.
  const cons = [[150, 96], [182, 74], [212, 92], [244, 64], [276, 86]];
  for (let i = 0; i < cons.length - 1; i++) {
    line(ctx, cons[i][0], cons[i][1], cons[i + 1][0], cons[i + 1][1], 'rgba(243,233,210,0.55)', 1.6, [4, 4]);
  }
  for (const [x, y] of cons) spark(ctx, x, y, 6, CREAM);
  if (has('constellation')) {
    line(ctx, 182, 74, 212, 68, 'rgba(255,217,122,0.8)', 1.6, [4, 4]);
    line(ctx, 212, 68, 244, 64, 'rgba(255,217,122,0.8)', 1.6, [4, 4]);
    spark(ctx, 212, 68, 10, GOLD_LT);
  }
  if (!has('gull')) {
    ctx.beginPath(); ctx.arc(316, 88, 15, Math.PI * 1.15, Math.PI * 1.95);
    ctx.strokeStyle = CREAM; ctx.lineWidth = 3.4; ctx.stroke();
    ctx.beginPath(); ctx.arc(346, 88, 15, Math.PI * 1.05, Math.PI * 1.85); ctx.stroke();
    ellipse(ctx, 331, 84, 8, 5, CREAM);
    poly(ctx, [[338, 82], [348, 85], [338, 88]], GOLD);
  }
  ctx.beginPath(); ctx.arc(96, 66, 11, Math.PI * 1.15, Math.PI * 1.95);
  ctx.strokeStyle = 'rgba(243,233,210,0.8)'; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.beginPath(); ctx.arc(118, 66, 11, Math.PI * 1.05, Math.PI * 1.85); ctx.stroke();
  // Sea.
  const sea = ctx.createLinearGradient(0, 190, 0, 292);
  sea.addColorStop(0, '#2b5a78');
  sea.addColorStop(1, '#3f8a96');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 190, W, 104);
  const wr = rng(55);
  for (let i = 0; i < 34; i++) {
    const x = wr() * W;
    const y = 200 + wr() * 82;
    ctx.beginPath();
    ctx.arc(x, y, 9 + wr() * 12, Math.PI * 1.08, Math.PI * 1.92);
    ctx.strokeStyle = 'rgba(243,233,210,0.4)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  // Moonlight path on the water; one ripple may vanish.
  for (let i = 0; i < 6; i++) {
    if (i === 3 && has('reflection')) continue;
    const y = 202 + i * 14;
    const wdt = 16 + i * 7;
    line(ctx, 492 - wdt / 2 + (i % 2 ? 5 : -5), y, 492 + wdt / 2 + (i % 2 ? 5 : -5), y, 'rgba(255,217,122,0.85)', 3.4);
  }
  circle(ctx, 478, 238, 3, 'rgba(255,217,122,0.0)');
  // Boat.
  line(ctx, 430, 128, 430, 208, INK, 4);
  poly(ctx, [[434, 132], [434, 198], [478, 198]], CREAM, INK, 1.8);
  if (!has('sail')) poly(ctx, [[434, 160], [456, 198], [434, 198]], ROSE);
  poly(ctx, [[426, 140], [426, 198], [394, 198]], PAPER, INK, 1.8);
  spark(ctx, 410, 176, 6, GOLD);
  poly(ctx, [[388, 206], [484, 206], [466, 230], [404, 230]], RUST, INK, 2);
  line(ctx, 388, 206, 484, 206, GOLD, 4);
  lantern(ctx, 430, 122, 0.7);
  // Lighthouse on its rock.
  poly(ctx, [[28, 292], [58, 248], [118, 248], [148, 292]], '#333d6e', INK, 2);
  poly(ctx, [[64, 252], [72, 142], [100, 142], [108, 252]], CREAM, INK, 2);
  poly(ctx, [[67, 222], [105, 222], [103, 196], [69, 196]], RUST);
  poly(ctx, [[71, 170], [101, 170], [100, 150], [72, 150]], RUST);
  rect(ctx, 66, 132, 40, 12, INK, 3);
  if (!has('lighthouse')) {
    poly(ctx, [[98, 118], [252, 88], [252, 150]], 'rgba(255,217,122,0.20)');
    circle(ctx, 86, 118, 26, 'rgba(255,217,122,0.3)');
  }
  circle(ctx, 86, 118, 13, has('lighthouse') ? '#3a4276' : GOLD_LT, INK, 2.2);
  poly(ctx, [[68, 108], [86, 88], [104, 108]], RUST, INK, 2);
  windowLit(ctx, 78, 182, 16, 22, true, false);
  rect(ctx, 78, 226, 16, 26, INK, 6);
  // Sand.
  ctx.beginPath();
  ctx.moveTo(0, 292);
  ctx.quadraticCurveTo(180, 272, 340, 290);
  ctx.quadraticCurveTo(470, 302, W, 288);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fillStyle = '#d9c49a';
  ctx.fill();
  const sr = rng(66);
  for (let i = 0; i < 240; i++) circle(ctx, sr() * W, 292 + sr() * 162, 1.3, 'rgba(122,90,50,0.35)');
  ctx.beginPath();
  ctx.moveTo(0, 292);
  ctx.quadraticCurveTo(180, 272, 340, 290);
  ctx.quadraticCurveTo(470, 302, W, 288);
  ctx.strokeStyle = CREAM; ctx.lineWidth = 5; ctx.stroke();
  // Rocks and pools.
  const rock = (x, y, s) => {
    poly(ctx, [[x - 44 * s, y + 18 * s], [x - 26 * s, y - 16 * s], [x + 8 * s, y - 26 * s],
      [x + 42 * s, y - 6 * s], [x + 48 * s, y + 18 * s]], '#454f82', INK, 2);
    poly(ctx, [[x - 26 * s, y - 16 * s], [x + 8 * s, y - 26 * s], [x + 20 * s, y + 4 * s], [x - 8 * s, y + 8 * s]], '#59639a');
  };
  rock(120, 318, 1);
  rock(486, 300, 0.8);
  rock(338, 306, 0.62);
  ellipse(ctx, 250, 340, 86, 34, '#8a744e');
  ellipse(ctx, 250, 336, 80, 30, '#3f8a96');
  ellipse(ctx, 228, 328, 34, 11, 'rgba(243,233,210,0.35)');
  ellipse(ctx, 438, 392, 72, 28, '#8a744e');
  ellipse(ctx, 438, 389, 66, 24, '#35707f');
  ellipse(ctx, 96, 404, 58, 22, '#8a744e');
  ellipse(ctx, 96, 401, 52, 19, '#3f8a96');
  // Pool fish.
  if (!has('fish')) {
    ellipse(ctx, 250, 332, 19, 9, RUST);
    poly(ctx, [[266, 332], [282, 320], [282, 344]], GOLD, INK, 1.4);
    circle(ctx, 240, 329, 3, INK);
    line(ctx, 250, 324, 250, 340, CREAM, 3);
  }
  ellipse(ctx, 206, 348, 13, 6, TEAL);
  poly(ctx, [[217, 348], [228, 340], [228, 356]], TEAL);
  ellipse(ctx, 96, 400, 14, 7, GOLD);
  poly(ctx, [[108, 400], [120, 392], [120, 408]], RUST);
  // Anemone, starfish, crab, shells.
  const anem = has('anemone') ? GOLD : ROSE;
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    line(ctx, 120, 310, 120 + Math.cos(a) * 24, 310 + Math.sin(a) * 20, anem, 4.4);
    circle(ctx, 120 + Math.cos(a) * 24, 310 + Math.sin(a) * 20, 4, CREAM);
  }
  circle(ctx, 120, 306, 10, anem, INK, 1.6);
  star5(ctx, 170, 368, 27, has('starfish') ? TEAL : ROSE);
  star5(ctx, 170, 368, 27, 'rgba(0,0,0,0)');
  for (const [dx, dy] of [[0, -14], [-12, 4], [12, 4], [-6, 13], [7, 13], [0, 0]]) {
    circle(ctx, 170 + dx, 368 + dy, 3, CREAM);
  }
  star5(ctx, 492, 424, 18, GOLD);
  if (!has('crab')) {
    ellipse(ctx, 438, 390, 22, 14, RUST);
    circle(ctx, 430, 376, 4.4, INK); circle(ctx, 446, 376, 4.4, INK);
    circle(ctx, 410, 374, 11, RUST, INK, 1.8);
    circle(ctx, 466, 374, 11, RUST, INK, 1.8);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        line(ctx, 438 + s * 18, 394 + i * 4, 438 + s * (34 + i * 4), 402 + i * 6, RUST, 4);
      }
    }
    spark(ctx, 438, 390, 6, CREAM);
  }
  if (!has('shell')) shell(ctx, 300, 424, 20, ROSE);
  shell(ctx, 356, 368, 15, CREAM);
  shell(ctx, 58, 352, 16, GOLD_LT);
  shell(ctx, 524, 376, 14, TEAL);
  // Bucket and spade.
  const bucket = has('bucket') ? TEAL : RUST;
  poly(ctx, [[484, 318], [520, 318], [514, 352], [490, 352]], bucket, INK, 2);
  rect(ctx, 482, 312, 40, 9, GOLD, 3);
  ctx.beginPath(); ctx.arc(502, 314, 17, Math.PI, 0);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  spark(ctx, 502, 336, 7, CREAM);
  line(ctx, 532, 352, 522, 326, RUST, 5);
  poly(ctx, [[514, 352], [536, 352], [525, 368]], GOLD, INK, 1.6);
  // Footprints trailing away; one may fade.
  const print = (x, y, rot) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ellipse(ctx, 0, 0, 7, 12, 'rgba(122,90,50,0.55)');
    ellipse(ctx, 0, 15, 6, 7, 'rgba(122,90,50,0.55)');
    ctx.restore();
  };
  print(322, 402, 0.4);
  print(344, 420, 0.35);
  if (!has('footprint')) print(368, 432, 0.3);
  print(394, 442, 0.25);
  // Seaweed, pebbles, a message bottle.
  for (const [x, y] of [[160, 420], [452, 338], [70, 436]]) {
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 8, y);
      ctx.quadraticCurveTo(x + i * 14, y - 18, x + i * 6, y - 34);
      ctx.strokeStyle = '#3f7d63'; ctx.lineWidth = 5; ctx.stroke();
    }
  }
  rect(ctx, 196, 428, 34, 13, TEAL, 6);
  rect(ctx, 228, 431, 10, 7, TEAL, 2);
  rect(ctx, 204, 431, 16, 7, PAPER, 2);
}

/* ---------------- Level 5 · Floating Library ---------------- */
function library(ctx, has) {
  sky(ctx, W, H, 5505, '#171239', '#3a2a63');
  spark(ctx, 60, 54, 9); spark(ctx, 330, 44, 7, CREAM);
  if (has('comet')) {
    spark(ctx, 498, 88, 11, GOLD_LT);
    line(ctx, 492, 82, 448, 56, 'rgba(255,217,122,0.85)', 3.4);
    line(ctx, 494, 94, 462, 80, 'rgba(232,140,160,0.75)', 2.6);
  }
  cloud(ctx, 78, 96, 0.8, 'rgba(243,233,210,0.9)');
  cloud(ctx, 486, 196, 0.75, 'rgba(243,233,210,0.85)');
  cloud(ctx, 110, 452, 1.25);
  cloud(ctx, 300, 462, 1.45);
  cloud(ctx, 492, 452, 1.2);
  // Left floating island with a golden-apple tree.
  poly(ctx, [[28, 216], [140, 216], [104, 262], [62, 262]], '#4a3a63', INK, 2);
  ellipse(ctx, 84, 214, 58, 14, '#3f7d63');
  line(ctx, 84, 214, 84, 168, '#5a3d2e', 9);
  circle(ctx, 84, 146, 40, '#2e6b57');
  circle(ctx, 52, 164, 27, '#357a63');
  circle(ctx, 116, 164, 28, '#357a63');
  const apples = [[62, 140], [84, 178], [106, 142], [74, 162], [98, 166]];
  apples.forEach(([x, y], i) => {
    if (i === 1 && has('apples')) return;
    circle(ctx, x, y, 7, GOLD, INK, 1.4);
    spark(ctx, x, y, 3.4, CREAM);
  });
  // Brass key hanging from the island.
  if (!has('key')) {
    line(ctx, 150, 118, 150, 140, CREAM, 2);
    circle(ctx, 150, 148, 9, 'none', GOLD, 4.4);
    line(ctx, 150, 156, 150, 180, GOLD, 5);
    line(ctx, 150, 170, 162, 170, GOLD, 4.4);
    line(ctx, 150, 180, 160, 180, GOLD, 4.4);
  }
  // Right island with the owl's perch.
  poly(ctx, [[402, 216], [524, 216], [488, 260], [438, 260]], '#4a3a63', INK, 2);
  ellipse(ctx, 463, 214, 62, 14, '#3f7d63');
  line(ctx, 486, 214, 486, 156, '#5a3d2e', 8);
  line(ctx, 486, 176, 436, 164, '#5a3d2e', 6);
  circle(ctx, 492, 138, 30, '#2e6b57');
  circle(ctx, 466, 150, 20, '#357a63');
  plant(ctx, 430, 196, 0.7, TEAL, true);
  if (!has('owl')) {
    ellipse(ctx, 452, 150, 17, 21, '#8a5a3a');
    ellipse(ctx, 452, 158, 11, 13, PAPER);
    circle(ctx, 445, 140, 8, CREAM); circle(ctx, 459, 140, 8, CREAM);
    circle(ctx, 445, 140, 3.6, INK); circle(ctx, 459, 140, 3.6, INK);
    poly(ctx, [[448, 147], [456, 147], [452, 153]], GOLD);
    poly(ctx, [[438, 130], [442, 118], [448, 129]], '#8a5a3a');
    poly(ctx, [[466, 130], [462, 118], [456, 129]], '#8a5a3a');
    ellipse(ctx, 434, 152, 6, 13, '#6e452a', 0.3);
    ellipse(ctx, 470, 152, 6, 13, '#6e452a', -0.3);
  }
  // Central library tower.
  rect(ctx, 196, 158, 168, 284, INDIGO);
  ctx.strokeStyle = CREAM; ctx.lineWidth = 2.4; ctx.strokeRect(196, 158, 168, 284);
  for (let x = 212; x < 364; x += 24) line(ctx, x, 158, x, 442, 'rgba(243,233,210,0.09)', 1);
  poly(ctx, [[182, 160], [280, 66], [378, 160]], '#3a2a4e', INK, 2);
  for (let i = 0; i < 7; i++) {
    line(ctx, 206 + i * 24, 148 - Math.abs(i - 3) * 11, 218 + i * 24, 158, 'rgba(232,182,76,0.5)', 2.4);
  }
  line(ctx, 280, 66, 280, 40, CREAM, 3.4);
  spark(ctx, 280, 34, 9, GOLD_LT);
  // Banner with its star.
  rect(ctx, 258, 88, 44, 58, ROSE, 3);
  poly(ctx, [[258, 146], [280, 132], [302, 146]], ROSE);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2.2; ctx.strokeRect(258, 88, 44, 58);
  if (!has('banner')) star5(ctx, 280, 112, 14, GOLD_LT);
  // Round window.
  circle(ctx, 280, 212, 31, GOLD, INK, 2.2);
  circle(ctx, 280, 212, 25, has('window') ? '#2a3266' : GOLD_LT);
  line(ctx, 255, 212, 305, 212, INK, 2.4);
  line(ctx, 280, 187, 280, 237, INK, 2.4);
  if (!has('window')) spark(ctx, 280, 212, 7, RUST);
  windowLit(ctx, 216, 196, 30, 46, true);
  windowLit(ctx, 316, 196, 30, 46, true);
  // Gears on the tower flank.
  gear(ctx, 368, 168, 19, 8, has('gear') ? TEAL : GOLD, 0.3);
  gear(ctx, 392, 196, 13, 7, ROSE, 0.9);
  gear(ctx, 192, 190, 14, 7, GOLD, 0.6);
  // Open bookshelves across the lower tower.
  rect(ctx, 208, 322, 144, 9, '#5a3d2e', 2);
  rect(ctx, 208, 384, 144, 9, '#5a3d2e', 2);
  const spine = [ROSE, TEAL, GOLD, INDIGO2, RUST, '#7a5aa0'];
  for (let i = 0; i < 8; i++) {
    const x = 222 + i * 17;
    const c = i === 6 && has('book') ? TEAL : spine[i % spine.length];
    book(ctx, x, 322, 15, 40 + (i % 3) * 4, i === 6 && !has('book') ? ROSE : c, i === 7 ? 0.16 : 0);
  }
  for (let i = 0; i < 8; i++) {
    book(ctx, 222 + i * 17, 384, 15, 38 + ((i + 1) % 3) * 5, spine[(i + 3) % spine.length], i === 0 ? -0.14 : 0);
  }
  rect(ctx, 252, 392, 56, 50, '#3a2a4e', 14);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.roundRect(252, 392, 56, 50, 14); ctx.stroke();
  circle(ctx, 280, 414, 10, GOLD_LT, INK, 1.6);
  // Candle on the left ledge.
  rect(ctx, 168, 276, 56, 8, '#5a3d2e', 2);
  rect(ctx, 188, 248, 15, 28, CREAM, 3);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.strokeRect(188, 248, 15, 28);
  if (!has('candle')) {
    circle(ctx, 196, 238, 20, 'rgba(255,217,122,0.25)');
    ellipse(ctx, 196, 238, 6, 11, GOLD_LT);
    ellipse(ctx, 196, 242, 3, 6, RUST);
  }
  book(ctx, 176, 276, 13, 30, TEAL, 0.1);
  // Ladder up the right flank; one rung may vanish.
  line(ctx, 382, 442, 394, 286, GOLD, 5);
  line(ctx, 408, 442, 420, 286, GOLD, 5);
  for (let i = 0; i < 7; i++) {
    const y = 300 + i * 21;
    if (i === 2 && has('ladder')) continue;
    const t = (y - 286) / 156;
    line(ctx, 394 - 12 * t, y, 420 - 12 * t, y, CREAM, 4.4);
  }
  // Globe on its stand, left platform.
  poly(ctx, [[56, 392], [184, 392], [156, 430], [84, 430]], '#4a3a63', INK, 2);
  ellipse(ctx, 120, 390, 66, 13, '#3f7d63');
  line(ctx, 120, 390, 120, 362, GOLD, 6);
  ellipse(ctx, 120, 392, 26, 7, GOLD);
  circle(ctx, 120, 328, 34, '#2b5a78', GOLD, 3);
  ellipse(ctx, 106, 314, 15, 10, has('globe') ? ROSE : '#9fe0a8', -0.5);
  ellipse(ctx, 134, 340, 13, 9, '#9fe0a8', 0.6);
  ellipse(ctx, 140, 312, 8, 6, GOLD_LT, 0.4);
  ctx.beginPath(); ctx.ellipse(120, 328, 34, 12, 0.5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(243,233,210,0.6)'; ctx.lineWidth = 1.6; ctx.stroke();
  // Teapot with steam, beside the globe.
  ellipse(ctx, 96, 414, 20, 14, ROSE);
  poly(ctx, [[78, 410], [62, 400], [66, 394], [80, 402]], ROSE, INK, 1.4);
  ctx.beginPath(); ctx.arc(116, 412, 10, -1.1, 1.1);
  ctx.strokeStyle = ROSE; ctx.lineWidth = 5; ctx.stroke();
  circle(ctx, 96, 400, 5, GOLD, INK, 1.2);
  if (!has('teapot')) {
    for (const dx of [-6, 5]) {
      ctx.beginPath();
      ctx.moveTo(96 + dx, 392);
      ctx.quadraticCurveTo(90 + dx, 380, 98 + dx, 368);
      ctx.strokeStyle = 'rgba(243,233,210,0.85)'; ctx.lineWidth = 2.8; ctx.stroke();
    }
  }
  // Hourglass on the right platform.
  poly(ctx, [[420, 404], [528, 404], [500, 440], [448, 440]], '#4a3a63', INK, 2);
  ellipse(ctx, 474, 402, 56, 12, '#3f7d63');
  rect(ctx, 452, 322, 44, 9, GOLD, 3);
  rect(ctx, 452, 392, 44, 9, GOLD, 3);
  for (const x of [456, 492]) line(ctx, x, 331, x, 392, GOLD, 4);
  poly(ctx, [[460, 331], [488, 331], [474, 362]], 'rgba(243,233,210,0.28)', CREAM, 1.6);
  poly(ctx, [[460, 392], [488, 392], [474, 362]], 'rgba(243,233,210,0.28)', CREAM, 1.6);
  if (has('hourglass')) {
    poly(ctx, [[466, 384], [482, 384], [474, 366]], GOLD_LT);
  } else {
    poly(ctx, [[464, 336], [484, 336], [474, 356]], GOLD_LT);
    poly(ctx, [[468, 388], [480, 388], [474, 378]], GOLD_LT);
  }
  book(ctx, 432, 404, 14, 32, TEAL, -0.08);
  lantern(ctx, 516, 330, 0.85, GOLD_LT);
  // Book stack and the library cat.
  book(ctx, 196, 442, 40, 16, INDIGO2, 0);
  rect(ctx, 174, 414, 46, 14, ROSE, 3);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.strokeRect(174, 414, 46, 14);
  rect(ctx, 180, 400, 36, 14, GOLD, 3);
  ctx.strokeRect(180, 400, 36, 14);
  if (!has('cat')) cat(ctx, 212, 390, 1.05, CREAM);
  // Floating books and rope bridges.
  book(ctx, 150, 300, 15, 34, ROSE, -0.5);
  book(ctx, 438, 286, 14, 30, GOLD, 0.45);
  book(ctx, 70, 330, 13, 28, TEAL, 0.35);
  ctx.beginPath();
  ctx.moveTo(140, 222);
  ctx.quadraticCurveTo(168, 244, 196, 230);
  ctx.strokeStyle = 'rgba(243,233,210,0.6)'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(364, 230);
  ctx.quadraticCurveTo(392, 248, 420, 224);
  ctx.stroke();
  stringLights(ctx, 196, 262, 364, 262, 26, 7, 21);
  plant(ctx, 340, 442, 0.8, TEAL, true);
}

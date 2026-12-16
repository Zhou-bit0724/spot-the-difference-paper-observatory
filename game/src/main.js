// Paper Observatory — game flow, input, HUD and marker effects.
// Scenes live in scenes.js, level data in levels.js, sound in audio.js.

import { LEVELS, PANEL_W, PANEL_H } from './levels.js';
import { drawScene } from './scenes.js';
import { GOLD, GOLD_LT, CREAM, ROSE, TEAL, spark } from './draw.js';
import {
  playFind, playWrong, playHint, playTick, playComplete, playTimeUp, playClick,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const panels = [$('panel-left'), $('panel-right')];
const ctxs = panels.map((c) => c.getContext('2d'));

const state = {
  screen: 'menu',
  level: 0,
  found: new Set(),
  foundAt: new Map(),
  timeLeft: LEVELS[0].time,
  hintsLeft: LEVELS[0].hints,
  hintsUsed: 0,
  strikes: 0,
  combo: 1,
  lastFindAt: 0,
  baseScore: 0,      // score banked from finished levels
  levelScore: 0,     // score earned in the current level
  totalStars: 0,
  starsByLevel: [],
  elapsedTotal: 0,
  levelStartedAt: 0,
  hintFx: null,      // { diff, until }
  effects: [],       // sparkles and wrong-click crosses
  lastTickSecond: -1,
};

const level = () => LEVELS[state.level];
const diffIds = () => new Set(level().diffs.map((d) => d.id));
const score = () => Math.max(0, state.baseScore + state.levelScore);
const remaining = () => level().diffs.length - state.found.size;

function fmtTime(s) {
  const t = Math.max(0, Math.ceil(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
}

let toastTimer = 0;
function toast(msg, bad = false) {
  const el = $('toast');
  el.textContent = msg;
  el.className = bad ? 'show bad' : 'show';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.className = ''; }, 1900);
}

/* ---------------- HUD ---------------- */
function updateHud() {
  const lv = level();
  $('level-name').textContent = `Level ${state.level + 1} of ${LEVELS.length} · ${lv.name}`;
  $('found-count').textContent =
    `Found ${state.found.size} / ${lv.diffs.length} — ${remaining()} remain`;
  $('found-pips').innerHTML = lv.diffs
    .map((d) => `<i class="${state.found.has(d.id) ? 'on' : ''}"></i>`).join('');
  $('timer').textContent = fmtTime(state.timeLeft);
  $('timer-bar').style.width = `${Math.max(0, (state.timeLeft / lv.time) * 100)}%`;
  document.querySelector('.timer-stat').classList.toggle(
    'urgent', state.screen === 'playing' && state.timeLeft <= 30);
  $('score').textContent = score().toLocaleString('en-US');
  $('combo').textContent = state.combo > 1 ? `combo ×${state.combo} — keep going!` : 'combo ×1';
  $('strikes').textContent = [0, 1, 2].map((i) => (i < state.strikes ? '✕' : '○')).join(' ')
    + (state.strikes > 3 ? ` +${state.strikes - 3}` : '');
  $('hint-count').textContent = `(${state.hintsLeft})`;
  $('hint-btn').disabled = state.screen !== 'playing' || state.hintsLeft <= 0 || remaining() === 0;
  $('pause-btn').textContent = state.screen === 'paused' ? 'Resume' : 'Pause';
}

/* ---------------- Overlays ---------------- */
function showOverlay(html) {
  $('overlay-card').innerHTML = html;
  $('overlay').classList.remove('hidden');
}
function hideOverlay() {
  $('overlay').classList.add('hidden');
}

function starRow(n) {
  return `<div class="stars">${'★'.repeat(n)}<span class="dim">${'★'.repeat(3 - n)}</span></div>`;
}

function showMenu() {
  state.screen = 'menu';
  const grid = LEVELS.map((lv, i) => `
    <button type="button" data-level="${i}" class="${state.starsByLevel[i] ? 'done' : ''}">
      <b>${i + 1}</b>${lv.name.split(' ').slice(0, 2).join(' ')}<br>${lv.diffs.length} differences
    </button>`).join('');
  showOverlay(`
    <p class="eyebrow">A spot-the-difference hunt</p>
    <h2>Paper Observatory</h2>
    <p>Two paper pictures, side by side. The right-hand one has been
       quietly altered by a mischievous astronomer — moons fill in, cats
       wander off, gears go missing.</p>
    <ul class="howto">
      <li>✦ <b>Click either picture</b> where the two disagree. A gold ring marks the find on both.</li>
      <li>✦ Wrong clicks cost <b>10 seconds</b> and a strike. Quick successive finds build a <b>combo</b>.</li>
      <li>✦ Stuck? A <b>hint</b> pulses around one difference — three per level, −50 points.</li>
      <li>✦ Clear all five paper places before each sky folds shut.</li>
    </ul>
    <div class="row"><button type="button" class="primary" id="ov-start">Begin the hunt ✦</button></div>
    <div class="level-grid">${grid}</div>`);
  $('ov-start').addEventListener('click', () => { playClick(); startLevel(0, true); });
  document.querySelectorAll('[data-level]').forEach((b) => {
    b.addEventListener('click', () => { playClick(); startLevel(Number(b.dataset.level), true); });
  });
  updateHud();
}

function showLevelComplete(stars, bonus) {
  const last = state.level === LEVELS.length - 1;
  showOverlay(`
    <p class="eyebrow">Level ${state.level + 1} complete</p>
    <h3>${level().name}, restored</h3>
    ${starRow(stars)}
    <p>Every difference found with ${fmtTime(state.timeLeft)} to spare.</p>
    <div class="tally">
      <div><span>Time bonus</span><strong>+${bonus}</strong></div>
      <div><span>Score</span><strong>${score().toLocaleString('en-US')}</strong></div>
      <div><span>Strikes</span><strong>${state.strikes}</strong></div>
    </div>
    <div class="row">
      <button type="button" id="ov-menu">Menu</button>
      <button type="button" class="primary" id="ov-next">${last ? 'Finish ✦' : 'Next place →'}</button>
    </div>`);
  $('ov-menu').addEventListener('click', showMenu);
  $('ov-next').addEventListener('click', () => {
    playClick();
    if (last) showGameComplete();
    else startLevel(state.level + 1, false);
  });
}

function showGameComplete() {
  state.screen = 'gameComplete';
  const maxStars = LEVELS.length * 3;
  showOverlay(`
    <p class="eyebrow">The whole sky, restored</p>
    <h3>Master of the Paper Observatory</h3>
    ${starRow(Math.round((state.totalStars / maxStars) * 3))}
    <p>All five paper places agree with themselves again — moons, cats,
       gears, crabs and every last golden apple back where they belong.</p>
    <div class="tally">
      <div><span>Final score</span><strong>${score().toLocaleString('en-US')}</strong></div>
      <div><span>Stars</span><strong>${state.totalStars} / ${maxStars}</strong></div>
      <div><span>Time hunting</span><strong>${fmtTime(state.elapsedTotal)}</strong></div>
    </div>
    <div class="row">
      <button type="button" id="ov-menu">Menu</button>
      <button type="button" class="primary" id="ov-again">Play again ✦</button>
    </div>`);
  $('ov-menu').addEventListener('click', showMenu);
  $('ov-again').addEventListener('click', () => { playClick(); startLevel(0, true); });
  updateHud();
}

function showTimeUp() {
  state.screen = 'timeUp';
  playTimeUp();
  showOverlay(`
    <p class="eyebrow">The paper sky folded shut</p>
    <h3>Out of time in ${level().name}</h3>
    <p>${remaining()} difference${remaining() === 1 ? '' : 's'} still hide${remaining() === 1 ? 's' : ''}
       in the altered picture. The astronomer is very pleased with himself.</p>
    <div class="tally">
      <div><span>Found</span><strong>${state.found.size} / ${level().diffs.length}</strong></div>
      <div><span>Score</span><strong>${score().toLocaleString('en-US')}</strong></div>
    </div>
    <div class="row">
      <button type="button" id="ov-menu">Menu</button>
      <button type="button" class="primary" id="ov-retry">Try again ↻</button>
    </div>`);
  $('ov-menu').addEventListener('click', showMenu);
  $('ov-retry').addEventListener('click', () => { playClick(); startLevel(state.level, false); });
  updateHud();
}

function showPause() {
  state.screen = 'paused';
  showOverlay(`
    <p class="eyebrow">Paused</p>
    <h3>The stars hold still</h3>
    <p>${remaining()} of ${level().diffs.length} differences remain in ${level().name},
       with ${fmtTime(state.timeLeft)} on the clock.</p>
    <div class="row">
      <button type="button" id="ov-menu">Menu</button>
      <button type="button" id="ov-restart">Restart level</button>
      <button type="button" class="primary" id="ov-resume">Resume ✦</button>
    </div>`);
  $('ov-menu').addEventListener('click', showMenu);
  $('ov-restart').addEventListener('click', () => startLevel(state.level, false));
  $('ov-resume').addEventListener('click', resume);
  updateHud();
}

function resume() {
  if (state.screen !== 'paused') return;
  state.screen = 'playing';
  hideOverlay();
  updateHud();
}

/* ---------------- Flow ---------------- */
function startLevel(index, freshRun) {
  if (freshRun) {
    state.baseScore = 0;
    state.totalStars = 0;
    state.starsByLevel = [];
    state.elapsedTotal = 0;
  }
  state.level = index;
  state.found = new Set();
  state.foundAt = new Map();
  state.timeLeft = level().time;
  state.hintsLeft = level().hints;
  state.hintsUsed = 0;
  state.strikes = 0;
  state.combo = 1;
  state.lastFindAt = 0;
  state.levelScore = 0;
  state.hintFx = null;
  state.effects = [];
  state.lastTickSecond = -1;
  state.levelStartedAt = performance.now();
  state.screen = 'playing';
  hideOverlay();
  toast(`Level ${index + 1} · ${level().name} — find ${level().diffs.length} differences`);
  updateHud();
}

function completeLevel() {
  state.screen = 'levelComplete';
  const bonus = Math.ceil(state.timeLeft) * 5;
  state.levelScore += bonus;
  state.elapsedTotal += (performance.now() - state.levelStartedAt) / 1000;
  let stars = 1;
  if (state.strikes <= 3 && state.hintsUsed <= 2) stars = 2;
  if (state.strikes <= 1 && state.hintsUsed <= 1 && state.timeLeft > level().time * 0.25) stars = 3;
  const prev = state.starsByLevel[state.level] || 0;
  state.starsByLevel[state.level] = Math.max(prev, stars);
  state.totalStars += Math.max(0, stars - prev);
  state.baseScore += state.levelScore;
  state.levelScore = 0;
  playComplete();
  updateHud();
  setTimeout(() => { if (state.screen === 'levelComplete') showLevelComplete(stars, bonus); }, 650);
}

/* ---------------- Input ---------------- */
function panelPoint(canvas, ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((ev.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

function handleClick(canvas, ev) {
  if (state.screen !== 'playing') return;
  const { x, y } = panelPoint(canvas, ev);
  const now = performance.now();
  const hit = level().diffs
    .filter((d) => !state.found.has(d.id))
    .map((d) => ({ d, dist: Math.hypot(d.x - x, d.y - y) }))
    .filter((h) => h.dist <= h.d.r)
    .sort((a, b) => a.dist - b.dist)[0];
  if (hit) {
    const d = hit.d;
    state.found.add(d.id);
    state.foundAt.set(d.id, now);
    state.combo = now - state.lastFindAt < 6000 && state.lastFindAt > 0
      ? Math.min(state.combo + 1, 8) : 1;
    state.lastFindAt = now;
    const points = 100 + (state.combo - 1) * 50;
    state.levelScore += points;
    if (state.hintFx && state.hintFx.diff.id === d.id) state.hintFx = null;
    state.effects.push({ type: 'spark', x: d.x, y: d.y, t0: now });
    playFind(state.combo);
    toast(state.combo > 1
      ? `✦ ${d.label}  +${points}  (combo ×${state.combo})`
      : `✦ ${d.label}  +${points}`);
    updateHud();
    if (remaining() === 0) completeLevel();
    return;
  }
  const already = level().diffs.some(
    (d) => state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (already) {
    toast('Already ringed — that one is found.');
    return;
  }
  state.strikes += 1;
  state.combo = 1;
  state.lastFindAt = 0;
  state.levelScore -= 25;
  state.timeLeft = Math.max(0, state.timeLeft - 10);
  state.effects.push({ type: 'x', x, y, panel: panels.indexOf(canvas), t0: now });
  playWrong();
  toast('✕ Not a difference — −10 seconds', true);
  updateHud();
  if (state.timeLeft <= 0) showTimeUp();
}

panels.forEach((c) => c.addEventListener('click', (ev) => handleClick(c, ev)));

function useHint() {
  if (state.screen !== 'playing' || state.hintsLeft <= 0 || remaining() === 0) return;
  const unfound = level().diffs.filter((d) => !state.found.has(d.id));
  const diff = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.levelScore -= 50;
  state.hintFx = { diff, until: performance.now() + 2400 };
  playHint();
  toast('✧ The paper shimmers near one difference… (−50)');
  updateHud();
}

$('hint-btn').addEventListener('click', useHint);
$('restart-btn').addEventListener('click', () => {
  if (state.screen !== 'menu') { playClick(); startLevel(state.level, false); }
});
$('menu-btn').addEventListener('click', () => { playClick(); showMenu(); });
$('pause-btn').addEventListener('click', () => {
  if (state.screen === 'playing') showPause();
  else if (state.screen === 'paused') resume();
});
document.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  if (k === 'h') useHint();
  else if (k === 'r' && state.screen !== 'menu') startLevel(state.level, false);
  else if (k === 'p' || k === 'escape') {
    if (state.screen === 'playing') showPause();
    else if (state.screen === 'paused') resume();
  }
});

/* ---------------- Rendering ---------------- */
function drawMarkers(ctx, now) {
  for (const d of level().diffs) {
    if (!state.found.has(d.id)) continue;
    const age = now - (state.foundAt.get(d.id) || now);
    const pop = age < 380 ? 1 + Math.sin((age / 380) * Math.PI) * 0.45 : 1;
    const r = 28 * pop;
    ctx.beginPath();
    ctx.arc(d.x, d.y, r + 5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(20,26,58,0.55)';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(d.x, d.y, r - 6, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,217,122,0.85)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    spark(ctx, d.x, d.y - r - 4, 7, GOLD_LT);
  }
  if (state.hintFx && now < state.hintFx.until) {
    const d = state.hintFx.diff;
    const phase = (now % 700) / 700;
    for (const [rr, alpha] of [[46 - phase * 14, 0.95], [58 - phase * 14, 0.45]]) {
      ctx.beginPath();
      ctx.arc(d.x, d.y, rr, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(127,212,193,${alpha})`;
      ctx.lineWidth = 3.4;
      ctx.setLineDash([9, 7]);
      ctx.lineDashOffset = -now / 28;
      ctx.stroke();
      ctx.setLineDash([]);
    }
    spark(ctx, d.x, d.y - 52, 9, TEAL);
  }
}

function drawEffects(ctx, panelIndex, now) {
  for (const fx of state.effects) {
    const age = (now - fx.t0) / 1000;
    if (fx.type === 'spark') {
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + 0.4;
        const dist = 14 + age * 62;
        const alpha = Math.max(0, 1 - age * 1.7);
        spark(ctx, fx.x + Math.cos(a) * dist, fx.y + Math.sin(a) * dist - age * 16,
          6 * (1 - age * 0.6), `rgba(255,217,122,${alpha})`);
      }
      ctx.beginPath();
      ctx.arc(fx.x, fx.y, 18 + age * 46, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(232,182,76,${Math.max(0, 0.8 - age * 1.4)})`;
      ctx.lineWidth = 3;
      ctx.stroke();
    } else if (fx.type === 'x' && fx.panel === panelIndex) {
      const alpha = Math.max(0, 1 - age * 1.5);
      const s = 13 + Math.sin(Math.min(age * 3, 1) * Math.PI) * 4;
      ctx.strokeStyle = `rgba(255,120,100,${alpha})`;
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(fx.x - s, fx.y - s); ctx.lineTo(fx.x + s, fx.y + s);
      ctx.moveTo(fx.x + s, fx.y - s); ctx.lineTo(fx.x - s, fx.y + s);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(fx.x, fx.y, 16 + age * 34, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,120,100,${alpha * 0.6})`;
      ctx.lineWidth = 2.6;
      ctx.stroke();
    }
  }
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.screen === 'playing') {
    state.timeLeft -= dt;
    if (state.timeLeft <= 10.5 && state.timeLeft > 0) {
      const sec = Math.ceil(state.timeLeft);
      if (sec !== state.lastTickSecond) { state.lastTickSecond = sec; playTick(); }
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      updateHud();
      showTimeUp();
    } else if (Math.floor(now / 200) !== Math.floor((now - dt * 1000) / 200)) {
      updateHud();
    }
  }
  state.effects = state.effects.filter((fx) => now - fx.t0 < 900);
  if (state.hintFx && now >= state.hintFx.until) state.hintFx = null;
  const ids = diffIds();
  drawScene(ctxs[0], state.level, false, ids);
  drawScene(ctxs[1], state.level, true, ids);
  ctxs.forEach((ctx, i) => {
    drawMarkers(ctx, now);
    drawEffects(ctx, i, now);
  });
  requestAnimationFrame(frame);
}

// A small hook for automated play-testing and screenshots.
window.__paperObservatory = {
  state: () => ({
    screen: state.screen,
    level: state.level,
    found: [...state.found],
    remaining: remaining(),
    score: score(),
    strikes: state.strikes,
    hintsLeft: state.hintsLeft,
    timeLeft: Math.round(state.timeLeft),
  }),
  diffs: () => level().diffs.map((d) => ({ ...d })),
  startLevel: (i) => startLevel(i, true),
  useHint,
  setTime: (s) => { state.timeLeft = s; updateHud(); },
};

showMenu();
requestAnimationFrame(frame);

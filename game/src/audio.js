// WebAudio-synthesized sounds: no audio files, everything is oscillators.

let ctx = null;
let master = null;

function ensureAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.22, slideTo = null) {
  const ac = ensureAudio();
  if (!ac) return;
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/** Bright paper-chime arpeggio; pitch rises with the combo. */
export function playFind(combo = 1) {
  const base = 660 * Math.pow(2, Math.min(combo - 1, 7) / 12);
  tone(base, 0, 0.28, 'triangle', 0.26);
  tone(base * 1.5, 0.07, 0.32, 'sine', 0.22);
  tone(base * 2, 0.14, 0.4, 'sine', 0.16);
}

export function playWrong() {
  tone(150, 0, 0.24, 'square', 0.1, 92);
  tone(76, 0, 0.3, 'sine', 0.24, 55);
}

export function playHint() {
  tone(1180, 0, 0.5, 'sine', 0.12, 1560);
  tone(1760, 0.18, 0.45, 'sine', 0.08);
}

export function playTick() {
  tone(980, 0, 0.07, 'square', 0.045);
}

export function playComplete() {
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.13, 0.55, 'triangle', 0.22));
  tone(2093, 0.68, 0.7, 'sine', 0.12);
}

export function playTimeUp() {
  [440, 349, 262].forEach((f, i) => tone(f, i * 0.22, 0.5, 'triangle', 0.2));
}

export function playClick() {
  tone(880, 0, 0.09, 'triangle', 0.1);
}

// Harbour sounds made from oscillators and filtered noise: no audio files,
// nothing to load. Everything starts after the player's first click, the way
// browsers insist, and the Sound button can hush the whole harbour.

let ctx = null;
let master = null;
let muted = false;
let wavesStarted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.5;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type, gain, slideTo) {
  const c = ensureContext();
  if (!c) return;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, c.currentTime + start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, c.currentTime + start + dur);
  g.gain.setValueAtTime(0, c.currentTime + start);
  g.gain.linearRampToValueAtTime(gain, c.currentTime + start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
  osc.connect(g).connect(master);
  osc.start(c.currentTime + start);
  osc.stop(c.currentTime + start + dur + 0.05);
}

export function startAmbience() {
  const c = ensureContext();
  if (!c || wavesStarted) return;
  wavesStarted = true;
  const len = c.sampleRate * 3;
  const buffer = c.createBuffer(1, len, c.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    last = last * 0.97 + white * 0.03;
    data[i] = last * 3.2;
  }
  const src = c.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = c.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const g = c.createGain();
  g.gain.value = 0.16;
  const lfo = c.createOscillator();
  lfo.frequency.value = 0.09;
  const lfoGain = c.createGain();
  lfoGain.gain.value = 0.08;
  lfo.connect(lfoGain).connect(g.gain);
  src.connect(filter).connect(g).connect(master);
  src.start();
  lfo.start();
}

export function playClick() {
  tone(620, 0, 0.07, 'triangle', 0.12, 440);
}

export function playPickup() {
  tone(523, 0, 0.14, 'triangle', 0.16);
  tone(784, 0.09, 0.2, 'triangle', 0.16);
}

export function playUnlock() {
  tone(240, 0, 0.08, 'square', 0.06);
  tone(180, 0.1, 0.12, 'square', 0.07, 120);
  tone(660, 0.2, 0.18, 'triangle', 0.12);
}

export function playWhistle() {
  tone(2100, 0, 0.32, 'sine', 0.14, 2400);
  tone(2100, 0.4, 0.4, 'sine', 0.14, 2500);
}

export function playGullCry() {
  tone(1350, 0, 0.28, 'sawtooth', 0.045, 820);
  tone(1500, 0.34, 0.34, 'sawtooth', 0.04, 760);
}

export function playCatMeow(annoyed) {
  tone(annoyed ? 720 : 560, 0, 0.34, 'sine', 0.12, annoyed ? 380 : 700);
}

export function playLanternLight() {
  tone(180, 0, 0.2, 'triangle', 0.1, 90);
  tone(880, 0.12, 0.4, 'sine', 0.08, 1320);
}

export function playBellToll(times) {
  for (let i = 0; i < times; i++) {
    const at = i * 0.85;
    tone(392, at, 1.7, 'sine', 0.3);
    tone(587, at, 1.2, 'sine', 0.13);
    tone(784, at, 0.8, 'sine', 0.07);
    tone(1175, at, 0.45, 'sine', 0.035);
  }
}

export function playFogHorn() {
  tone(98, 0, 1.6, 'sawtooth', 0.1);
  tone(147, 0, 1.6, 'sawtooth', 0.05);
  tone(98, 1.9, 1.3, 'sawtooth', 0.09);
}

export function setMuted(value) {
  muted = value;
  if (master) master.gain.value = muted ? 0 : 0.5;
  return muted;
}

export function isMuted() {
  return muted;
}

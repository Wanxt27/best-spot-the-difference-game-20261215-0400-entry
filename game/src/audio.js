// CERMIN SENJA — procedural WebAudio sounds, no audio files.
// A soft pentatonic chime for a find, a low buzz for a miss, a little
// arpeggio for a hint and a short fanfare when a scene is complete.
let ctx = null;
let muted = false;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type, gain) {
  const ac = ensureCtx();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

export const Sound = {
  get muted() { return muted; },
  toggleMute() { muted = !muted; return muted; },
  unlock() { ensureCtx(); },
  click() { tone(660, 0, 0.09, 'triangle', 0.06); },
  found(combo) {
    const base = SCALE[Math.min(combo, SCALE.length - 1)];
    tone(base, 0, 0.34, 'sine', 0.16);
    tone(base * 1.5, 0.07, 0.3, 'sine', 0.1);
    tone(base * 2, 0.14, 0.36, 'triangle', 0.07);
  },
  wrong() {
    tone(164.81, 0, 0.22, 'sawtooth', 0.05);
    tone(155.56, 0.05, 0.24, 'sawtooth', 0.045);
  },
  hint() {
    tone(880, 0, 0.16, 'sine', 0.09);
    tone(1174.66, 0.1, 0.2, 'sine', 0.09);
  },
  tick() { tone(1046.5, 0, 0.06, 'square', 0.025); },
  win() {
    [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51].forEach((f, i) =>
      tone(f, i * 0.13, 0.42, 'triangle', 0.13));
  },
  lose() {
    [392, 349.23, 311.13, 261.63].forEach((f, i) =>
      tone(f, i * 0.17, 0.34, 'triangle', 0.1));
  },
};

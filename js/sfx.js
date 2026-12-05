// Efectos de sonido sintetizados con Web Audio (sin archivos de audio).
import { state } from './storage.js';

let ctx, master, voice, noiseBuf;

export function unlockAudio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.connect(ctx.destination);
    voice = ctx.createGain();
    voice.gain.value = 1;
    voice.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    setMuted(state.muted);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export const getCtx = () => ctx;
export const voiceOut = () => voice;

export function setMuted(m) {
  if (master) master.gain.value = m ? 0 : 0.7;
}

function tone(freq, at, dur, { type = 'sine', vol = 0.2, to } = {}) {
  if (!ctx) return;
  const t = ctx.currentTime + at;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function noise(at, dur, { vol = 0.2, freq = 1200, q = 1, type = 'bandpass', sweep } = {}) {
  if (!ctx) return;
  const t = ctx.currentTime + at;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.setValueAtTime(freq, t);
  if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + dur);
  f.Q.value = q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.05, dur / 3));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(master);
  src.start(t, Math.random() * 0.5);
  src.stop(t + dur + 0.05);
}

export const sfx = {
  tap() { tone(660, 0, 0.08, { type: 'triangle', vol: 0.15 }); },
  pop() { tone(420, 0, 0.12, { type: 'sine', vol: 0.25, to: 900 }); },
  step() { noise(0, 0.06, { vol: 0.08, freq: 500, q: 2 }); },
  sparkle() {
    [1319, 1568, 1976, 2637].forEach((f, i) => tone(f, i * 0.06, 0.25, { type: 'sine', vol: 0.12 }));
  },
  lock() { tone(330, 0, 0.12, { type: 'square', vol: 0.08 }); tone(247, 0.12, 0.18, { type: 'square', vol: 0.08 }); },
  meow() { tone(700, 0, 0.18, { type: 'triangle', vol: 0.18, to: 1100 }); tone(1100, 0.18, 0.3, { type: 'triangle', vol: 0.16, to: 600 }); },
  lamp() { tone(1800, 0, 0.04, { type: 'square', vol: 0.06 }); },
  curtain() { noise(0, 1.4, { vol: 0.25, freq: 400, sweep: 1600, q: 0.7 }); },
  fanfare() {
    [[523, 0], [659, 0.15], [784, 0.3], [1047, 0.45]].forEach(([f, t]) => {
      tone(f, t, 0.5, { type: 'sawtooth', vol: 0.06 });
      tone(f * 2, t, 0.4, { type: 'triangle', vol: 0.05 });
    });
  },
  applause(seconds = 3.2) {
    for (let i = 0; i < 140; i++) {
      const at = Math.random() * seconds;
      const fade = 1 - at / (seconds * 1.15);
      noise(at, 0.03 + Math.random() * 0.03, { vol: 0.25 * fade * (0.5 + Math.random() / 2), freq: 1200 + Math.random() * 2200, q: 1.5 });
    }
  },
  record() { tone(880, 0, 0.12, { vol: 0.15 }); },
  beep() { tone(520, 0, 0.12, { type: 'sine', vol: 0.18 }); },
};

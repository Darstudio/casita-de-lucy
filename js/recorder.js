// Grabación de voz con el micrófono (todo queda en el dispositivo) y reproducción.
import { getCtx, unlockAudio, voiceOut } from './sfx.js';

let stream = null;
let current = null; // { stop() }

export const canRecord = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);

function pickMime() {
  const opts = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg;codecs=opus'];
  for (const t of opts) if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) return t;
  return '';
}

export async function ensureMic() {
  if (stream && stream.active) return stream;
  stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: true, noiseSuppression: true },
  });
  return stream;
}

export function releaseMic() {
  if (stream) stream.getTracks().forEach((t) => t.stop());
  stream = null;
}

/** Empieza a grabar. Devuelve { stop(): Promise<{buf, type}> }. */
export async function startRecording(maxMs = 20000) {
  const s = await ensureMic();
  const mime = pickMime();
  const rec = new MediaRecorder(s, mime ? { mimeType: mime } : undefined);
  const chunks = [];
  rec.ondataavailable = (e) => e.data && e.data.size && chunks.push(e.data);
  const done = new Promise((resolve) => {
    rec.onstop = async () => {
      const type = rec.mimeType || mime || 'audio/webm';
      const blob = new Blob(chunks, { type });
      resolve({ buf: await blob.arrayBuffer(), type });
    };
  });
  rec.start();
  const timer = setTimeout(() => rec.state !== 'inactive' && rec.stop(), maxMs);
  return {
    stop() {
      clearTimeout(timer);
      if (rec.state !== 'inactive') rec.stop();
      return done;
    },
    done,
  };
}

/** Reproduce un clip {buf, type}. Resuelve cuando termina. */
export async function playClip(clip) {
  stopVoice();
  const ctx = unlockAudio() || getCtx();
  if (ctx) {
    try {
      const audio = await ctx.decodeAudioData(clip.buf.slice(0));
      return await new Promise((resolve) => {
        const src = ctx.createBufferSource();
        src.buffer = audio;
        src.connect(voiceOut());
        src.onended = () => { if (current && current.src === src) current = null; resolve(); };
        current = { src, stop: () => { try { src.stop(); } catch {} resolve(); } };
        src.start();
      });
    } catch {
      /* algunos navegadores no decodifican el formato: usamos <audio> */
    }
  }
  const url = URL.createObjectURL(new Blob([clip.buf], { type: clip.type }));
  const a = new Audio(url);
  try {
    await new Promise((resolve) => {
      a.onended = resolve;
      a.onerror = resolve;
      current = { stop: () => { a.pause(); resolve(); } };
      a.play().catch(resolve);
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function stopVoice() {
  if (current) { const c = current; current = null; c.stop(); }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

// ---------- Voz del celular (speechSynthesis) ----------
let esVoice = null;
function pickVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = speechSynthesis.getVoices();
  esVoice =
    voices.find((v) => /es[-_](CO|MX|US|419)/i.test(v.lang)) ||
    voices.find((v) => /^es/i.test(v.lang)) ||
    null;
  return esVoice;
}
if ('speechSynthesis' in window) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}

export const canSpeak = () => 'speechSynthesis' in window;

export function speak(text, emotion = 'feliz', voice = null) {
  return new Promise((resolve) => {
    if (!canSpeak()) return setTimeout(resolve, 1200 + text.length * 55);
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = (esVoice && esVoice.lang) || 'es-ES';
    if (esVoice) u.voice = esVoice;
    const tune = { feliz: [1.35, 1.05], triste: [1.1, 0.85], sorprendida: [1.5, 1.1], enojada: [1.1, 1.1], pensativa: [1.2, 0.9] };
    [u.pitch, u.rate] = tune[emotion] || [1.3, 1];
    if (voice) { u.pitch = voice.pitch; u.rate = voice.rate; }
    // iOS a veces no dispara onend: ponemos un tope de seguridad.
    const safety = setTimeout(resolve, 2500 + text.length * 110);
    u.onend = u.onerror = () => { clearTimeout(safety); resolve(); };
    current = { stop: () => { speechSynthesis.cancel(); clearTimeout(safety); resolve(); } };
    speechSynthesis.speak(u);
  });
}

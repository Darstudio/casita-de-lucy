// El teatro: guion → escenario → ensayo (con grabación) → ¡función!
import { lucyMarkup, EMOTIONS } from './lucy.js';
import { SCRIPTS, ACTING_TIPS, normalizeScript } from './scripts.js';
import { PARTNERS, partnerMarkup } from './partners.js';
import { state, save, clone, putShow, listShows, deleteShow } from './storage.js';
import { sfx } from './sfx.js';
import { canRecord, canSpeak, ensureMic, startRecording, playClip, stopVoice, speak, releaseMic } from './recorder.js';
import { starPath } from './items.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function seeded(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- Escenografías (400 x 300) ----------
export const BACKDROPS = {
  casa: {
    name: 'Sala de noche', emoji: '🛋️',
    svg: (u = '') => `
      <defs><pattern id="bdH${u}" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#4a2f6e"/><rect width="12" height="24" fill="#432a64"/></pattern></defs>
      <rect width="400" height="300" fill="url(#bdH${u})"/>
      <rect x="36" y="38" width="96" height="84" rx="4" fill="#140a30" stroke="#f3e6ff" stroke-width="5"/>
      <path d="M84 38 V122 M36 80 H132" stroke="#f3e6ff" stroke-width="3"/>
      <circle cx="108" cy="60" r="12" fill="#fff6d5"/><circle class="twinkle" cx="56" cy="56" r="1.5" fill="#fff"/><circle class="twinkle" style="animation-delay:1s" cx="62" cy="102" r="1.3" fill="#fff"/>
      <rect x="292" y="52" width="52" height="62" rx="3" fill="#ffcf4a"/><rect x="298" y="58" width="40" height="50" fill="#e0b0ff"/>
      <path d="${starPath(318, 83, 12, 5.5)}" fill="#fff"/>
      <rect x="0" y="232" width="400" height="68" fill="#7a4f2a"/>
      <path d="M0 250 H400 M0 272 H400 M80 232 V250 M200 250 V272 M310 232 V250 M130 272 V300 M260 272 V300" stroke="#5e3a1c" stroke-width="1.5"/>
      <rect x="246" y="168" width="140" height="40" rx="14" fill="#6a1b9a"/>
      <rect x="252" y="150" width="128" height="30" rx="12" fill="#7e3aa8"/>
      <rect x="238" y="178" width="20" height="44" rx="9" fill="#5b2380"/><rect x="374" y="178" width="20" height="44" rx="9" fill="#5b2380"/>
      <rect x="256" y="206" width="6" height="26" fill="#3d1b5b"/><rect x="370" y="206" width="6" height="26" fill="#3d1b5b"/>
      <circle cx="282" cy="176" r="9" fill="#ff8fb1"/><circle cx="352" cy="176" r="9" fill="#ffcf4a"/>
      <ellipse cx="200" cy="276" rx="160" ry="16" fill="#d63384" opacity=".45"/>
      <rect width="400" height="300" fill="#0b0418" opacity=".22"/>`,
  },
  castillo: {
    name: 'Castillo', emoji: '🏰',
    svg: (u = '') => `
      <defs><linearGradient id="bdC${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc2e0"/><stop offset="1" stop-color="#c9a3f0"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#bdC${u})"/>
      <circle cx="70" cy="62" r="24" fill="#fff3c4"/>
      <g fill="#fff" opacity=".85"><ellipse cx="150" cy="50" rx="30" ry="10"/><ellipse cx="170" cy="42" rx="18" ry="10"/><ellipse cx="240" cy="78" rx="26" ry="8"/></g>
      <path d="M0 230 Q100 175 200 222 T400 205 V300 H0 Z" fill="#a46bd1"/>
      <rect x="282" y="128" width="78" height="104" fill="#8e44ad"/>
      ${[282, 298, 314, 330, 346].map((x) => `<rect x="${x}" y="118" width="10" height="12" fill="#8e44ad"/>`).join('')}
      <rect x="266" y="98" width="24" height="134" fill="#6a1b9a"/><rect x="352" y="98" width="24" height="134" fill="#6a1b9a"/>
      <polygon points="262,100 278,58 294,100" fill="#d63384"/><polygon points="348,100 364,58 380,100" fill="#d63384"/>
      <path d="M278 58 V42 L292 48 L278 54 M364 58 V42 L378 48 L364 54" stroke="#4a2370" stroke-width="1.5" fill="#ffcf4a"/>
      <path d="M308 232 V202 Q321 186 334 202 V232 Z" fill="#4a2370"/>
      <rect x="273" y="130" width="10" height="16" rx="5" fill="#ffcf4a"/><rect x="359" y="130" width="10" height="16" rx="5" fill="#ffcf4a"/>
      <rect x="316" y="150" width="10" height="16" rx="5" fill="#ffcf4a"/>
      <path d="M30 240 q10 -40 0 -60 q18 10 12 60 Z" fill="#6a1b9a" opacity=".6"/>`,
  },
  bosque: {
    name: 'Bosque encantado', emoji: '🌲',
    svg: (u = '') => {
      const r = seeded(3);
      let trees = '', flies = '';
      [-10, 40, 95, 300, 350, 395].forEach((x, i) => {
        const h = 150 + (i % 3) * 25, c = i % 2 ? '#1f4d3a' : '#2a6b4f';
        trees += `<rect x="${x - 5}" y="${260 - 40}" width="10" height="40" fill="#4a2f1f"/>
          <polygon points="${x - 38},230 ${x},${260 - h} ${x + 38},230" fill="${c}"/>
          <polygon points="${x - 30},190 ${x},${250 - h} ${x + 30},190" fill="${c}"/>`;
      });
      for (let i = 0; i < 18; i++) flies += `<circle class="twinkle" style="animation-delay:${(r() * 3).toFixed(2)}s" cx="${(r() * 400).toFixed(0)}" cy="${(60 + r() * 180).toFixed(0)}" r="${(1.2 + r() * 1.5).toFixed(1)}" fill="#fff59d"/>`;
      return `
      <defs><linearGradient id="bdB${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c1b4a"/><stop offset="1" stop-color="#2f5d50"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#bdB${u})"/>
      <circle cx="200" cy="58" r="20" fill="#f3e9ff" opacity=".9"/>
      <path d="M0 240 Q200 205 400 240 V300 H0 Z" fill="#244a3c"/>
      ${trees}
      <g><rect x="150" y="236" width="6" height="14" fill="#fff"/><ellipse cx="153" cy="236" rx="13" ry="8" fill="#b57edc"/><circle cx="149" cy="234" r="2" fill="#fff"/><circle cx="157" cy="232" r="1.6" fill="#fff"/></g>
      <g><rect x="252" y="240" width="5" height="11" fill="#fff"/><ellipse cx="254.5" cy="240" rx="10" ry="6" fill="#d63384"/><circle cx="252" cy="238" r="1.5" fill="#fff"/></g>
      ${flies}`;
    },
  },
  espacio: {
    name: 'Espacio', emoji: '🪐',
    svg: (u = '') => {
      const r = seeded(11);
      let stars = '';
      for (let i = 0; i < 60; i++) stars += `<circle class="${i % 4 ? '' : 'twinkle'}" cx="${(r() * 400).toFixed(0)}" cy="${(r() * 260).toFixed(0)}" r="${(0.5 + r() * 1.4).toFixed(1)}" fill="#fff"/>`;
      return `
      <defs><linearGradient id="bdE${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0624"/><stop offset="1" stop-color="#3a1466"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#bdE${u})"/>
      ${stars}
      <circle cx="80" cy="84" r="38" fill="#b57edc"/><path d="M52 70 Q80 60 108 78" stroke="#8e44ad" stroke-width="6" fill="none" opacity=".6"/>
      <ellipse cx="80" cy="86" rx="62" ry="12" fill="none" stroke="#ffcf4a" stroke-width="4" transform="rotate(-18 80 86)"/>
      <circle cx="332" cy="58" r="14" fill="#4fc3f7"/><circle cx="326" cy="54" r="3" fill="#b3e5fc"/>
      <path d="M250 120 L300 100" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/><circle cx="300" cy="100" r="3" fill="#fff"/>
      <path d="${starPath(360, 170, 9, 4)}" fill="#ffcf4a" class="twinkle"/>
      <path d="M0 250 Q120 228 200 244 T400 236 V300 H0 Z" fill="#6a1b9a"/>`;
    },
  },
  ciudad: {
    name: 'Ciudad de noche', emoji: '🌃',
    svg: (u = '') => {
      const r = seeded(5);
      let b = '', x = -6;
      while (x < 400) {
        const w = 34 + Math.floor(r() * 30), h = 70 + Math.floor(r() * 130), y = 262 - h;
        const c = ['#3b1d6e', '#2a1452', '#4a2370'][Math.floor(r() * 3)];
        b += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
        for (let wy = y + 10; wy < 250; wy += 16) for (let wx = x + 6; wx < x + w - 8; wx += 12)
          if (r() > 0.45) b += `<rect x="${wx}" y="${wy}" width="6" height="8" fill="#ffe08a" opacity="${(0.6 + r() * 0.4).toFixed(2)}"/>`;
        x += w + 4;
      }
      return `
      <defs><linearGradient id="bdN${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140a30"/><stop offset="1" stop-color="#7a3fb0"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#bdN${u})"/>
      <circle cx="330" cy="50" r="18" fill="#fff6d5"/>
      <circle class="twinkle" cx="60" cy="40" r="1.4" fill="#fff"/><circle class="twinkle" style="animation-delay:1.2s" cx="200" cy="30" r="1.2" fill="#fff"/><circle class="twinkle" style="animation-delay:.6s" cx="120" cy="70" r="1" fill="#fff"/>
      ${b}`;
    },
  },
};

// Compañero (silencioso) de cada escenario
export const SCENE_MATE = { castillo: 'dragon', bosque: 'pajaro', espacio: 'alien', ciudad: 'mapache', casa: 'osito' };

const STEPS = ['Guion', 'Escenario', 'Ensayo', 'Función'];
const stepper = (n) =>
  `<ol class="stepper">${STEPS.map((s, i) => `<li class="${i + 1 === n ? 'on' : i + 1 < n ? 'done' : ''}">${i + 1}. ${s}</li>`).join('')}</ol>`;

export function initTheater(root, { goHome, toast }) {
  root.innerHTML = `
    <header class="bar">
      <button class="btn-icon" data-act="home" aria-label="Volver a la casa">🏠</button>
      <h2>Teatro</h2>
      <button class="btn-icon" data-act="shows" aria-label="Mis funciones">🎞️</button>
    </header>
    <div class="stage" id="stage">
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="tFold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5e1245"/><stop offset=".5" stop-color="#a8387f"/><stop offset="1" stop-color="#5e1245"/></linearGradient>
          <pattern id="tCurt" width="26" height="300" patternUnits="userSpaceOnUse"><rect width="26" height="300" fill="url(#tFold)"/></pattern>
          <linearGradient id="tBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8c4" stop-opacity=".6"/><stop offset="1" stop-color="#fff8c4" stop-opacity=".1"/></linearGradient>
        </defs>
        <g id="tBackdrop"></g>
        <rect y="252" width="400" height="48" fill="#8b5a2b"/>
        <path d="M0 266 H400 M0 282 H400 M60 252 V300 M150 266 V300 M250 252 V266 M330 266 V300" stroke="#6b3e17" stroke-width="1.5"/>
        <rect y="252" width="400" height="4" fill="#5b2d10"/>
        <rect class="dim" width="400" height="300" fill="#0b0418"/>
        <polygon class="beam" id="tBeamPoly" points="200,0 135,266 265,266" fill="url(#tBeam)"/>
        <ellipse class="spot" id="tSpot" cx="200" cy="264" rx="62" ry="9" fill="#fff8c4"/>
        <g id="tPartnerPos" transform="translate(290 264)"><g id="tPartnerAnim"><g transform="scale(.8) translate(-60 -212)"><g id="tPartner"></g></g></g></g>
        <g id="tLucyPos" transform="translate(200 264)"><g id="tLucyAnim"><g transform="scale(.85) translate(-60 -212)"><g id="tLucy"></g></g></g></g>
        <g class="curtain curtain-l"><rect x="-6" y="0" width="212" height="300" fill="url(#tCurt)"/></g>
        <g class="curtain curtain-r"><rect x="194" y="0" width="212" height="300" fill="url(#tCurt)"/></g>
        <path d="M0 0 H400 V22 ${Array.from({ length: 10 }, (_, i) => `Q${400 - i * 40 - 20} 40 ${400 - (i + 1) * 40} 22`).join(' ')} Z" fill="#7a1f5c"/>
        <path d="M0 22 ${Array.from({ length: 10 }, (_, i) => `Q${i * 40 + 20} 40 ${(i + 1) * 40} 22`).join(' ')}" stroke="#ffcf4a" stroke-width="2.5" fill="none"/>
      </svg>
      <div class="bubble" id="bubble"><b></b><span></span></div>
      <div class="overlay-title" id="ovTitle"></div>
      <div class="countdown" id="countdown"></div>
      <div class="flowers" id="flowers"></div>
    </div>
    <div class="panel" id="tPanel"></div>`;

  const $ = (s) => root.querySelector(s);
  const stage = $('#stage');
  const panel = $('#tPanel');
  const bdG = $('#tBackdrop');
  const lucyG = $('#tLucy');
  const lucyAnim = $('#tLucyAnim');

  const S = {
    script: null,
    backdrop: 'castillo',
    mode: canRecord() ? 'mic' : canSpeak() ? 'tts' : 'text',
    clips: [],
    i: 0,
    performing: false,
    token: null,
    recording: null,
    recTimer: null,
    draft: null,
    lastShow: null,
  };

  const setBackdrop = (id) => { S.backdrop = id; bdG.innerHTML = BACKDROPS[id].svg(); layout(SCENE_MATE[id]); };
  /** Reemplaza {amigo} por el nombre del compañero que está en el escenario. */
  const amigo = (text, bd = S.backdrop) => String(text).replace(/\{amigo\}/gi, PARTNERS[SCENE_MATE[bd]]?.call || 'amigo');
  const setLucy = (expr = 'feliz', look = state.look) => { lucyG.innerHTML = lucyMarkup(look, expr); };
  const curtains = (open) => stage.classList.toggle('open', open);
  const allScripts = () => [...SCRIPTS, ...state.scripts.map(normalizeScript)];
  const POS = { solo: 200, lucy: 130, partner: 288 };
  const partnerName = () => '';
  const speakerName = (sc) => sc.role || 'Lucy';

  /** El compañero de escena reacciona (sin hablar) cuando Lucy le habla. */
  function mateReact() {
    const a = $('#tPartnerAnim');
    a.classList.remove('hop', 'nod'); void a.getBBox(); a.classList.add('nod');
  }

  /** Coloca a Lucy sola en el centro, o a Lucy y su compañero de escena. */
  function layout(partnerId) {
    const duo = !!(partnerId && PARTNERS[partnerId]);
    const lx = duo ? POS.lucy : POS.solo;
    $('#tLucyPos').setAttribute('transform', `translate(${lx} 264)`);
    $('#tPartner').innerHTML = duo ? partnerMarkup(partnerId) : '';
    $('#tSpot').setAttribute('cx', duo ? 209 : 200);
    $('#tSpot').setAttribute('rx', duo ? 140 : 62);
    $('#tBeamPoly').setAttribute('points', duo ? '209,0 60,266 358,266' : '200,0 135,266 265,266');
  }

  function anim(cls) {
    lucyAnim.classList.remove('bow', 'hop');
    void lucyAnim.getBBox();
    lucyAnim.classList.add(cls);
  }

  function showBubble(who, text, side = 'solo') {
    const b = $('#bubble');
    b.style.left = (POS[side] / 400) * 100 + '%';
    b.classList.toggle('duo', side !== 'solo');
    b.querySelector('b').textContent = who ? who + ':' : '';
    b.querySelector('span').textContent = text;
    b.classList.add('show');
  }
  const hideBubble = () => $('#bubble').classList.remove('show');

  function rainFlowers() {
    const box = $('#flowers');
    for (let i = 0; i < 22; i++) {
      const f = document.createElement('span');
      f.textContent = ['🌹', '🌸', '💜', '⭐', '🌷'][i % 5];
      f.style.left = Math.random() * 92 + '%';
      f.style.animationDelay = Math.random() * 1.8 + 's';
      f.style.fontSize = 16 + Math.random() * 14 + 'px';
      box.appendChild(f);
      setTimeout(() => f.remove(), 4500);
    }
  }

  async function countdown() {
    const el = $('#countdown');
    for (const n of ['3', '2', '1']) {
      el.textContent = n; el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse');
      sfx.beep();
      await wait(700);
    }
    el.textContent = '¡Acción!'; el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse');
    await wait(450);
    el.textContent = '';
  }

  // ---------- Paso 1: guion ----------
  function renderPick() {
    S.script = null;
    setLucy();
    const cards = allScripts()
      .map((s) => {
        const custom = !SCRIPTS.includes(s);
        const who = [s.role || 'Lucy', partnerName(s)].filter(Boolean).join(' y ');
        return `<div class="card">
          <button class="card-main" data-act="pick" data-id="${esc(s.id)}">
            <span class="card-emoji">${s.emoji || '✍️'}</span>
            <span><b>${esc(s.title)}</b><small>${s.lines.length} líneas · ${esc(who)}</small></span>
          </button>
          ${custom ? `<button class="btn-icon sm" data-act="edit" data-id="${esc(s.id)}" aria-label="Editar">✏️</button><button class="btn-icon sm" data-act="delScript" data-id="${esc(s.id)}" aria-label="Borrar">🗑️</button>` : ''}
        </div>`;
      })
      .join('');
    panel.innerHTML = `${stepper(1)}
      <h3>Escoge tu guion</h3>
      <p class="muted">Una gran actriz puede interpretar a todos los personajes 🎭</p>
      <div class="cards">${cards}</div>
      <button class="btn primary wide" data-act="new">✍️ Escribir mi propio guion</button>`;
    panel.scrollTop = 0;
  }

  // ---------- Editor de guiones ----------
  function emoOptions(sel) {
    return Object.entries(EMOTIONS).map(([k, e]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${e.emoji} ${e.label}</option>`).join('');
  }

  function renderEditor() {
    const d = S.draft;
    panel.innerHTML = `
      <h3>✍️ Mi guion</h3>
      <label class="field">Título<input id="edTitle" maxlength="40" placeholder="Ej: La sirena que no sabía nadar" value="${esc(d.title)}"></label>
      <label class="field">Mi personaje<input id="edRole" maxlength="20" placeholder="Ej: Sirena" value="${esc(d.role)}"></label>
      <p class="tip">💡 En el escenario te acompañará un personaje que escucha sin hablar (depende del escenario que elijas). ¡Puedes hablarle a él!</p>
      <div id="edLines">${d.lines
        .map((l, i) => `<div class="ed-line">
          <div class="ed-row"><span class="ed-n">${i + 1}</span>
            <select class="emo" aria-label="Emoción">${emoOptions(l.emotion)}</select>
            <button class="btn-icon sm" data-act="delLine" data-i="${i}" aria-label="Borrar línea">🗑️</button></div>
          <textarea class="txt" maxlength="140" rows="2" placeholder="¿Qué dice?">${esc(l.text)}</textarea>
        </div>`)
        .join('')}</div>
      ${d.lines.length < 12 ? '<button class="btn ghost wide" data-act="addLine">➕ Agregar línea</button>' : ''}
      <div class="row"><button class="btn ghost" data-act="cancelEdit">Cancelar</button><button class="btn primary" data-act="saveScript">💾 Guardar guion</button></div>`;
  }

  function collect() {
    const d = S.draft;
    d.title = $('#edTitle').value;
    d.role = $('#edRole').value;
    d.partner = null;
    d.lines = [...panel.querySelectorAll('.ed-line')].map((el) => ({
      who: 'lucy',
      emotion: el.querySelector('.emo').value,
      text: el.querySelector('.txt').value,
    }));
  }

  // ---------- Paso 2: escenario ----------
  function renderBackdrop() {
    panel.innerHTML = `${stepper(2)}
      <h3>Escoge el escenario</h3>
      <div class="bd-grid">${Object.entries(BACKDROPS)
        .map(([id, b]) => `<button class="bd ${id === S.backdrop ? 'active' : ''}" data-act="bd" data-id="${id}">
          <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">${b.svg('t' + id)}</svg><small>${b.emoji} ${b.name}</small><span class="bd-mate">con ${PARTNERS[SCENE_MATE[id]]?.emoji || ''} ${PARTNERS[SCENE_MATE[id]]?.call || ''}</span></button>`)
        .join('')}</div>
      <div class="row"><button class="btn ghost" data-act="toPick">⬅ Guion</button><button class="btn primary" data-act="toRehearsal">Ensayar 🎙️</button></div>`;
    panel.scrollTop = 0;
  }

  // ---------- Paso 3: ensayo ----------
  function renderRehearsal() {
    const lines = S.script.lines;
    const L = lines[S.i];
    const isP = L.who === 'partner';
    const P = PARTNERS[S.script.partner];
    const emo = EMOTIONS[L.emotion] || EMOTIONS.feliz;
    if (!isP) setLucy(L.emotion);
    const has = !!S.clips[S.i];
    const lucyIdx = lines.map((l, i) => (l.who === 'partner' ? -1 : i)).filter((i) => i >= 0);
    const recCount = lucyIdx.filter((i) => S.clips[i]).length;
    let controls = '';
    if (isP) {
      controls = `<p class="muted center">Esta línea la dice ${esc(P ? P.name : 'tu compañero')}. ¡Escucha y prepárate para responder!</p>` +
        (S.mode !== 'text' && canSpeak() ? '<button class="btn" data-act="listen">▶️ Escuchar</button>' : '');
    } else if (S.mode === 'mic') {
      controls = S.recording
        ? `<button class="btn rec on" data-act="stopRec">⏹️ Listo <span id="recTime">0s</span></button>`
        : `<button class="btn rec" data-act="rec">🔴 ${has ? 'Grabar otra vez' : 'Grabar'}</button>${has ? '<button class="btn" data-act="listen">▶️ Escuchar</button>' : ''}`;
    } else if (S.mode === 'tts') {
      controls = '<button class="btn" data-act="listen">▶️ Escuchar</button>';
    } else {
      controls = '<p class="muted">Lee la línea en voz alta con la emoción indicada 😉</p>';
    }
    panel.innerHTML = `${stepper(3)}
      <div class="modes">
        <button class="${S.mode === 'mic' ? 'on' : ''}" data-act="mode" data-mode="mic" ${canRecord() ? '' : 'disabled'}>🎙️ Mi voz</button>
        <button class="${S.mode === 'tts' ? 'on' : ''}" data-act="mode" data-mode="tts" ${canSpeak() ? '' : 'disabled'}>🗣️ Voz del celular</button>
        <button class="${S.mode === 'text' ? 'on' : ''}" data-act="mode" data-mode="text">💬 Solo texto</button>
      </div>
      <div class="prompter ${isP ? 'partner-line' : ''}">
        <div class="pr-head"><span>Línea ${S.i + 1} de ${lines.length}</span><span class="chip">${emo.emoji} ${emo.label}</span></div>
        <div class="pr-who">${isP ? (P ? P.emoji + ' ' : '') + esc(speakerName(S.script, L)) : '🙋 ' + esc(speakerName(S.script, L)) + ' (tú)'}</div>
        <p class="pr-line">“${esc(amigo(L.text))}”</p>
        <p class="tip">${PARTNERS[SCENE_MATE[S.backdrop]]?.emoji || ''} Le hablas a: <b>${esc(PARTNERS[SCENE_MATE[S.backdrop]]?.name || '')}</b></p>
        ${isP ? '' : `<p class="tip">💡 ${ACTING_TIPS[L.emotion] || ACTING_TIPS.feliz}</p>`}
      </div>
      <div class="rec-controls">${controls}</div>
      <div class="line-nav">
        <button class="btn-icon" data-act="prev" ${S.i === 0 || S.recording ? 'disabled' : ''} aria-label="Línea anterior">⬅️</button>
        <div class="dots">${lines.map((l, i) => `<span class="${i === S.i ? 'cur' : ''} ${S.clips[i] ? 'ok' : ''} ${l.who === 'partner' ? 'pt' : ''}"></span>`).join('')}</div>
        <button class="btn-icon" data-act="next" ${S.i === lines.length - 1 || S.recording ? 'disabled' : ''} aria-label="Línea siguiente">➡️</button>
      </div>
      ${S.mode === 'mic' ? `<p class="muted center">Grabadas: ${recCount} de ${lucyIdx.length}${recCount < lucyIdx.length ? ' · las que falten saldrán como texto' : ' 🌟'}</p>` : ''}
      <div class="row"><button class="btn ghost" data-act="toBackdrop" ${S.recording ? 'disabled' : ''}>⬅ Escenario</button><button class="btn primary" data-act="perform" ${S.recording ? 'disabled' : ''}>🎬 ¡A escena!</button></div>`;
  }

  async function record() {
    if (S.recording) return;
    try {
      await ensureMic();
    } catch {
      toast('🎙️ No pude usar el micrófono. Usaremos la voz del celular.');
      S.mode = canSpeak() ? 'tts' : 'text';
      renderRehearsal();
      return;
    }
    panel.querySelectorAll('button').forEach((b) => (b.disabled = true));
    await countdown();
    try {
      S.recording = await startRecording();
    } catch {
      toast('No se pudo empezar a grabar 😕');
      renderRehearsal();
      return;
    }
    stage.classList.add('recording');
    const t0 = Date.now();
    renderRehearsal();
    S.recTimer = setInterval(() => {
      const el = $('#recTime');
      if (el) el.textContent = Math.floor((Date.now() - t0) / 1000) + 's';
    }, 250);
    const idx = S.i;
    const clip = await S.recording.done;
    clearInterval(S.recTimer);
    stage.classList.remove('recording');
    S.recording = null;
    if (clip.buf.byteLength > 0) { S.clips[idx] = clip; sfx.sparkle(); }
    if (root.classList.contains('active') && S.script && !S.performing) renderRehearsal();
  }

  async function listen() {
    const L = S.script.lines[S.i];
    if (L.who === 'partner') {
      showBubble(partnerName(S.script), L.text, 'partner');
      stage.classList.add('p-talking');
      await speak(L.text, L.emotion, PARTNERS[S.script.partner]?.voice);
      stage.classList.remove('p-talking');
      hideBubble();
      return;
    }
    stage.classList.add('talking');
    if (S.mode === 'mic' && S.clips[S.i]) await playClip(S.clips[S.i]);
    else if (S.mode === 'tts') await speak(amigo(L.text), L.emotion);
    stage.classList.remove('talking');
    mateReact();
  }

  // ---------- Paso 4: función ----------
  function currentShow() {
    return {
      title: S.script.title,
      role: S.script.role || 'Lucy',
      partner: S.script.partner || null,
      lines: clone(S.script.lines),
      backdrop: S.backdrop,
      look: clone(state.look),
      mode: S.mode,
      clips: S.script.lines.map((_, i) => (S.mode === 'mic' && S.clips[i]) || null),
    };
  }

  function resetStage() {
    stage.classList.remove('dark', 'talking', 'p-talking', 'recording');
    hideBubble();
    $('#ovTitle').classList.remove('show');
    curtains(true);
  }

  async function perform(show) {
    stopVoice();
    releaseMic();
    const token = {};
    S.token = token;
    S.performing = true;
    S.lastShow = show;
    const alive = () => S.performing && S.token === token;
    panel.innerHTML = `${stepper(4)}<div class="performing"><p>🎬 ¡Función en curso!</p><p class="muted">Silencio en la sala... 🤫</p><button class="btn ghost" data-act="stopShow">⏹️ Detener</button></div>`;

    hideBubble();
    curtains(false);
    await wait(900);
    if (!alive()) return;
    setBackdrop(show.backdrop);
    setLucy('feliz', show.look);
    stage.classList.add('dark');
    $('#ovTitle').innerHTML = `<small>La Casita de Lucy presenta</small>${esc(show.title)}`;
    $('#ovTitle').classList.add('show');
    sfx.fanfare();
    await wait(2200);
    if (!alive()) return;
    $('#ovTitle').classList.remove('show');
    sfx.curtain();
    curtains(true);
    await wait(1500);

    for (let i = 0; i < show.lines.length; i++) {
      if (!alive()) return;
      const L = show.lines[i];
      const fallback = () => wait(1500 + L.text.length * 60);
      if (L.who === 'partner' && show.partner) {
        showBubble(partnerName(show), L.text, 'partner');
        stage.classList.add('p-talking');
        if (show.mode !== 'text' && canSpeak()) await speak(L.text, L.emotion, PARTNERS[show.partner]?.voice);
        else await fallback();
        stage.classList.remove('p-talking');
      } else {
        setLucy(L.emotion, show.look);
        const text = amigo(L.text, show.backdrop);
        showBubble(speakerName(show), text, SCENE_MATE[show.backdrop] ? 'lucy' : 'solo');
        stage.classList.add('talking');
        const clip = show.clips && show.clips[i];
        if (show.mode === 'mic' && clip) await playClip(clip);
        else if (show.mode === 'tts') await speak(text, L.emotion);
        else await fallback();
        stage.classList.remove('talking');
        mateReact();
      }
      if (!alive()) return;
      await wait(550);
    }
    if (!alive()) return;
    hideBubble();
    setLucy('feliz', show.look);
    stage.classList.remove('dark');
    anim('bow');
    $('#tPartnerAnim').classList.remove('hop'); void $('#tPartnerAnim').getBBox(); $('#tPartnerAnim').classList.add('hop');
    sfx.applause();
    rainFlowers();
    await wait(3400);
    if (!alive()) return;
    sfx.curtain();
    curtains(false);
    await wait(1300);
    if (!alive()) return;
    S.performing = false;
    renderBravo(show);
  }

  function stopShow() {
    S.performing = false;
    S.token = null;
    stopVoice();
    resetStage();
    setLucy();
  }

  function renderBravo(show) {
    panel.innerHTML = `
      <div class="bravo"><div class="bravo-stars">⭐ ⭐ ⭐</div><h3>¡Bravo, Lucy!</h3><p>El público está de pie 👏👏👏</p></div>
      <div class="grid2">
        <button class="btn primary" data-act="again">🔁 Otra vez</button>
        ${show.savedId ? '<button class="btn" disabled>✅ Guardada</button>' : '<button class="btn" data-act="saveShow">💾 Guardar función</button>'}
        <button class="btn ghost" data-act="toPick">📜 Otro guion</button>
        <button class="btn ghost" data-act="home">🏠 Casa</button>
      </div>`;
    setTimeout(() => { curtains(true); anim('hop'); }, 400);
  }

  // ---------- Mis funciones ----------
  async function renderShows() {
    panel.innerHTML = '<h3>🎞️ Mis funciones</h3><p class="muted">Cargando…</p>';
    let shows = [];
    try { shows = await listShows(); } catch { /* sin IndexedDB */ }
    const fmt = (t) => new Date(t).toLocaleDateString('es', { day: 'numeric', month: 'short' });
    const icon = { mic: '🎙️', tts: '🗣️', text: '💬' };
    panel.innerHTML = `<h3>🎞️ Mis funciones</h3>
      ${shows.length ? `<div class="cards">${shows
        .map((s) => `<div class="card">
          <button class="card-main" data-act="playShow" data-id="${esc(s.id)}"><span class="card-emoji">${BACKDROPS[s.backdrop]?.emoji || '🎭'}</span>
          <span><b>${esc(s.title)}</b><small>${fmt(s.date)} · ${icon[s.mode] || ''}</small></span></button>
          <button class="btn-icon sm" data-act="delShow" data-id="${esc(s.id)}" aria-label="Borrar">🗑️</button></div>`)
        .join('')}</div>` : '<p class="muted">Todavía no hay funciones guardadas. ¡Haz tu primera función y guárdala! 🌟</p>'}
      <button class="btn ghost wide" data-act="toPick">⬅ Volver</button>`;
    S._shows = shows;
  }

  // ---------- Eventos ----------
  root.addEventListener('click', async (e) => {
    const t = e.target.closest('[data-act]');
    if (!t || t.disabled) return;
    const act = t.dataset.act;
    const id = t.dataset.id;
    if (act !== 'rec' && act !== 'stopRec') sfx.tap();

    switch (act) {
      case 'home':
        leave();
        goHome();
        break;
      case 'shows':
        if (S.recording) return;
        stopShow();
        renderShows();
        break;
      case 'pick':
        S.script = allScripts().find((s) => s.id === id);
        if (!S.script) return;
        S.clips = [];
        S.i = 0;
        setBackdrop(S.script.backdrop || S.backdrop);
        renderBackdrop();
        break;
      case 'new':
        S.draft = { title: '', role: '', partner: null, lines: [{ who: 'lucy', emotion: 'feliz', text: '' }, { who: 'lucy', emotion: 'sorprendida', text: '' }] };
        renderEditor();
        break;
      case 'edit':
        S.draft = clone(normalizeScript(state.scripts.find((s) => s.id === id)));
        renderEditor();
        break;
      case 'delScript':
        if (confirm('¿Borrar este guion?')) {
          state.scripts = state.scripts.filter((s) => s.id !== id);
          save();
          renderPick();
        }
        break;
      case 'addLine': {
        collect();
        const last = S.draft.lines[S.draft.lines.length - 1];
        S.draft.lines.push({ who: 'lucy', emotion: 'feliz', text: '' });
        renderEditor();
        panel.querySelectorAll('.txt')[S.draft.lines.length - 1]?.focus();
        break;
      }
      case 'delLine':
        collect();
        S.draft.lines.splice(+t.dataset.i, 1);
        renderEditor();
        break;
      case 'cancelEdit':
        renderPick();
        break;
      case 'saveScript': {
        collect();
        const d = S.draft;
        d.title = d.title.trim();
        d.role = (d.role || '').trim() || 'Lucy';
        d.lines = d.lines.map((l) => ({ ...l, text: l.text.trim() })).filter((l) => l.text);
        if (!d.title) { toast('Ponle un título a tu guion ✨'); return; }
        if (!d.lines.length) { toast('Escribe al menos una línea 📝'); return; }
        if (!d.id) { d.id = 'c' + Date.now(); d.emoji = '✍️'; d.backdrop = S.backdrop; }
        const idx = state.scripts.findIndex((s) => s.id === d.id);
        if (idx >= 0) state.scripts[idx] = d; else state.scripts.push(d);
        save();
        sfx.sparkle();
        toast('💾 ¡Guion guardado!');
        renderPick();
        break;
      }
      case 'bd':
        setBackdrop(id);
        renderBackdrop();
        break;
      case 'toPick':
        stopShow();
        renderPick();
        break;
      case 'toBackdrop':
        renderBackdrop();
        break;
      case 'toRehearsal':
        S.i = 0;
        renderRehearsal();
        break;
      case 'mode':
        S.mode = t.dataset.mode;
        stopVoice();
        renderRehearsal();
        break;
      case 'rec':
        record();
        break;
      case 'stopRec':
        S.recording && S.recording.stop();
        break;
      case 'listen':
        listen();
        break;
      case 'prev':
        stopVoice();
        S.i = Math.max(0, S.i - 1);
        renderRehearsal();
        break;
      case 'next':
        stopVoice();
        S.i = Math.min(S.script.lines.length - 1, S.i + 1);
        renderRehearsal();
        break;
      case 'perform':
        perform(currentShow());
        break;
      case 'stopShow':
        stopShow();
        S.script ? renderRehearsal() : renderShows();
        break;
      case 'again':
        perform(S.lastShow);
        break;
      case 'saveShow': {
        const s = S.lastShow;
        const rec = { ...s, id: 'f' + Date.now(), date: Date.now() };
        try {
          await putShow(rec);
          s.savedId = rec.id;
          sfx.fanfare();
          toast('🎞️ ¡Función guardada en Mis funciones!');
        } catch {
          toast('No pude guardar la función en este navegador 😕');
        }
        renderBravo(s);
        break;
      }
      case 'playShow': {
        const s = (S._shows || []).find((x) => x.id === id);
        if (s) { S.script = null; perform({ ...normalizeScript(s), savedId: s.id }); }
        break;
      }
      case 'delShow':
        if (confirm('¿Borrar esta función?')) {
          await deleteShow(id).catch(() => {});
          renderShows();
        }
        break;
    }
  });

  root.addEventListener('change', (e) => {
    if (e.target.id === 'edRole') { collect(); renderEditor(); }
  });

  function leave() {
    if (S.recording) { S.recording.stop(); S.recording = null; clearInterval(S.recTimer); }
    stopShow();
    releaseMic();
  }

  setBackdrop(S.backdrop);
  setLucy();

  return {
    async show() {
      resetStage();
      setBackdrop(S.backdrop);
      curtains(false);
      setLucy();
      renderPick();
      await wait(350);
      sfx.curtain();
      curtains(true);
      anim('hop');
    },
    leave,
  };
}

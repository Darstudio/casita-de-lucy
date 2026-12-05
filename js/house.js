// La casa de muñecas: vista de corte lateral, Lucy camina entre cuartos y la cámara hace zoom.
import { lucyMarkup } from './lucy.js';
import { state } from './storage.js';
import { sfx } from './sfx.js';
import { starPath } from './items.js';
import { yodaMarkup, CAT_NAME } from './yoda.js';

const FULL = [0, 0, 400, 640];
const FLOOR_Y = { 1: 545, 2: 360, 3: 178 };
const LUCY_SCALE = 0.34;

export const ROOMS = {
  sala: { floor: 1, x: 110, zoom: [44, 372, 262, 180], label: '🛋️ Sala' },
  vestidor: { floor: 2, x: 120, zoom: [40, 196, 168, 174], scene: 'wardrobe', label: '👗 Vestidor' },
  cuentos: { floor: 2, x: 255, zoom: [196, 198, 116, 170], scene: 'stories', label: '📚 Cuentos' },
  teatro: { floor: 3, x: 200, zoom: [70, 66, 260, 140], scene: 'theater', label: '🎭 Teatro' },
};

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function seeded(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sign(x, y, text, w = 74) {
  return `<g class="room-sign" pointer-events="none">
    <rect x="${x - w / 2}" y="${y - 10}" width="${w}" height="18" rx="9" fill="#5b2380" opacity=".9"/>
    <text x="${x}" y="${y + 3.5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">${text}</text>
  </g>`;
}

function houseMarkup() {
  const rnd = seeded(7);
  let stars = '';
  for (let i = 0; i < 36; i++) {
    const x = rnd() * 400, y = rnd() * 190, r = 0.6 + rnd() * 1.4;
    stars += `<circle class="twinkle" style="animation-delay:${(rnd() * 3).toFixed(2)}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff"/>`;
  }
  let flowers = '';
  [18, 50, 92, 140, 250, 296, 336, 376].forEach((x, i) => {
    const c = ['#b57edc', '#ff8fb1', '#8e44ad', '#e0b0ff'][i % 4];
    const y = 590 + (i % 3) * 14;
    flowers += `<g class="sway" style="animation-delay:${i * 0.3}s">
      <path d="M${x} ${y} q-2 -12 0 -22" stroke="#3e8e41" stroke-width="2" fill="none"/>
      <ellipse cx="${x - 5}" cy="${y - 10}" rx="5" ry="2.5" fill="#4caf50" transform="rotate(-30 ${x - 5} ${y - 10})"/>
      ${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(x + 5 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" cy="${(y - 24 + 5 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" r="4" fill="${c}"/>`).join('')}
      <circle cx="${x}" cy="${y - 24}" r="3" fill="#ffcf4a"/></g>`;
  });

  // escaleras
  let stairs1 = '', stairs2 = '';
  for (let i = 0; i < 9; i++) {
    const y = 545 - 20.5 * (i + 1), xc = 350 - (36 * (i + 1)) / 9;
    stairs1 += `<rect x="${(xc - 12).toFixed(1)}" y="${y.toFixed(1)}" width="26" height="6" rx="2" fill="#c08a5a" stroke="#7a4a24" stroke-width="1"/>`;
  }
  for (let i = 0; i < 8; i++) {
    const y = 360 - 19.25 * (i + 1), xc = 314 + (36 * (i + 1)) / 8;
    stairs2 += `<rect x="${(xc - 14).toFixed(1)}" y="${y.toFixed(1)}" width="26" height="6" rx="2" fill="#c08a5a" stroke="#7a4a24" stroke-width="1"/>`;
  }

  // libros del rincón de cuentos
  let books = '';
  const bc = ['#8e44ad', '#ff8fb1', '#4fc3f7', '#ffcf4a', '#3ecf8e', '#d63384', '#b57edc'];
  [258, 296, 334].forEach((y, row) => {
    let x = 216;
    for (let i = 0; i < 9; i++) {
      const w = 6 + ((i + row) % 3) * 2, h = 26 + ((i * 7 + row) % 3) * 4;
      books += `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="1" fill="${bc[(i + row * 2) % bc.length]}"/>`;
      x += w + 1.5;
    }
  });

  return `
  <defs>
    <linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f0b38"/><stop offset=".75" stop-color="#6a3aa3"/><stop offset="1" stop-color="#b48ae0"/></linearGradient>
    <pattern id="wVest" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#fde6f4"/><circle cx="9" cy="9" r="2" fill="#f6bfe0"/></pattern>
    <pattern id="wSala" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#efe2ff"/><rect width="8" height="16" fill="#e5d2fb"/></pattern>
    <pattern id="wCuentos" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#fff6dc"/><path d="${starPath(11, 11, 3, 1.3)}" fill="#ffe08a"/></pattern>
    <radialGradient id="glow"><stop offset="0" stop-color="#fff3a6" stop-opacity=".9"/><stop offset="1" stop-color="#fff3a6" stop-opacity="0"/></radialGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8c4" stop-opacity=".55"/><stop offset="1" stop-color="#fff8c4" stop-opacity="0.05"/></linearGradient>
  </defs>

  <rect width="400" height="640" fill="url(#hSky)"/>
  ${stars}
  <g class="moon"><circle cx="345" cy="62" r="22" fill="#fff6d5"/><circle cx="337" cy="56" r="4" fill="#f1e3b0"/><circle cx="352" cy="70" r="3" fill="#f1e3b0"/></g>

  <!-- jardín -->
  <rect y="551" width="400" height="89" fill="#6fbf73"/>
  <rect y="551" width="400" height="7" fill="#5aa35e"/>
  ${flowers}

  <!-- chimenea y humo -->
  <rect x="282" y="72" width="26" height="64" fill="#a0522d" stroke="#3d1b5b" stroke-width="3"/>
  <rect x="278" y="66" width="34" height="10" fill="#8b4513" stroke="#3d1b5b" stroke-width="3"/>
  <g class="smoke"><circle cx="295" cy="52" r="8" fill="#fff" opacity=".5"/><circle cx="303" cy="36" r="10" fill="#fff" opacity=".35"/><circle cx="296" cy="18" r="12" fill="#fff" opacity=".2"/></g>

  <!-- techo y ático (teatro) -->
  <polygon points="18,206 200,28 382,206" fill="#7b3fa6" stroke="#3d1b5b" stroke-width="5" stroke-linejoin="round"/>
  <polygon points="62,198 200,70 338,198" fill="#2b1043"/>
  <path d="M200 70 L184 85 L216 85 Z" fill="#3d1b5b"/>
  <polygon class="beam" points="200,86 168,180 232,180" fill="url(#beam)"/>
  <path d="M200 80 L106 168 L106 180 L148 180 Q156 132 200 100 Z" fill="#a62a6e"/>
  <path d="M200 80 L294 168 L294 180 L252 180 Q244 132 200 100 Z" fill="#a62a6e"/>
  <path d="M126 150 Q140 140 150 160 M274 150 Q260 140 250 160" stroke="#ffcf4a" stroke-width="2" fill="none"/>
  <rect x="104" y="178" width="192" height="14" fill="#a0522d" stroke="#5b2d10" stroke-width="2"/>
  <rect x="98" y="191" width="204" height="7" fill="#6b3416"/>
  <path d="${starPath(150, 120, 4, 1.7)} ${starPath(250, 118, 4, 1.7)} ${starPath(200, 98, 3, 1.3)}" fill="#ffcf4a" class="twinkle"/>
  ${sign(200, 110, '🎭 Teatro', 66)}

  <!-- cuerpo de la casa -->
  <rect x="40" y="198" width="320" height="357" fill="#f3e6ff" stroke="#3d1b5b" stroke-width="5"/>
  <rect x="42" y="198" width="316" height="7" fill="#9c5fc8"/>

  <!-- piso 2: vestidor -->
  <rect x="44" y="205" width="154" height="160" fill="url(#wVest)"/>
  <g class="vestidor-deco">
    <ellipse cx="80" cy="292" rx="22" ry="32" fill="#c9a3f0" stroke="#ffcf4a" stroke-width="4"/>
    <ellipse cx="80" cy="292" rx="16" ry="26" fill="#e8f6ff" opacity=".9"/>
    <path d="M71 278 L78 271 M70 290 L84 276" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="66" y="324" width="28" height="36" fill="#b57edc" stroke="#6a1b9a" stroke-width="2"/>
    <rect x="140" y="238" width="52" height="122" rx="3" fill="#8e44ad" stroke="#4a2370" stroke-width="2.5"/>
    <rect x="145" y="244" width="42" height="110" fill="#f6e9ff"/>
    <line x1="145" y1="254" x2="187" y2="254" stroke="#7a4a24" stroke-width="2"/>
    <path d="M150 254 L146 290 L158 290 L155 254 Z" fill="#ff8fb1"/>
    <path d="M161 254 L156 296 L170 296 L166 254 Z" fill="#b57edc"/>
    <path d="M173 254 L170 286 L183 286 L179 254 Z" fill="#ffcf4a"/>
    <rect x="148" y="320" width="16" height="10" rx="3" fill="#d63384"/><rect x="168" y="322" width="14" height="8" rx="3" fill="#6a1b9a"/>
    <path d="M110 248 L120 240 L130 248 Z" fill="#ffcf4a"/>
  </g>
  ${sign(121, 220, '👗 Vestidor')}

  <rect x="198" y="205" width="4" height="160" fill="#3d1b5b"/>

  <!-- piso 2: cuentos -->
  <rect x="202" y="205" width="104" height="160" fill="url(#wCuentos)"/>
  <rect x="212" y="226" width="86" height="112" fill="#8b5a2b" opacity=".25"/>
  ${books}
  <path d="M212 258 H298 M212 296 H298 M212 334 H298" stroke="#7a4a24" stroke-width="3"/>
  ${sign(254, 220, '📚 Cuentos', 70)}

  <!-- zona de escaleras -->
  <rect x="306" y="205" width="50" height="346" fill="#e7d6f7"/>
  ${stairs2}${stairs1}
  <path d="M322 186 L358 350 M362 360 L326 540" stroke="#7a4a24" stroke-width="2" opacity=".6"/>

  <!-- losa entre pisos -->
  <rect x="42" y="360" width="264" height="15" fill="#9c5fc8"/>
  <rect x="42" y="360" width="264" height="4" fill="#c08a5a"/>

  <!-- piso 1: sala -->
  <rect x="44" y="375" width="262" height="176" fill="url(#wSala)"/>
  <rect x="44" y="540" width="312" height="11" fill="#c08a5a"/>
  <ellipse cx="160" cy="546" rx="80" ry="5" fill="#d63384" opacity=".55"/>
  <g class="window">
    <rect x="226" y="398" width="62" height="58" rx="4" fill="#2b1043" stroke="#fff" stroke-width="4"/>
    <path d="M257 398 V456 M226 427 H288" stroke="#fff" stroke-width="3"/>
    <circle cx="242" cy="414" r="6" fill="#fff6d5"/>
    <circle class="twinkle" cx="272" cy="440" r="1.4" fill="#fff"/><circle class="twinkle" style="animation-delay:1s" cx="276" cy="410" r="1.2" fill="#fff"/>
  </g>
  <g class="frame"><rect x="78" y="402" width="44" height="52" rx="3" fill="#ffcf4a"/><rect x="83" y="407" width="34" height="42" fill="#e0b0ff"/>
    <path d="${starPath(100, 428, 11, 5)}" fill="#fff"/><text x="100" y="432" text-anchor="middle" font-size="9" font-weight="800" fill="#8e44ad">L</text></g>
  <g class="sofa">
    <rect x="60" y="490" width="108" height="34" rx="12" fill="#8e44ad"/>
    <rect x="66" y="474" width="96" height="30" rx="10" fill="#a55bc9"/>
    <rect x="52" y="486" width="18" height="40" rx="8" fill="#6a1b9a"/><rect x="158" y="486" width="18" height="40" rx="8" fill="#6a1b9a"/>
    <rect x="66" y="524" width="6" height="16" fill="#4a2370"/><rect x="156" y="524" width="6" height="16" fill="#4a2370"/>
    <circle cx="90" cy="490" r="8" fill="#ff8fb1"/><circle cx="138" cy="490" r="8" fill="#ffcf4a"/>
  </g>
  ${sign(175, 392, '🛋️ Sala', 62)}

  <!-- zonas táctiles de los cuartos -->
  <polygon class="room-hit" data-room="teatro" points="62,198 200,70 338,198" fill="transparent"/>
  <rect class="room-hit" data-room="vestidor" x="44" y="205" width="154" height="155" fill="transparent"/>
  <rect class="room-hit" data-room="cuentos" x="202" y="205" width="104" height="155" fill="transparent"/>
  <rect class="room-hit" data-room="sala" x="44" y="375" width="312" height="170" fill="transparent"/>

  <!-- objetos interactivos (encima de las zonas táctiles) -->
  <g id="lamp" class="clickable">
    <circle class="lamp-glow" cx="204" cy="452" r="46" fill="url(#glow)"/>
    <rect x="202" y="452" width="4" height="86" fill="#4a2370"/>
    <ellipse cx="204" cy="539" rx="14" ry="3" fill="#4a2370"/>
    <path d="M188 452 L196 424 L212 424 L220 452 Z" fill="#ffcf4a" stroke="#c99a1a" stroke-width="2"/>
  </g>
  <g id="gameTable" class="clickable">
    <rect x="216" y="508" width="48" height="6" rx="3" fill="#8b5a2b"/>
    <rect x="222" y="514" width="4" height="27" fill="#6b3e17"/><rect x="254" y="514" width="4" height="27" fill="#6b3e17"/>
    <rect x="221" y="499" width="12" height="9" rx="1.5" fill="#fff" stroke="#8e44ad" stroke-width="1.2" transform="rotate(-10 227 503)"/>
    <rect x="234" y="498" width="12" height="10" rx="1.5" fill="#8e44ad"/><text x="240" y="506" text-anchor="middle" font-size="6" fill="#fff">💜</text>
    <rect x="247" y="499" width="12" height="9" rx="1.5" fill="#fff" stroke="#8e44ad" stroke-width="1.2" transform="rotate(12 253 503)"/>
    ${sign(240, 486, '🃏 Memoria', 64)}
  </g>
  <g id="cat" class="clickable"><g transform="translate(282 542) scale(.6)">${yodaMarkup()}</g></g>
  <!-- Lucy -->
  <g id="houseLucy" class="clickable"><g id="houseLucyFacing"><g id="houseLucyBob">
    <g transform="scale(${LUCY_SCALE}) translate(-60 -212)"><g id="houseLucyInner"></g></g>
  </g></g></g>
  `;
}

export function initHouse(root, { onEnterScene, toast }) {
  root.innerHTML = `
    <header class="bar">
      <h1 class="logo">La Casita de Lucy</h1>
      <button class="btn-icon" id="muteBtn" aria-label="Sonido"></button>
    </header>
    <div class="house-wrap">
      <svg id="houseSvg" viewBox="${FULL.join(' ')}" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">${houseMarkup()}</svg>
    </div>
    <p class="hint">Toca un cuarto para ir ✨</p>`;

  const svg = root.querySelector('#houseSvg');
  const lucyG = svg.querySelector('#houseLucy');
  const facingG = svg.querySelector('#houseLucyFacing');
  const bobG = svg.querySelector('#houseLucyBob');
  const inner = svg.querySelector('#houseLucyInner');

  let room = 'sala';
  let floor = 1;
  let pos = { x: ROOMS.sala.x, y: FLOOR_Y[1] };
  let busy = false;
  let vb = FULL.slice();

  const drawLucy = (expr = 'feliz') => { inner.innerHTML = lucyMarkup(state.look, expr); };
  const setPos = (x, y) => { pos = { x, y }; lucyG.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`); };
  const face = (dir) => facingG.setAttribute('transform', `scale(${dir < 0 ? -1 : 1} 1)`);

  function tween(ms, fn) {
    return new Promise((resolve) => {
      const t0 = performance.now();
      const frame = (t) => {
        const k = Math.min(1, (t - t0) / ms);
        fn(k);
        k < 1 ? requestAnimationFrame(frame) : resolve();
      };
      requestAnimationFrame(frame);
    });
  }

  async function walkTo(x, y) {
    const from = { ...pos };
    const dist = Math.hypot(x - from.x, y - from.y);
    if (dist < 1) return;
    if (Math.abs(x - from.x) > 0.5) face(x - from.x);
    bobG.classList.add('walking');
    const steps = setInterval(() => sfx.step(), 240);
    await tween(dist * 8, (k) => setPos(from.x + (x - from.x) * k, from.y + (y - from.y) * k));
    clearInterval(steps);
    bobG.classList.remove('walking');
  }

  async function fade(to) {
    lucyG.style.transition = 'opacity .3s';
    lucyG.style.opacity = to;
    await wait(320);
  }

  async function goTo(name) {
    const r = ROOMS[name];
    while (floor !== r.floor) {
      if (r.floor > floor) {
        if (floor === 1) { await walkTo(350, FLOOR_Y[1]); await walkTo(314, FLOOR_Y[2]); floor = 2; }
        else { await walkTo(314, FLOOR_Y[2]); await walkTo(350, 206); await fade(0); setPos(232, FLOOR_Y[3]); await fade(1); floor = 3; }
      } else if (floor === 3) {
        await walkTo(232, FLOOR_Y[3]); await fade(0); setPos(350, 206); await fade(1); await walkTo(314, FLOOR_Y[2]); floor = 2;
      } else {
        await walkTo(314, FLOOR_Y[2]); await walkTo(350, FLOOR_Y[1]); floor = 1;
      }
    }
    await walkTo(r.x, FLOOR_Y[r.floor]);
    face(1);
    room = name;
  }

  function setViewBox(v) { vb = v.slice(); svg.setAttribute('viewBox', v.map((n) => n.toFixed(2)).join(' ')); }
  async function zoomTo(target, ms = 700) {
    const from = vb.slice();
    await tween(ms, (k) => { const e = ease(k); setViewBox(from.map((v, i) => v + (target[i] - v) * e)); });
  }

  async function handleRoom(name, sceneOverride) {
    if (busy) return;
    busy = true;
    sfx.tap();
    try {
      await goTo(name);
      const r = ROOMS[name];
      const scene = sceneOverride || r.scene;
      if (scene) {
        sfx.sparkle();
        await zoomTo(r.zoom);
        await wait(120);
        onEnterScene(scene);
      }
    } finally {
      busy = false;
    }
  }

  svg.querySelectorAll('.room-hit').forEach((el) =>
    el.addEventListener('click', () => handleRoom(el.dataset.room))
  );

  const lamp = svg.querySelector('#lamp');
  lamp.addEventListener('click', (e) => { e.stopPropagation(); lamp.classList.toggle('off'); sfx.lamp(); });

  const cat = svg.querySelector('#cat');
  cat.addEventListener('click', (e) => {
    e.stopPropagation();
    sfx.meow();
    cat.classList.remove('jump'); void cat.getBBox(); cat.classList.add('jump');
    const lines = [`😺 ¡Miau! Soy ${CAT_NAME}.`, `😼 ${CAT_NAME} te mira con cara de «¿y mi comida?»`, `😽 ${CAT_NAME} ronronea: rrrrrr…`, `🐾 ${CAT_NAME} está vigilando la casa.`];
    toast(lines[Math.floor(Math.random() * lines.length)]);
  });

  svg.querySelector('#gameTable').addEventListener('click', (e) => {
    e.stopPropagation();
    handleRoom('sala', 'memory');
  });

  lucyG.addEventListener('click', (e) => {
    e.stopPropagation();
    if (busy) return;
    const exprs = ['sorprendida', 'feliz', 'pensativa'];
    drawLucy(exprs[Math.floor(Math.random() * exprs.length)]);
    sfx.sparkle();
    bobG.classList.remove('hop'); void bobG.getBBox(); bobG.classList.add('hop');
    setTimeout(() => drawLucy(), 1400);
  });

  drawLucy();
  setPos(pos.x, pos.y);

  return {
    /** Al volver de un cuarto: aleja la cámara. */
    async show() {
      drawLucy();
      const r = ROOMS[room];
      if (r && r.zoom) {
        setViewBox(r.zoom);
        await wait(60);
        await zoomTo(FULL, 650);
      } else {
        setViewBox(FULL);
      }
    },
  };
}

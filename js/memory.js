// Juego de Memoria: parejas de accesorios, ropa y caritas de Lucy.
import { ITEMS, CATEGORIES, shade } from './items.js';
import { lucySvg, EMOTIONS } from './lucy.js';
import { state, save } from './storage.js';
import { sfx } from './sfx.js';

const LEVELS = {
  facil: { label: 'Fácil', pairs: 6, cols: 3 },
  medio: { label: 'Medio', pairs: 8, cols: 4 },
  dificil: { label: 'Difícil', pairs: 10, cols: 4 },
};

function itemFace(cat, it) {
  const c = CATEGORIES.find((k) => k.id === cat);
  const p = it.draw(it.defaultColor, shade(it.defaultColor, -0.32), shade(it.defaultColor, 0.4));
  return `<svg viewBox="${c.thumb}" xmlns="http://www.w3.org/2000/svg">${p.back || ''}${p.body || ''}${p.sleeves || ''}${p.front || ''}</svg>`;
}

function pool() {
  const faces = [];
  for (const cat of Object.keys(ITEMS)) for (const it of ITEMS[cat]) faces.push({ key: cat + ':' + it.id, html: itemFace(cat, it) });
  for (const e of Object.keys(EMOTIONS)) faces.push({ key: 'emo:' + e, html: lucySvg(state.look, e, '24 12 72 66') });
  return faces;
}

const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function initMemory(root, { goHome }) {
  root.innerHTML = `
    <header class="bar">
      <button class="btn-icon" data-act="home" aria-label="Volver a la casa">🏠</button>
      <h2>Memoria</h2>
      <button class="btn-icon" data-act="restart" aria-label="Nueva partida">🔄</button>
    </header>
    <div class="mem-levels" id="mLevels">${Object.entries(LEVELS).map(([k, l]) => `<button data-act="level" data-level="${k}">${l.label}</button>`).join('')}</div>
    <div class="mem-stats" id="mStats"></div>
    <div class="mem-grid-wrap"><div class="mem-grid" id="mGrid"></div></div>
    <div class="mem-win" id="mWin"></div>`;

  const $ = (s) => root.querySelector(s);
  const best = () => (state.memoryBest = state.memoryBest || {});
  let level = 'facil';
  let cards = [];
  let open = [];
  let lock = false;
  let moves = 0;
  let matched = 0;
  let t0 = 0;
  let timer = null;

  const secs = () => (t0 ? Math.floor((Date.now() - t0) / 1000) : 0);
  function paintStats() {
    const b = best()[level];
    $('#mStats').innerHTML = `<span>👆 ${moves} movimientos</span><span>⏱️ ${secs()} s</span><span>🏆 ${b ? b + ' mov.' : '—'}</span>`;
  }

  function newGame() {
    const L = LEVELS[level];
    clearInterval(timer);
    t0 = 0; moves = 0; matched = 0; open = []; lock = false;
    const faces = shuffle(pool()).slice(0, L.pairs);
    cards = shuffle([...faces, ...faces].map((f, i) => ({ ...f, id: i, done: false })));
    root.querySelectorAll('#mLevels button').forEach((b) => b.classList.toggle('on', b.dataset.level === level));
    const grid = $('#mGrid');
    grid.style.setProperty('--cols', L.cols);
    grid.innerHTML = cards.map((c) => `<button class="mem-card" data-act="flip" data-i="${c.id}" aria-label="Carta">
        <span class="mem-inner"><span class="mem-back">💜</span><span class="mem-front">${c.html}</span></span></button>`).join('');
    $('#mWin').classList.remove('show');
    paintStats();
  }

  function el(i) { return root.querySelector(`.mem-card[data-i="${i}"]`); }

  function flip(i) {
    const c = cards.find((x) => x.id === i);
    if (lock || c.done || open.includes(c)) return;
    if (!t0) { t0 = Date.now(); timer = setInterval(paintStats, 1000); }
    el(i).classList.add('flipped');
    sfx.tap();
    open.push(c);
    if (open.length < 2) return;
    moves++;
    const [a, b] = open;
    if (a.key === b.key) {
      a.done = b.done = true;
      open = [];
      matched++;
      setTimeout(() => { el(a.id).classList.add('matched'); el(b.id).classList.add('matched'); sfx.sparkle(); }, 250);
      if (matched === LEVELS[level].pairs) win();
    } else {
      lock = true;
      setTimeout(() => {
        el(a.id).classList.remove('flipped'); el(b.id).classList.remove('flipped');
        open = []; lock = false; sfx.pop();
      }, 850);
    }
    paintStats();
  }

  function win() {
    clearInterval(timer);
    const prev = best()[level];
    const record = !prev || moves < prev;
    if (record) { best()[level] = moves; save(); }
    setTimeout(() => {
      sfx.fanfare(); sfx.applause(2);
      $('#mWin').innerHTML = `<div class="mem-win-card">
        <div class="bravo-stars">⭐ ⭐ ⭐</div>
        <h3>¡Lo lograste!</h3>
        <p>${moves} movimientos en ${secs()} segundos</p>
        ${record ? '<p class="record">🏆 ¡Nuevo récord!</p>' : `<p class="muted">Tu récord: ${prev} movimientos</p>`}
        <div class="grid2"><button class="btn primary" data-act="restart">🔄 Otra vez</button><button class="btn ghost" data-act="home">🏠 Casa</button></div>
      </div>`;
      $('#mWin').classList.add('show');
      paintStats();
    }, 700);
  }

  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-act]');
    if (!t) return;
    switch (t.dataset.act) {
      case 'home': clearInterval(timer); sfx.tap(); goHome(); break;
      case 'restart': sfx.tap(); newGame(); break;
      case 'level': level = t.dataset.level; sfx.tap(); newGame(); break;
      case 'flip': flip(+t.dataset.i); break;
    }
  });

  return { show: newGame, leave: () => clearInterval(timer) };
}

// El vestidor: espejo con Lucy, categorías de accesorios, colores y looks guardados.
import { CATEGORIES, ITEMS, PALETTE, findItem, shade } from './items.js';
import { lucySvg } from './lucy.js';
import { state, save, clone } from './storage.js';
import { sfx } from './sfx.js';

const MAX_LOOKS = 6;

function itemThumb(cat, item, color) {
  const c = CATEGORIES.find((k) => k.id === cat);
  const p = item.draw(color, shade(color, -0.32), shade(color, 0.4));
  return `<svg viewBox="${c.thumb}" xmlns="http://www.w3.org/2000/svg">${p.back || ''}${p.body || ''}${p.sleeves || ''}${p.front || ''}</svg>`;
}

export function initWardrobe(root, { goHome, toast }) {
  root.innerHTML = `
    <header class="bar">
      <button class="btn-icon" data-act="home" aria-label="Volver a la casa">🏠</button>
      <h2>Vestidor</h2>
      <button class="btn-icon" data-act="save" aria-label="Guardar look">💾</button>
    </header>
    <div class="mirror-wrap">
      <div class="mirror"><div class="mirror-lucy" id="mirrorLucy"></div><div class="sparkles" id="sparkles"></div></div>
    </div>
    <div class="looks" id="looks"></div>
    <nav class="tabs" id="tabs">${CATEGORIES.map((c) => `<button data-cat="${c.id}"><span>${c.emoji}</span>${c.label}</button>`).join('')}</nav>
    <div class="items" id="items"></div>
    <div class="colors" id="colors"></div>`;

  const $ = (s) => root.querySelector(s);
  let cat = 'outfit';

  function renderMirror(expr = 'feliz') {
    $('#mirrorLucy').innerHTML = lucySvg(state.look, expr);
  }

  function sparkle() {
    sfx.sparkle();
    const box = $('#sparkles');
    for (let i = 0; i < 7; i++) {
      const s = document.createElement('span');
      s.textContent = ['✨', '💜', '⭐'][i % 3];
      s.style.left = 15 + Math.random() * 70 + '%';
      s.style.top = 10 + Math.random() * 70 + '%';
      s.style.animationDelay = i * 0.05 + 's';
      box.appendChild(s);
      setTimeout(() => s.remove(), 1200);
    }
    renderMirror('feliz');
  }

  function renderTabs() {
    root.querySelectorAll('#tabs button').forEach((b) => b.classList.toggle('active', b.dataset.cat === cat));
  }

  function renderItems() {
    const c = CATEGORIES.find((k) => k.id === cat);
    const sel = state.look[cat];
    let html = '';
    if (c.optional) {
      html += `<button class="item ${!sel ? 'active' : ''}" data-id=""><span class="none">🚫</span><small>Nada</small></button>`;
    }
    html += ITEMS[cat]
      .map((it) => {
        const active = sel && sel.id === it.id;
        const color = active ? sel.color : it.defaultColor;
        return `<button class="item ${active ? 'active' : ''}" data-id="${it.id}">${itemThumb(cat, it, color)}<small>${it.name}</small></button>`;
      })
      .join('');
    $('#items').innerHTML = html;
  }

  function renderColors() {
    const sel = state.look[cat];
    if (!sel) { $('#colors').innerHTML = '<p class="muted">Escoge algo para cambiarle el color 🎨</p>'; return; }
    const item = findItem(cat, sel.id);
    const list = [...new Set([item.defaultColor, ...PALETTE])];
    $('#colors').innerHTML = list
      .map((c) => `<button class="swatch ${c === sel.color ? 'active' : ''}" data-color="${c}" style="--c:${c}" aria-label="Color ${c}"></button>`)
      .join('');
  }

  function renderLooks() {
    const looks = state.looks;
    $('#looks').innerHTML = looks.length
      ? looks.map((l, i) => `<div class="look"><button class="look-btn" data-look="${i}" aria-label="Ponerme este look">${lucySvg(l, 'feliz', '18 0 84 120')}</button><button class="look-del" data-del="${i}" aria-label="Borrar look">✕</button></div>`).join('')
      : '<p class="muted">Toca 💾 para guardar tus looks favoritos</p>';
  }

  function renderAll() { renderMirror(); renderTabs(); renderItems(); renderColors(); renderLooks(); }

  root.addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (!t) return;
    if (t.dataset.act === 'home') { sfx.tap(); goHome(); return; }
    if (t.dataset.act === 'save') {
      if (state.looks.length >= MAX_LOOKS) state.looks.shift();
      state.looks.push(clone(state.look));
      save(); renderLooks(); sfx.fanfare();
      toast('💾 ¡Look guardado!');
      return;
    }
    if (t.dataset.cat) { cat = t.dataset.cat; sfx.tap(); renderTabs(); renderItems(); renderColors(); return; }
    if (t.dataset.id !== undefined && t.classList.contains('item')) {
      const id = t.dataset.id;
      if (!id) { state.look[cat] = null; sfx.pop(); renderMirror(); }
      else {
        const prev = state.look[cat];
        const item = findItem(cat, id);
        state.look[cat] = { id, color: prev && prev.id === id ? prev.color : item.defaultColor };
        sparkle();
      }
      save(); renderItems(); renderColors();
      return;
    }
    if (t.dataset.color) {
      state.look[cat].color = t.dataset.color;
      save(); sparkle(); renderItems(); renderColors();
      return;
    }
    if (t.dataset.look !== undefined) {
      state.look = clone(state.looks[+t.dataset.look]);
      save(); sparkle(); renderItems(); renderColors();
      return;
    }
    if (t.dataset.del !== undefined) {
      state.looks.splice(+t.dataset.del, 1);
      save(); sfx.pop(); renderLooks();
    }
  });

  return { show: renderAll };
}

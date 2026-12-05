// Rincón de Cuentos: biblioteca de historias con decisiones y finales para coleccionar.
import { STORIES, endingsOf } from './stories.js';
import { BACKDROPS } from './theater.js';
import { lucyMarkup } from './lucy.js';
import { partnerMarkup } from './partners.js';
import { yodaMarkup } from './yoda.js';
import { state, save } from './storage.js';
import { sfx } from './sfx.js';
import { speak, stopVoice, canSpeak } from './recorder.js';

const NARRATOR = { pitch: 1.05, rate: 0.98 };

export function initStories(root, { goHome, toast }) {
  root.innerHTML = `
    <header class="bar">
      <button class="btn-icon" data-act="home" aria-label="Volver a la casa">🏠</button>
      <h2>Rincón de Cuentos</h2>
      <button class="btn-icon" data-act="narrate" aria-label="Leer en voz alta" ${canSpeak() ? '' : 'disabled'}></button>
    </header>
    <div class="story-body" id="sBody"></div>`;

  const body = root.querySelector('#sBody');
  const narrateBtn = root.querySelector('[data-act="narrate"]');
  let story = null;
  let nodeId = null;
  let narrate = false;
  const found = (sid) => (state.endings && state.endings[sid]) || [];

  const paintNarrate = () => { narrateBtn.textContent = narrate ? '🗣️' : '🔈'; narrateBtn.classList.toggle('on', narrate); };

  function renderShelf() {
    story = null;
    stopVoice();
    body.innerHTML = `
      <div class="shelf-intro"><p>Aquí tú decides qué pasa. Cada cuento tiene varios finales… ¿los encontrarás todos?</p></div>
      <div class="books">${STORIES.map((s) => {
        const all = endingsOf(s);
        const got = found(s.id);
        return `<button class="book" data-act="open" data-id="${s.id}" style="--book:${s.color}">
          <span class="book-cover"><span class="book-emoji">${s.emoji}</span><b>${s.title}</b></span>
          <span class="book-meta">Finales: ${got.length} de ${all.length}<br>${all.map((e) => (got.includes(e.id) ? e.emoji : '❓')).join(' ')}</span>
        </button>`;
      }).join('')}</div>`;
  }

  function sceneSvg(n) {
    const bd = BACKDROPS[n.bg] || BACKDROPS.castillo;
    const cast = [];
    if (n.yoda) cast.push(`<g class="s-yoda"><g transform="scale(1.2)">${yodaMarkup({ happy: n.yoda === 'feliz' })}</g></g>`);
    if (n.lucy !== false) cast.push(`<g class="s-lucy"><g transform="scale(.82) translate(-60 -212)">${lucyMarkup(state.look, n.expr || 'feliz')}</g></g>`);
    if (n.partner) cast.push(`<g class="s-partner"><g transform="scale(.78) translate(-60 -212)">${partnerMarkup(n.partner, { sleep: n.sleep })}</g></g>`);
    const xs = { 1: [200], 2: [135, 285], 3: [80, 200, 320] }[cast.length] || [];
    return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      ${bd.svg('s')}
      <ellipse cx="200" cy="292" rx="190" ry="14" fill="#000" opacity=".12"/>
      ${cast.map((c, i) => `<g transform="translate(${xs[i]} 296)">${c}</g>`).join('')}
      ${n.dot ? `<g class="red-dot" transform="translate(${n.dot[0]} ${n.dot[1]})"><circle r="11" fill="#ff2a2a" opacity=".25"/><circle r="5" fill="#ff3b3b"/><circle r="2" fill="#fff" opacity=".8"/></g>` : ''}
    </svg>`;
  }

  function renderNode() {
    const n = story.nodes[nodeId];
    let after = '';
    if (n.ending) {
      const list = (state.endings[story.id] = found(story.id).slice());
      const isNew = !list.includes(n.ending.id);
      if (isNew) { list.push(n.ending.id); save(); }
      const total = endingsOf(story).length;
      after = `<div class="ending ${isNew ? 'new' : ''}">
          <div class="ending-emoji">${n.ending.emoji}</div>
          <small>${isNew ? '¡Nuevo final descubierto!' : 'Final'}</small>
          <b>${n.ending.title}</b>
          <span class="muted">Llevas ${list.length} de ${total} finales</span>
        </div>
        <div class="grid2"><button class="btn primary" data-act="restart">📖 Leer otra vez</button><button class="btn ghost" data-act="shelf">📚 Biblioteca</button></div>`;
      setTimeout(() => (isNew ? sfx.fanfare() : sfx.sparkle()), 250);
    } else {
      after = `<div class="choices">${n.choices.map((c) => `<button class="btn choice" data-act="go" data-to="${c.to}">${c.label}</button>`).join('')}</div>`;
    }
    body.innerHTML = `
      <div class="page turn">
        <div class="page-art">${sceneSvg(n)}</div>
        <div class="page-text"><p>${n.text}</p></div>
        ${after}
      </div>`;
    body.scrollTop = 0;
    if (narrate) speak(n.text, 'feliz', NARRATOR);
  }

  function open(id) {
    story = STORIES.find((s) => s.id === id);
    nodeId = story.start;
    sfx.sparkle();
    renderNode();
  }

  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-act]');
    if (!t || t.disabled) return;
    sfx.tap();
    switch (t.dataset.act) {
      case 'home': stopVoice(); goHome(); break;
      case 'narrate':
        narrate = !narrate;
        paintNarrate();
        if (!narrate) stopVoice();
        else if (story) speak(story.nodes[nodeId].text, 'feliz', NARRATOR);
        else toast('🗣️ Leeré los cuentos en voz alta');
        break;
      case 'open': open(t.dataset.id); break;
      case 'go': stopVoice(); nodeId = t.dataset.to; sfx.pop(); renderNode(); break;
      case 'restart': stopVoice(); nodeId = story.start; renderNode(); break;
      case 'shelf': renderShelf(); break;
    }
  });

  paintNarrate();
  return { show: renderShelf, leave: stopVoice };
}

import { state, save, clone } from './storage.js';
import { DEFAULT_LOOK } from './items.js';

// Cada vez que empieza el juego, Lucy sale con su traje de teatro (sus looks guardados se conservan).
state.look = clone(DEFAULT_LOOK);
save();
import { sfx, unlockAudio, setMuted } from './sfx.js';
import { initHouse } from './house.js';
import { initWardrobe } from './wardrobe.js';
import { initTheater } from './theater.js';
import { initStories } from './storyroom.js';
import { initMemory } from './memory.js';

const $ = (s) => document.querySelector(s);

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function show(id) {
  document.querySelectorAll('.scene').forEach((s) => s.classList.toggle('active', s.id === id));
}

const scenes = {};

function goHome() {
  ['theater', 'stories', 'memory'].forEach((k) => scenes[k]?.leave?.());
  show('house');
  scenes.house.show();
}

function enterScene(name) {
  show(name);
  scenes[name].show();
}

scenes.house = initHouse($('#house'), { onEnterScene: enterScene, toast });
scenes.wardrobe = initWardrobe($('#wardrobe'), { goHome, toast });
scenes.theater = initTheater($('#theater'), { goHome, toast });
scenes.stories = initStories($('#stories'), { goHome, toast });
scenes.memory = initMemory($('#memory'), { goHome, toast });

// Botón de sonido
const muteBtn = $('#muteBtn');
const paintMute = () => { muteBtn.textContent = state.muted ? '🔇' : '🔊'; };
paintMute();
muteBtn.addEventListener('click', () => {
  state.muted = !state.muted;
  save();
  setMuted(state.muted);
  paintMute();
  if (!state.muted) sfx.tap();
});

// Pantalla de inicio: el telón se abre
$('#intro').addEventListener('click', async () => {
  const intro = $('#intro');
  if (intro.classList.contains('opening')) return;
  unlockAudio();
  intro.classList.add('opening');
  sfx.curtain();
  setTimeout(() => sfx.sparkle(), 700);
  setTimeout(() => { show('house'); scenes.house.show(); }, 1300);
});

// Atajo para pruebas: index.html#wardrobe, #theater, #stories, #memory o #house saltan la intro.
const jump = location.hash.slice(1);
if (scenes[jump]) enterScene(jump);

// Funciona sin internet una vez instalado
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

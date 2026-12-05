// Guardado local: localStorage para datos pequeños, IndexedDB para las grabaciones.
import { DEFAULT_LOOK } from './items.js';

const KEY = 'casita-lucy-v1';
const clone = (o) => JSON.parse(JSON.stringify(o));

function defaults() {
  return { look: clone(DEFAULT_LOOK), looks: [], scripts: [], muted: false, endings: {}, memoryBest: {} };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaults();
    return { ...defaults(), ...JSON.parse(raw) };
  } catch {
    return defaults();
  }
}

export const state = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* sin almacenamiento (modo privado): el juego sigue funcionando */
  }
}

export { clone };

// ---------- IndexedDB: "Mis funciones" ----------
let dbPromise;
function db() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('Sin IndexedDB'));
      const req = indexedDB.open('casita-lucy', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('funciones', { keyPath: 'id' });
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  return dbPromise;
}

function tx(mode, fn) {
  return db().then(
    (d) =>
      new Promise((resolve, reject) => {
        const t = d.transaction('funciones', mode);
        const store = t.objectStore('funciones');
        const req = fn(store);
        t.oncomplete = () => resolve(req && req.result);
        t.onerror = () => reject(t.error);
      })
  );
}

export const putShow = (show) => tx('readwrite', (s) => s.put(show));
export const deleteShow = (id) => tx('readwrite', (s) => s.delete(id));
export const listShows = () =>
  tx('readonly', (s) => s.getAll()).then((all) => (all || []).sort((a, b) => b.date - a.date));

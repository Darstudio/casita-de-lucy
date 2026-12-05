// Service worker: primero intenta la red (para recibir actualizaciones) y si no hay internet usa la copia guardada.
const CACHE = 'casita-lucy-v4';
const FILES = [
  './', 'index.html', 'manifest.json', 'css/styles.css',
  'js/main.js', 'js/house.js', 'js/lucy.js', 'js/items.js', 'js/wardrobe.js',
  'js/theater.js', 'js/scripts.js', 'js/partners.js', 'js/yoda.js', 'js/stories.js', 'js/storyroom.js', 'js/memory.js', 'js/recorder.js', 'js/storage.js', 'js/sfx.js',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});

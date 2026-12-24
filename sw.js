// Service worker: guarda la app en el dispositivo para que abra sin internet.
// Cambia VERSION cuando publiques una actualización para refrescar la caché.
const VERSION = 'babysteps-v9';
const ASSETS = [
  './', './index.html', './config.js', './manifest.json',
  './assets/app.css?v=9', './assets/chart.umd.min.js', './assets/xlsx.full.min.js',
  './assets/icon-192.png', './assets/icon-512.png', './assets/icon-maskable-512.png', './assets/apple-touch-icon.png',
  './assets/fonts/inter-latin-400-normal.woff2', './assets/fonts/inter-latin-500-normal.woff2',
  './assets/fonts/inter-latin-600-normal.woff2', './assets/fonts/inter-latin-700-normal.woff2',
  './assets/fonts/inter-latin-800-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;          // Google (inicio de sesión y Drive) siempre va directo a internet
  const fresh = req.mode === 'navigate' || /\/(index\.html|config\.js)?$/.test(url.pathname);
  if (fresh) {
    // Primero internet (para recibir actualizaciones), si no hay conexión usa la copia guardada
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
  } else {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put(req, cp)); return res; })));
  }
});

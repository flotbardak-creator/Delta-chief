// Flotbardak Старпом — работа без интернета.
// При каждом обновлении вопросов увеличьте номер версии ниже.
const VERSION = 'starpom-v4';
const FILES = [
  './', './index.html', './questions.js', './placards.js', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'
];

// Каждый файл сохраняется отдельно: если один не скачался, остальные всё равно сохранятся.
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => Promise.all(FILES.map(f => fetch(f, {cache: 'reload'}).then(r => r.ok ? c.put(f, r) : null).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const isPage = req.mode === 'navigate';
    const hit = await cache.match(req, {ignoreSearch: true}) ||
                (isPage ? (await cache.match('./index.html')) || (await cache.match('./')) : undefined);
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(isPage ? './index.html' : req, res.clone());
      return res;
    });
    if (hit) { net.catch(() => {}); return hit; }
    try { return await net; }
    catch (err) {
      const fallback = isPage ? await cache.match('./index.html') : undefined;
      return fallback || Response.error();
    }
  })());
});

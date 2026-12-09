// Delta Chief mate (Flotbardak) — работа без интернета.
// При каждом обновлении файлов увеличьте номер версии ниже.
const PREFIX = 'delta-chief-';
const VERSION = PREFIX + 'v6';
const FILES = [
  './', './index.html', './questions.js', './placards.js', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'
];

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
      // Удаляем только СВОИ старые версии. Кэши других приложений на этом же сайте не трогаем.
      .then(keys => Promise.all(keys.filter(k => k !== VERSION && (k.startsWith(PREFIX) || k.startsWith('starpom-'))).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Есть интернет — берём свежий файл с сайта (и сохраняем его).
// Нет интернета или сеть не отвечает 4 секунды — берём сохранённый.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const isPage = req.mode === 'navigate';
  const key = isPage ? './index.html' : req;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const cached = async () => (await cache.match(key, {ignoreSearch: true})) ||
                               (isPage ? await cache.match('./') : undefined);
    const net = fetch(req, {cache: 'no-cache'}).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(key, res.clone());
      return res;
    });
    const timeout = new Promise(r => setTimeout(r, 4000));
    try {
      const res = await Promise.race([net, timeout.then(() => { throw 0; })]);
      if (res) return res;
    } catch (_) {}
    net.catch(() => {});
    return (await cached()) || net.catch(() => Response.error());
  })());
});

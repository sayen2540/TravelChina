const C = 'szhk-v1';
const FILES = ['./', 'index.html', 'style.css?v=1', 'app.js?v=1', 'data.js?v=1', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'img/d3.jpg', 'img/d4.jpg', 'img/d5.jpg', 'img/d6.jpg', 'img/d7.jpg', 'img/hero.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const cp = res.clone(); caches.open(C).then(c => c.put(e.request, cp)); return res; }).catch(() => caches.match('index.html'))));
});

// Guia de Leonida: works offline once opened. Page and data refresh from the network first;
// map tiles and libraries come from the cache first because they never change.
const V = 'leonida-2026-12-10b';
const SHELL = ["./", "index.html", "manifest.webmanifest", "lib/leaflet.css", "lib/MarkerCluster.css", "lib/leaflet.js", "lib/leaflet.markercluster.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/favicon.png", "data/cap1.json", "data/cap2.json", "data/cap3.json", "data/index.json", "data/nodes.json", "t/0/0_0.jpg", "t/1/0_0.jpg", "t/1/0_1.jpg", "t/1/1_0.jpg", "t/1/1_1.jpg", "t/2/0_0.jpg", "t/2/0_1.jpg", "t/2/0_2.jpg", "t/2/0_3.jpg", "t/2/1_0.jpg", "t/2/1_1.jpg", "t/2/1_2.jpg", "t/2/1_3.jpg", "t/2/2_0.jpg", "t/2/2_1.jpg", "t/2/2_2.jpg", "t/2/2_3.jpg"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const fresh = u.origin === location.origin && (u.pathname.endsWith('/') || /\.(html|json|webmanifest)$/.test(u.pathname));
  if (fresh) {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res; })
      .catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
    return res;
  })));
});

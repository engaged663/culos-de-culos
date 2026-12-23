// Guarda el juego en el navegador: tras la primera visita abre al momento aunque el servidor tarde en responder.
const C = 'cdc-mxzr4jpe', FILES = ["./","main.css?mxzr4jpe","main.js?mxzr4jpe","fonts/lilita.woff2","fonts/nunito.woff2"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(FILES))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('cdc-') && x !== C).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') { // versión nueva si responde pronto; si no, la guardada
    e.respondWith((async () => { const saved = await caches.match('./', { cacheName: C }); if (!saved) return fetch(e.request); const net = fetch(e.request).then((r) => (r.ok ? r : saved)); net.catch(() => {}); return Promise.race([net.catch(() => saved), new Promise((r) => setTimeout(() => r(saved), 1500))]); })()); return;
  }
  e.respondWith(caches.match(e.request, { cacheName: C }).then((r) => r || fetch(e.request)));
});

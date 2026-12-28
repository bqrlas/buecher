// Speichert die App auf dem Handy, damit sie auch ohne Internet laeuft.
const NAME = 'buecher-', CACHE = NAME + '16e55811';
const DATEIEN = ['./', 'app.js', 'cover-anfang-1.jpg', 'cover-anfang-2.jpg', 'cover-anfang-3.jpg', 'cover-anfang-4.jpg', 'cover-benehmen.jpg', 'cover-fatawa-1.jpg', 'cover-fatawa-2.jpg', 'cover-grundlagen.jpg', 'daten.js', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maske-512.png', 'manifest.webmanifest', 'schrift-amiri.woff2', 'schrift-fraunces-kursiv.woff2', 'schrift-fraunces-mittel.woff2', 'schrift-fraunces.woff2', 'schrift-manrope-fett.woff2', 'schrift-manrope-mittel.woff2', 'schrift-manrope.woff2', 'schrift-ruqaa.woff2', 'stil.css'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(DATEIEN.map((d) => fetch(new Request(d, { cache: 'reload' })).then((r) => (r.ok ? c.put(d, r) : null)).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  // nur eigene alte Speicher loeschen, andere Apps auf derselben Adresse bleiben unberuehrt
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith(NAME) && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  const seite = e.request.mode === 'navigate';
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const da = await c.match(seite ? './' : e.request, { ignoreSearch: true });
    if (da) return da;
    const r = await fetch(e.request);
    if (r.ok) c.put(seite ? './' : e.request, r.clone());
    return r;
  }));
});

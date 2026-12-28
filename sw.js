/* Keeps the sign-in page and the locked game on the device so it opens without data. */
const NAME = 'gamingbet-0d144cdc38', FILES = ["./","lite/","full.bin","lite.bin","study.bin","manifest.webmanifest","icon-192.png","icon-512.png","fonts/titan-one.woff2","fonts/mulish.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => Promise.all(FILES.map(f => fetch(new Request(f + '?v=0d144cdc38', { cache: 'reload' })).then(r => { if (!r.ok) throw new Error(f); return c.put(f, r); })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('gamingbet-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});

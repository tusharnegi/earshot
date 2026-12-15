// Offline support. The page is always fetched fresh when there is a connection, so updates show up straight away;
// the piano samples and icons come from the cache. Change SHELL if any of those files change.
const SHELL = 'earshot-shell-1';
const FILES = ['./', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
for (let m = 36; m <= 84; m += 3) FILES.push(`samples/piano/${m}.m4a`);

self.addEventListener('install', e => e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('earshot-') && k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;    // songs and artwork go straight to the network
  if (r.mode === 'navigate'){
    e.respondWith(fetch(r.url, { cache:'no-cache' })
      .then(res => { if (res.ok){ const copy = res.clone(); e.waitUntil(caches.open(SHELL).then(c => c.put('./', copy))); } return res; })
      .catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r)));
});

/* Chatsmith service worker: works offline after the first visit. */
const VERSION = 'mxlvyve6';
const CACHE = `chatsmith-${VERSION}`;
const CORE = ['/', '/app/', '/generators/', '/texting-story-maker/', '/chat-video-maker/', '/404.html', '/site.webmanifest', '/favicon.svg', '/icon-192.png', '/icon-512.png', '/assets/site.css?v=mxlvyve6', '/assets/studio.js?v=mxlvyve6', '/assets/pwa.js?v=mxlvyve6'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('chatsmith-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // pages: network first so updates show at once, cached copy when offline
    e.respondWith(fetch(req, { cache: 'no-cache' }).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match(url.pathname.startsWith('/app') ? '/app/' : '/') || caches.match('/404.html'))));
    return;
  }
  // assets: cache first, then network (and keep a copy)
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; })));
});

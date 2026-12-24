/* Ludo Multiplayer service worker: offline-first. Bump VERSION when you change any file. */
const VERSION = 'ludo-v4';
const CORE = ['./', './index.html', './config.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './favicon-32.png'];
const RUNTIME_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net', 'unpkg.com'];
const OFFLINE_HTML = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:18px system-ui;background:#0C111F;color:#EAEEF8;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;padding:24px"><p>افتح اللعبة مرة واحدة مع الإنترنت ليتم تخزينها، ثم تعمل بدون إنترنت.<br><small>Open the game once while online so it can be saved.</small></p>';

self.addEventListener('install', e => {
  /* cache each file on its own so one missing file cannot break the install */
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  if (!sameOrigin && !RUNTIME_HOSTS.includes(url.hostname)) return;

  if (req.mode === 'navigate') {
    /* open from the saved copy first (works with no network at all), refresh it in the background */
    const update = fetch(req).then(r => { if (r.ok && !r.redirected) return caches.open(VERSION).then(c => c.put('./index.html', r.clone())); }).catch(() => {});
    e.waitUntil(update);
    e.respondWith(caches.match('./index.html', { ignoreSearch: true }).then(hit => hit || update.then(() => caches.match('./index.html')).then(h2 => h2 || fetch(req)).catch(() => new Response(OFFLINE_HTML, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } }))));
    return;
  }
  if (sameOrigin && /\/(config\.js|sw\.js)$/.test(url.pathname)) {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return r; }).catch(() => caches.match(req)));
    return;
  }
  e.respondWith(caches.open(VERSION).then(cache => cache.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) cache.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  })));
});

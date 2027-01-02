const CACHE = 'hzf-studio-v21';
const CACHE = 'hzf-studio-v22';
const FILES = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './css/hzf-base.css',
  './js/legacy/01-legacy.js',
  './js/legacy/02-legacy.js',
  './js/legacy/03-legacy.js',
  './js/legacy/04-legacy.js',
  './js/legacy/05-legacy.js',
  './js/legacy/06-legacy.js',
  './js/legacy/07-legacy.js',
  './js/templates/registry.js',
  './js/ai/permissions.js',
  './js/motion/engine.js',
  './js/motion/presets.js',
  './assets/curtains.webp',
  './assets/swipe_pill.webp',
  './assets/action_bar.webp',
  './assets/chevron.webp',
  './assets/icon_like.webp',
  './assets/icon_comment.webp',
  './assets/icon_reshare.webp',
  './assets/icon_share.webp',
  './assets/icon_save.webp'
];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES).catch(() => {})));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const url = e.request.url || '';
  if (e.request.mode === 'navigate' || url.endsWith('index.html') || url.endsWith('manifest.json')) {
    e.respondWith(
      fetch(e.request).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => caches.match(e.request))
    );
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});

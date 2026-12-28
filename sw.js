const CACHE = 'hzf-studio-v13';
const FILES = [
  './',
  './index.html',
  './manifest.json',
  './hzf_custom_emojis.js',
  './assets/icon-192.png',
  './assets/icon-512.png',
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
  if (e.request.mode === 'navigate' || url.endsWith('index.html') || url.endsWith('hzf_custom_emojis.js') || url.endsWith('manifest.json')) {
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

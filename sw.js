const CACHE = 'hzf-studio-v3';
const FILES = [
  './',
  './index.html',
  './manifest.json',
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
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));

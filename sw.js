const CACHE_NAME = 'record-cache-v1';
const urlsToCache = [
  '/date/',
  '/date/index.html',
];

self.addEventListener('install', event => {
  self.skipWaiting(); // 新缓存装好后，不用等旧标签页关闭
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim()) // 立刻接管所有页面
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
})

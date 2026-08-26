const CACHE_NAME = 'jecrc-attendance-v1';
const ASSETS = [
  './index.html',
  './css/main.css',
  './js/app.js',
  './js/config.js',
  './js/db.js',
  './js/engine.js',
  './js/timetableEngine.js',
  './js/ocrParser.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

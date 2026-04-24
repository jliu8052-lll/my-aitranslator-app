const CACHE_NAME = 'ai-translator-v1';
const urlsToCache = [
  './ai_translator.html',
  './app.js',
  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  // 只拦截同源（本地）的请求，API 请求直接放行
  if (event.request.url.startsWith(self.location.origin)) {
    event.respondWith(
      caches.match(event.request)
        .then(response => {
          // 如果在缓存中找到匹配的响应，则返回缓存的值
          if (response) {
            return response;
          }
          return fetch(event.request);
        })
    );
  }
});
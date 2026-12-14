// Cache simples para o protótipo abrir como app (PWA). Rede primeiro, cache se offline.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.url.includes('/api/')) return;
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open('agende-v1').then((k) => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});

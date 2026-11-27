const CACHE = 'ppc-shell-v4';
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith('ppc-shell-') && k !== CACHE).map(k => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || req.mode !== 'navigate' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(fetch(req, {cache: 'no-store'}).catch(() => new Response('인터넷 연결을 확인한 후 다시 실행해 주세요.', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}})));
});

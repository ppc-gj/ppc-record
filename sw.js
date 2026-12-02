const CACHE = 'ppc-shell-v7';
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

importScripts('https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.5/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyAmW59DTkPCXVHnmIQA6_vU8gh-mVn-HTs",projectId:"ppcgj-a1828",messagingSenderId:"649640772254",appId:"1:649640772254:web:49a7a94b9dc2c8b487318f"});
const messaging = firebase.messaging();
// FCM notification payloads are displayed automatically in the background.
// Display data-only messages explicitly, avoiding duplicate notifications.
messaging.onBackgroundMessage(payload => {
  if (payload.notification) return;
  const data = payload.data || {};
  return self.registration.showNotification(data.title || 'PPC 알림', {
    body: data.body || '', icon: './ppc-icon-192.png',
    data: {url: self.location.origin + '/'}
  });
});

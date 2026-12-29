/* DYB 대진표 — 오프라인 캐시 해제(클린업) Service Worker
   캐시를 저장하지 않고, 기존 캐시와 이 Service Worker 등록을 스스로 제거합니다.
   fetch 핸들러가 없으므로 모든 요청은 항상 온라인 네트워크에서 최신 버전을 직접 불러옵니다. */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
      .then(() => self.registration.unregister())
  );
});

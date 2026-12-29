/* 이슈 #508: 앱 화면이 https://renew-alpha.pages.dev/로 옮겨 갔다. 예전 서비스 워커를 이것으로 바꾼 뒤 스스로 해제하고 저장된 화면 파일을 지운다. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys()
    .then((ks) => Promise.all(ks.map((k) => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then((cs) => cs.forEach((c) => { try { c.navigate(c.url); } catch (err) { /* 무시 */ } })),
));

// شبرا البهو — service worker مستقل
// الشبكة الأول دايمًا للصفحة نفسها، والكاش للطوارئ بس (عشان مفيش نسخة قديمة تعلق)
const CACHE = 'shubra-shell-v5';
const SHELL = ['./', './manifest.webmanifest', './icon-192-v2.png', './icon-512-v2.png'];
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL).catch(() => {})));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.indexOf('shubra-shell-') === 0 && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url; try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== location.origin) return;
  const BASE = new URL('./', self.location).pathname;
  if (!url.pathname.startsWith(BASE)) return;
  if (/\.apk$/i.test(url.pathname)) return;
  const isDoc = req.mode === 'navigate' || /(^|\/)index\.html$/i.test(url.pathname) || url.pathname === BASE;
  if (isDoc) {
    // الصفحة: نجيبها من الشبكة دايًا، والكاش بس لو النت قطع
    e.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          if (res && res.ok) { const cp = res.clone(); caches.open(CACHE).then((c) => c.put('./', cp)).catch(() => {}); }
          return res;
        })
        .catch(() => caches.match('./', { ignoreSearch: true }).then((r) => r || caches.match('./index.html', { ignoreSearch: true })))
    );
    return;
  }
  e.respondWith(
    fetch(req).then((res) => {
      if (res && res.ok) { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(req, cp)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }))
  );
});


/* ===== إشعارات الويب (Web Push) ===== */
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: 'شبرا البهو', body: e.data ? e.data.text() : '' }; }
  var title = d.title || 'شبرا البهو';
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || '',
    icon: './icon-192-v2.png',
    badge: './icon-192-v2.png',
    dir: 'rtl',
    lang: 'ar',
    tag: d.tag || 'shubra',
    renotify: true,
    data: { url: d.url || './' }
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var u = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].url.indexOf(self.registration.scope) === 0) { list[i].focus(); if (list[i].navigate) list[i].navigate(u); return; }
    }
    return clients.openWindow(u);
  }));
});

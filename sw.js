self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', (event) => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (_) { d = { body: (event.data && event.data.text()) || '' }; }
  const title = d.title || 'إيلاف شات';
  const body = d.body || 'رسالة جديدة';
  event.waitUntil(
    self.registration.showNotification(title, {
      body: body,
      icon: 'icon-512.png',
      badge: 'icon-512.png',
      dir: 'rtl',
      lang: 'ar',
      tag: d.conv || 'elaf',
      renotify: true,
      data: { conv: d.conv || null, url: './' }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ('focus' in c) { try { c.navigate('./'); } catch (_) {} return c.focus(); }
      }
      if (self.clients.openWindow) return self.clients.openWindow('./');
    })
  );
});

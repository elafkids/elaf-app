self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', (event) => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (_) { d = { body: (event.data && event.data.text()) || '' }; }
  const isCall = d.type === 'call';
  const title = d.title || 'إيلاف شات';
  const body = d.body || (isCall ? 'مكالمة واردة' : 'رسالة جديدة');
  const opts = {
    body: body,
    icon: 'icon-512.png',
    badge: 'icon-512.png',
    dir: 'rtl',
    lang: 'ar',
    tag: isCall ? ('call-' + (d.conv || 'x')) : (d.conv || 'elaf'),
    renotify: true,
    requireInteraction: !!isCall,
    silent: false,
    data: { conv: d.conv || null, peer: d.peer || null, caller: d.caller || null, url: './', call: isCall }
  };
  if (isCall) opts.vibrate = [500, 300, 500, 300, 500, 300, 500];
  event.waitUntil(self.registration.showNotification(title, opts));
});

self.addEventListener('notificationclick', (event) => {
  const data = event.notification.data || {};
  event.notification.close();
  const url = './' + (data.conv ? ('?callconv=' + encodeURIComponent(data.conv) + (data.peer ? '&callpeer=' + encodeURIComponent(data.peer) : '') + (data.caller ? '&caller=' + encodeURIComponent(data.caller) : '')) : '');
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      if (list.length) {
        const c = list[0];
        try { c.postMessage({ type: 'open-call', conv: data.conv, peer: data.peer, caller: data.caller }); } catch (_) {}
        try { c.navigate(url); } catch (_) {}
        return c.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(url);
    })
  );
});

const EL_SHELL = 'elaf-shell-v1';
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;
  // مسارات مش تابعة لإيلاف شات (زي تطبيق شبرا البهو) متتلمسش خالص
  if (url.pathname.indexOf('/shubra/') !== -1) return;
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then((res) => {
        try {
          const copy = res.clone();
          caches.open(EL_SHELL).then(async (c) => {
            await c.put(req, copy);
            // keep only the newest shell entry so the cache cannot grow with every ?u= update
            const keys = await c.keys();
            for (const k of keys) { if (k.url !== req.url) { try { await c.delete(k); } catch (_) {} } }
          });
        } catch (_) {}
        return res;
      }).catch(() => caches.match(req).then((r) => r || caches.match('./index.html')).then((r) => r || new Response('<!doctype html><meta charset="utf-8"><h1>إيلاف</h1><p>مفيش نت دلوقتي. افتح التطبيق لما النت يرجع.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })))
    );
  }
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.indexOf('elaf-shell-') === 0 && k !== EL_SHELL).map((k) => caches.delete(k)))));
});

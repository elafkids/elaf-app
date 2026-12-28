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

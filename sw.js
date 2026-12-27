/* Shows notifications and opens the right deal when one is tapped. It stores nothing and never touches page loads. */
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('push', e => {
  let n = {}; try { n = e.data.json() } catch { /* shown with the default words */ }
  e.waitUntil(self.registration.showNotification(n.title || 'Neemo', { body: n.body || 'Something changed on one of your deals.', tag: n.tag, renotify: !!n.tag, icon: 'icon-192.png', badge: 'badge.png', data: { path: n.path || '/app/notifications' } }))
})
self.addEventListener('notificationclick', e => {
  e.notification.close(); const raw = e.notification.data && e.notification.data.path, path = /^\/(app|admin)(\/[\w/-]*)?$/.test(raw) ? raw : '/app'
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => { const w = l.find(c => c.url.startsWith(self.registration.scope)); if (w) { w.postMessage({ go: path }); return w.focus() } return self.clients.openWindow(self.registration.scope + '#' + path) }))
})

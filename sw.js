// Retired service worker. The app now lives under /app/ with its own worker.
// Browsers that installed the old app at this address fetch this file, which clears the old caches
// and removes itself so the landing page and the new app load normally.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key)
    await self.registration.unregister()
    const clients = await self.clients.matchAll({ type: 'window' })
    for (const client of clients) client.navigate(client.url)
  })())
})

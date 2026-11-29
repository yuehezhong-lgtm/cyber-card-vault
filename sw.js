/* Replaced with the local asset list and revision by build-pwa.mjs. */
const revision = "dc66219dd0959ff7c81b"
const assets = ["./THIRD-PARTY-LICENSES.txt","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./manifest.en.webmanifest","./manifest.webmanifest","./vault.svg"]
const prefix = 'cyber-card-vault:' + self.registration.scope + ':'
const name = prefix + revision
const index = new URL('./index.html', self.registration.scope).href
const urls = assets.map(path => new URL(path, self.registration.scope).href)
const local = new Set(urls)

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(name)
    await cache.addAll(urls.map(url => new Request(url, {cache: 'reload'})))
    await self.skipWaiting()
  })())
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== name).map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  const isHome = request.mode === 'navigate' &&
    (url.origin + url.pathname === index || url.origin + url.pathname === self.registration.scope)
  if (!isHome && !local.has(url.href)) return
  event.respondWith((async () => {
    const cache = await caches.open(name)
    return (await cache.match(isHome ? index : request.url)) || fetch(request)
  })())
})


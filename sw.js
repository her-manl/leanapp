// Bump CACHE_VERSION whenever you want phones to drop every old cached file at once.
const CACHE_VERSION = 'v3'
const CACHE_NAME = `leanlift-offline-${CACHE_VERSION}`
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon.svg',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
]

globalThis.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)))
  globalThis.skipWaiting()
})

globalThis.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)),
    )),
  )
  globalThis.clients.claim()
})

// Pages: network first so a fresh upload shows on the next open; cached copy when offline.
// Everything else: cached copy first, refreshed in the background.
globalThis.addEventListener('fetch', event => {
  const { request } = event

  if (request.method !== 'GET' || new URL(request.url).origin !== globalThis.location.origin) {
    return
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          const copy = response.clone()

          caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy))

          return response
        })
        .catch(() => caches.match('./index.html')),
    )

    return
  }

  event.respondWith(
    caches.match(request).then(cached => {
      const network = fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone()

            caches.open(CACHE_NAME).then(cache => cache.put(request, copy))
          }

          return response
        })
        .catch(() => cached)

      return cached || network
    }),
  )
})

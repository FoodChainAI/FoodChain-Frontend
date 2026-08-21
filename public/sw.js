// FoodChain AI Service Worker — offline-first for catalogue and offers
const CACHE_NAME = 'foodchain-v1';
const STATIC_ASSETS = [
  '/',
  '/catalogue',
  '/manifest.json',
];

// Resources to cache on first fetch
const CACHEABLE_PATTERNS = [
  /\/api\/v1\/offers/,
  /\/api\/v1\/products/,
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Cache-first for API catalogue/offers (stale-while-revalidate)
  if (CACHEABLE_PATTERNS.some((p) => p.test(url.pathname))) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        const networkFetch = fetch(request)
          .then((res) => {
            if (res.ok) cache.put(request, res.clone());
            return res;
          })
          .catch(() => cached);
        return cached ?? networkFetch;
      })
    );
    return;
  }

  // Network-first for everything else (navigation, mutations)
  if (request.method !== 'GET') return;

  event.respondWith(
    fetch(request).catch(() => caches.match(request))
  );
});

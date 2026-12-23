// 21dev.org Service Worker
const CACHE_NAME = '21dev-v3';
const ASSET_CACHE = '21dev-assets-v1';
const MAX_PAGES = 30; // pages kept for offline reading
const OFFLINE_URL = '/offline.html';

// Assets to cache immediately on install
const PRECACHE_ASSETS = [
  '/',
  '/favicon.svg',
  '/offline.html',
];

// Install event - precache essential assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME && name !== ASSET_CACHE)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// Fetch event - network first, fallback to cache
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') return;

  // Skip cross-origin requests
  if (!event.request.url.startsWith(self.location.origin)) return;

  const url = new URL(event.request.url);

  // Hashed build assets and fonts never change: cache first.
  if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/fonts/')) {
    event.respondWith(
      caches.open(ASSET_CACHE).then((cache) =>
        cache.match(event.request).then(
          (hit) =>
            hit ||
            fetch(event.request).then((res) => {
              if (res.status === 200) cache.put(event.request, res.clone());
              return res;
            })
        )
      )
    );
    return;
  }

  // Everything else: network first; keep only the last MAX_PAGES pages.
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.status === 200 && event.request.mode === 'navigate') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(async (cache) => {
            await cache.put(event.request, copy);
            const keys = await cache.keys();
            const pages = keys.filter((k) => !PRECACHE_ASSETS.includes(new URL(k.url).pathname));
            for (const k of pages.slice(0, Math.max(0, pages.length - MAX_PAGES))) cache.delete(k);
          });
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === 'navigate') return caches.match(OFFLINE_URL);
          return new Response('Offline', { status: 503 });
        })
      )
  );
});

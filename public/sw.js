/* Time Hoppers offline support.
 * - Pictures (scenes and photos) are saved on first visit so stories work in the car.
 * - The app page is fetched fresh when online and falls back to the saved copy offline.
 * - Built JS/CSS files have unique names, so saved copies are safe to reuse.
 * Bump CACHE_VERSION when the picture list changes.
 */
const CACHE_VERSION = 'v3';
const APP_CACHE = `time-hoppers-app-${CACHE_VERSION}`;
const MEDIA_CACHE = `time-hoppers-media-${CACHE_VERSION}`;

const CORE_FILES = ['/', '/manifest.webmanifest', '/icon.svg'];

// Keep in sync with public/scenes and public/photos (a test checks this).
const MEDIA_FILES = [
  '/scenes/apollo-crew.jpg',
  '/scenes/apollo-lander.jpg',
  '/scenes/apollo-moonwalk.jpg',
  '/scenes/apollo-saturnv.jpg',
  '/scenes/apollo-splashdown.jpg',
  '/scenes/china-forbidden-city.jpg',
  '/scenes/china-greatwall.jpg',
  '/scenes/china-inventions.jpg',
  '/scenes/china-silkroad.jpg',
  '/scenes/china-terracotta.jpg',
  '/scenes/egypt-hieroglyphs.jpg',
  '/scenes/egypt-mummies.jpg',
  '/scenes/egypt-nile.jpg',
  '/scenes/egypt-pharaoh.jpg',
  '/scenes/egypt-pyramids.jpg',
  '/scenes/greece-acropolis.jpg',
  '/scenes/greece-agora.jpg',
  '/scenes/greece-myths.jpg',
  '/scenes/greece-olympia.jpg',
  '/scenes/greece-thinkers.jpg',
  '/scenes/inca-cusco.jpg',
  '/scenes/inca-machu-picchu.jpg',
  '/scenes/inca-quipu.jpg',
  '/scenes/inca-roads.jpg',
  '/scenes/inca-terraces.jpg',
  '/scenes/rome-aqueduct.jpg',
  '/scenes/rome-dig.jpg',
  '/scenes/rome-forum.jpg',
  '/scenes/rome-pompeii-street.jpg',
  '/scenes/rome-vesuvius.jpg',
  '/scenes/texas-alamo.jpg',
  '/scenes/texas-caddo.jpg',
  '/scenes/texas-cowboys.jpg',
  '/scenes/texas-space.jpg',
  '/scenes/texas-spindletop.jpg',
  '/scenes/titanic-iceberg.jpg',
  '/scenes/titanic-palace.jpg',
  '/scenes/titanic-rescue.jpg',
  '/scenes/titanic-shipyard.jpg',
  '/scenes/titanic-wreck.jpg',
  '/scenes/vikings-explorers.jpg',
  '/scenes/vikings-longship.jpg',
  '/scenes/vikings-runes.jpg',
  '/scenes/vikings-traders.jpg',
  '/scenes/vikings-village.jpg',
  '/scenes/wright-bike-shop.jpg',
  '/scenes/wright-first-flight.jpg',
  '/scenes/wright-gliders.jpg',
  '/scenes/wright-legacy.jpg',
  '/scenes/wright-wind-tunnel.jpg',
  '/photos/apollo-crew-real.jpg',
  '/photos/apollo-eagle-real.jpg',
  '/photos/apollo-footprint-real.jpg',
  '/photos/apollo-saturnv-real.jpg',
  '/photos/apollo-splashdown-real.jpg',
  '/photos/china-diamond-sutra-real.jpg',
  '/photos/china-forbidden-city-real.jpg',
  '/photos/china-greatwall-real.jpg',
  '/photos/china-silkworms-real.jpg',
  '/photos/china-terracotta-real.jpg',
  '/photos/egypt-bastet-cat.jpg',
  '/photos/egypt-giza-real.jpg',
  '/photos/egypt-nile-real.jpg',
  '/photos/egypt-rosetta-real.jpg',
  '/photos/egypt-tut-mask.jpg',
  '/photos/greece-dionysus-cup-real.jpg',
  '/photos/greece-olympia-real.jpg',
  '/photos/greece-parthenon-real.jpg',
  '/photos/greece-socrates-real.jpg',
  '/photos/greece-stoa-real.jpg',
  '/photos/inca-machu-picchu-real.jpg',
  '/photos/inca-moray-real.jpg',
  '/photos/inca-quipu-real.jpg',
  '/photos/inca-rope-bridge-real.jpg',
  '/photos/inca-sacsayhuaman-real.jpg',
  '/photos/rome-cave-canem-real.jpg',
  '/photos/rome-colosseum-real.jpg',
  '/photos/rome-pont-du-gard-real.jpg',
  '/photos/rome-stepping-stones-real.jpg',
  '/photos/rome-vesuvius-forum-real.jpg',
  '/photos/texas-alamo-real.jpg',
  '/photos/texas-bluebonnets-real.jpg',
  '/photos/texas-houston-real.jpg',
  '/photos/texas-longhorn-real.jpg',
  '/photos/texas-spindletop-real.jpg',
  '/photos/titanic-departing.jpg',
  '/photos/titanic-iceberg.jpg',
  '/photos/titanic-lifeboat.jpg',
  '/photos/titanic-staircase.jpg',
  '/photos/titanic-wreck-real.jpg',
  '/photos/vikings-hoard-real.jpg',
  '/photos/vikings-jelling-real.jpg',
  '/photos/vikings-lanse-real.jpg',
  '/photos/vikings-longhouse-real.jpg',
  '/photos/vikings-oseberg-real.jpg',
  '/photos/wright-1902-glider-real.jpg',
  '/photos/wright-cycle-shop-real.jpg',
  '/photos/wright-first-flight-real.jpg',
  '/photos/wright-flyer-museum-real.jpg',
  '/photos/wright-wind-tunnel-real.jpg',
];

async function precacheBuiltAssets(cache) {
  try {
    const res = await fetch('/', { cache: 'no-store' });
    if (!res.ok) return;
    const html = await res.clone().text();
    await cache.put('/', res);
    const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1]);
    await cache.addAll(assets);
  } catch {
    // Offline during install: runtime caching will fill in later.
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const app = await caches.open(APP_CACHE);
      await app.addAll(CORE_FILES).catch(() => undefined);
      await precacheBuiltAssets(app);
      const media = await caches.open(MEDIA_CACHE);
      // Add one by one so a single missing picture doesn't stop the rest.
      await Promise.all(MEDIA_FILES.map((url) => media.add(url).catch(() => undefined)));
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keep = new Set([APP_CACHE, MEDIA_CACHE]);
      for (const key of await caches.keys()) {
        if (key.startsWith('time-hoppers-') && !keep.has(key)) await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // videos, fonts, voices go straight to the network

  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(request);
          const cache = await caches.open(APP_CACHE);
          cache.put('/', fresh.clone());
          return fresh;
        } catch {
          return (await caches.match('/')) || Response.error();
        }
      })(),
    );
    return;
  }

  const isMedia = url.pathname.startsWith('/scenes/') || url.pathname.startsWith('/photos/');
  const isBuilt = url.pathname.startsWith('/assets/');
  if (!isMedia && !isBuilt) return;

  event.respondWith(
    (async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      const res = await fetch(request);
      if (res.ok) {
        const cache = await caches.open(isMedia ? MEDIA_CACHE : APP_CACHE);
        cache.put(request, res.clone());
      }
      return res;
    })(),
  );
});

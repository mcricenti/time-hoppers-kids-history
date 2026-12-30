/* Time Hoppers offline support.
 * - Pictures (scenes and photos) are saved on first visit so stories work in the car.
 * - The app page is fetched fresh when online and falls back to the saved copy offline,
 *   or when an update is only half there.
 * - Built JS/CSS files have unique names, so saved copies are safe to reuse.
 * Bump CACHE_VERSION when the picture list changes.
 */
const CACHE_VERSION = 'v7';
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
  '/scenes/cw-appomattox.jpg',
  '/scenes/cw-camp.jpg',
  '/scenes/cw-divided.jpg',
  '/scenes/cw-freedom.jpg',
  '/scenes/cw-gettysburg.jpg',
  '/scenes/dino-anning.jpg',
  '/scenes/dino-giants.jpg',
  '/scenes/dino-museum.jpg',
  '/scenes/dino-trex.jpg',
  '/scenes/dino-world.jpg',
  '/scenes/egypt-hieroglyphs.jpg',
  '/scenes/egypt-mummies.jpg',
  '/scenes/egypt-nile.jpg',
  '/scenes/egypt-pharaoh.jpg',
  '/scenes/egypt-pyramids.jpg',
  '/scenes/gold-boomtown.jpg',
  '/scenes/gold-journey.jpg',
  '/scenes/gold-panning.jpg',
  '/scenes/gold-statehood.jpg',
  '/scenes/gold-sutters-mill.jpg',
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
  '/scenes/knight-armor.jpg',
  '/scenes/knight-castle.jpg',
  '/scenes/knight-feast.jpg',
  '/scenes/knight-tournament.jpg',
  '/scenes/knight-training.jpg',
  '/scenes/lc-fort-mandan.jpg',
  '/scenes/lc-keelboat.jpg',
  '/scenes/lc-pacific.jpg',
  '/scenes/lc-prairie.jpg',
  '/scenes/lc-rockies.jpg',
  '/scenes/maya-ballgame.jpg',
  '/scenes/maya-glyphs.jpg',
  '/scenes/maya-pyramid.jpg',
  '/scenes/maya-rainforest.jpg',
  '/scenes/maya-stars.jpg',
  '/scenes/meso-city.jpg',
  '/scenes/meso-fields.jpg',
  '/scenes/meso-gardens.jpg',
  '/scenes/meso-gilgamesh.jpg',
  '/scenes/meso-home.jpg',
  '/scenes/meso-ishtar-gate.jpg',
  '/scenes/meso-laws.jpg',
  '/scenes/meso-poet.jpg',
  '/scenes/meso-rivers.jpg',
  '/scenes/meso-school.jpg',
  '/scenes/meso-seal.jpg',
  '/scenes/meso-today.jpg',
  '/scenes/meso-writing.jpg',
  '/scenes/meso-ziggurat.jpg',
  '/scenes/rail-golden-spike.jpg',
  '/scenes/rail-plains.jpg',
  '/scenes/rail-race.jpg',
  '/scenes/rail-sacramento.jpg',
  '/scenes/rail-sierra.jpg',
  '/scenes/rev-colonies.jpg',
  '/scenes/rev-declaration.jpg',
  '/scenes/rev-delaware.jpg',
  '/scenes/rev-midnight-ride.jpg',
  '/scenes/rev-tea-party.jpg',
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
  '/scenes/tubman-auburn.jpg',
  '/scenes/tubman-civil-war.jpg',
  '/scenes/tubman-maryland.jpg',
  '/scenes/tubman-north-star.jpg',
  '/scenes/tubman-safe-house.jpg',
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
  '/photos/cw-address-real.jpg',
  '/photos/cw-barton-real.jpg',
  '/photos/cw-lincoln-real.jpg',
  '/photos/cw-mclean-real.jpg',
  '/photos/cw-usct-real.jpg',
  '/photos/dino-archaeopteryx-real.jpg',
  '/photos/dino-giraffatitan-real.jpg',
  '/photos/dino-mary-anning-real.jpg',
  '/photos/dino-paluxy-river-real.jpg',
  '/photos/dino-sue-real.jpg',
  '/photos/egypt-bastet-cat.jpg',
  '/photos/egypt-giza-real.jpg',
  '/photos/egypt-nile-real.jpg',
  '/photos/egypt-rosetta-real.jpg',
  '/photos/egypt-tut-mask.jpg',
  '/photos/gold-capitol-real.jpg',
  '/photos/gold-clipper-card-real.jpg',
  '/photos/gold-long-tom-real.jpg',
  '/photos/gold-sf-1851-real.jpg',
  '/photos/gold-sutters-mill-real.jpg',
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
  '/photos/knight-armor-real.jpg',
  '/photos/knight-bayeux-real.jpg',
  '/photos/knight-bodiam-real.jpg',
  '/photos/knight-feast-real.jpg',
  '/photos/knight-joust-real.jpg',
  '/photos/lc-fort-clatsop-real.jpg',
  '/photos/lc-lemhi-pass-real.jpg',
  '/photos/lc-lewis-real.jpg',
  '/photos/lc-mandan-real.jpg',
  '/photos/lc-prairie-dog-real.jpg',
  '/photos/maya-ballcourt-real.jpg',
  '/photos/maya-caracol-real.jpg',
  '/photos/maya-castillo-real.jpg',
  '/photos/maya-dresden-real.jpg',
  '/photos/maya-tikal-real.jpg',
  '/photos/meso-hammurabi-real.jpg',
  '/photos/meso-ishtar-gate-real.jpg',
  '/photos/meso-reed-house-real.jpg',
  '/photos/meso-tablet-real.jpg',
  '/photos/meso-ziggurat-real.jpg',
  '/photos/rail-end-of-track-real.jpg',
  '/photos/rail-golden-spike-real.jpg',
  '/photos/rail-gov-stanford-real.jpg',
  '/photos/rail-sierra-workers-real.jpg',
  '/photos/rail-ten-miles-real.jpg',
  '/photos/rev-declaration-real.jpg',
  '/photos/rev-delaware-real.jpg',
  '/photos/rev-king-george-real.jpg',
  '/photos/rev-paul-revere-real.jpg',
  '/photos/rev-tea-party-real.jpg',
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
  '/photos/tubman-home-real.jpg',
  '/photos/tubman-marsh-real.jpg',
  '/photos/tubman-portrait-real.jpg',
  '/photos/tubman-ride-liberty-real.jpg',
  '/photos/tubman-woodcut-real.jpg',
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

/**
 * While an update rolls out, the host can answer a request for a new code file or
 * picture with the home page. That answer must never be saved in the file's place,
 * or the app opens blank from then on.
 */
function isRealFile(res) {
  return res.ok && !(res.headers.get('content-type') || '').includes('text/html');
}

/** The built JS/CSS files the home page needs before it can show anything. */
function builtFilesIn(html) {
  return [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1]);
}

async function savedFile(cache, request) {
  const saved = await cache.match(request);
  return saved && isRealFile(saved) ? saved : undefined;
}

/** Downloads the built files that aren't saved yet. Throws unless every one is real. */
async function fetchBuiltFiles(cache, files) {
  const fetched = await Promise.all(
    files.map(async (url) => {
      if (await savedFile(cache, url)) return null;
      const res = await fetch(url, { cache: 'reload' });
      if (!isRealFile(res)) throw new Error('update not ready: ' + url);
      return [url, res];
    }),
  );
  return fetched.filter(Boolean);
}

/** Saves a home page together with its files, page last so it never points at missing ones. */
async function savePage(cache, page, fetched) {
  await Promise.all(fetched.map(([url, res]) => cache.put(url, res)));
  await cache.put('/', page);
}

/** The saved home page, if every file it needs is saved too. */
async function savedWorkingPage(cache) {
  const page = await cache.match('/');
  if (!page) return undefined;
  const files = builtFilesIn(await page.clone().text());
  const saved = await Promise.all(files.map((url) => savedFile(cache, url)));
  return files.length > 0 && saved.every(Boolean) ? page : undefined;
}

async function saveCurrentApp(cache) {
  const page = await fetch('/', { cache: 'no-store' });
  const files = page.ok ? builtFilesIn(await page.clone().text()) : [];
  if (files.length === 0) throw new Error('home page not ready');
  await savePage(cache, page, await fetchBuiltFiles(cache, files));
}

async function saveMediaFile(cache, url) {
  const res = await fetch(url).catch(() => undefined);
  if (res && isRealFile(res)) {
    await cache.put(url, res);
    return;
  }
  // Keep the picture from the version before, so offline stories don't lose it.
  const older = await caches.match(url);
  if (older && isRealFile(older)) await cache.put(url, older);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const app = await caches.open(APP_CACHE);
      // If an update is only half there this fails, the version before stays in
      // charge, and the browser tries again on a later visit.
      await saveCurrentApp(app);
      await app.addAll(CORE_FILES).catch(() => undefined);
      const media = await caches.open(MEDIA_CACHE);
      // Add one by one so a single missing picture doesn't stop the rest.
      await Promise.all(MEDIA_FILES.map((url) => saveMediaFile(media, url).catch(() => undefined)));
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

async function openPage(request) {
  const cache = await caches.open(APP_CACHE);
  let fresh;
  let files;
  try {
    fresh = await fetch(request);
    files = fresh.ok ? builtFilesIn(await fresh.clone().text()) : [];
  } catch {
    return (await cache.match('/')) || Response.error();
  }
  // Not our home page (a Wi-Fi sign-in page, a server error): pass it on, never save it.
  if (files.length === 0) return fresh;

  let fetched;
  try {
    fetched = await fetchBuiltFiles(cache, files);
  } catch {
    // The new page's files aren't there yet: open the version before until they are.
    return (await savedWorkingPage(cache)) || fresh;
  }
  await savePage(cache, fresh.clone(), fetched).catch(() => undefined);
  return fresh;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // videos, fonts, voices go straight to the network

  if (request.mode === 'navigate') {
    event.respondWith(openPage(request));
    return;
  }

  const isMedia = url.pathname.startsWith('/scenes/') || url.pathname.startsWith('/photos/');
  const isBuilt = url.pathname.startsWith('/assets/');
  if (!isMedia && !isBuilt) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(isMedia ? MEDIA_CACHE : APP_CACHE);
      const saved = await savedFile(cache, request);
      if (saved) return saved;
      const res = await fetch(request);
      if (isRealFile(res)) await cache.put(request, res.clone()).catch(() => undefined);
      return res;
    })(),
  );
});

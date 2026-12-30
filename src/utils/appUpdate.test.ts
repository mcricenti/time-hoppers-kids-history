import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Runs public/sw.js against small stand-ins for the browser's caches and network.
 * While a new version rolls out, the host can answer a request for a new code file
 * with the home page. Saving that answer left the app blank on every later visit.
 */
const ORIGIN = 'https://time-hoppers.test';
const SW = fs.readFileSync(path.resolve(__dirname, '../../public/sw.js'), 'utf8');
const VERSION = /CACHE_VERSION = '(\w+)'/.exec(SW)![1];
const APP = `time-hoppers-app-${VERSION}`;
const MEDIA = `time-hoppers-media-${VERSION}`;
const PICTURE = '/scenes/apollo-crew.jpg';

type Asked = Request | string | { url: string };
type Network = (pathname: string) => Response;

const pathOf = (r: Asked) => new URL(typeof r === 'string' ? r : r.url, ORIGIN).pathname;
const html = (text: string) =>
  new Response(text, { headers: { 'content-type': 'text/html; charset=utf-8' } });
const file = (text: string) => new Response(text, { headers: { 'content-type': 'text/javascript' } });
const jsOf = (build: string) => `/assets/index-${build}.js`;
const cssOf = (build: string) => `/assets/index-${build}.css`;
const pageOf = (build: string) =>
  `<script type="module" crossorigin src="${jsOf(build)}"></script><link rel="stylesheet" href="${cssOf(build)}">`;

/** A host that has `page` as its home page and the files of `builds`. */
const host =
  (page: string, builds: string[]): Network =>
  (pathname) => {
    const build = builds.find((b) => pathname === jsOf(b) || pathname === cssOf(b));
    if (build) return file(`code ${build}`);
    if (pathname.startsWith('/scenes/') || pathname.startsWith('/photos/')) return file('picture');
    return html(pageOf(page)); // anything unknown gets the home page, as a normal answer
  };
const offline: Network = () => {
  throw new TypeError('offline');
};

function device() {
  const stores = new Map<string, Map<string, Response>>();
  let network: Network = offline;
  const fetchFake = async (r: Asked) => network(pathOf(r));
  const open = async (name: string) => {
    if (!stores.has(name)) stores.set(name, new Map());
    const store = stores.get(name)!;
    const put = async (r: Asked, res: Response) => void store.set(pathOf(r), res);
    const add = async (r: Asked) => put(r, await fetchFake(r));
    return {
      put,
      add,
      addAll: async (list: string[]) => void (await Promise.all(list.map(add))),
      match: async (r: Asked) => store.get(pathOf(r))?.clone(),
    };
  };
  const caches = {
    open,
    keys: async () => [...stores.keys()],
    delete: async (name: string) => stores.delete(name),
    match: async (r: Asked) =>
      [...stores.values()].find((s) => s.has(pathOf(r)))?.get(pathOf(r))?.clone(),
  };
  const handlers: Record<string, (event: Record<string, unknown>) => void> = {};
  const self = {
    location: { origin: ORIGIN },
    addEventListener: (type: string, fn: (typeof handlers)[string]) => void (handlers[type] = fn),
    skipWaiting: async () => undefined,
    clients: { claim: async () => undefined },
  };
  new Function('self', 'caches', 'fetch', SW)(self, caches, fetchFake);

  const run = async (type: 'install' | 'activate') => {
    let work: Promise<unknown> = Promise.resolve();
    handlers[type]({ waitUntil: (p: Promise<unknown>) => (work = p) });
    await work;
  };
  const get = async (pathname: string, mode = 'cors') => {
    let answer: Promise<Response> | undefined;
    handlers.fetch({
      request: { method: 'GET', url: ORIGIN + pathname, mode },
      respondWith: (p: Promise<Response>) => (answer = p),
    });
    return (await answer!).text();
  };
  return {
    caches,
    setNetwork: (next: Network) => void (network = next),
    get,
    update: async () => {
      await run('install');
      await run('activate');
    },
    /** Opens the app as a browser would: the page, then the files it names. */
    openApp: async () => {
      const page = await get('/', 'navigate');
      const build = /index-(\w+)\.js/.exec(page)![1];
      const works =
        (await get(jsOf(build))) === `code ${build}` && (await get(cssOf(build))) === `code ${build}`;
      return works ? build : 'blank';
    },
  };
}

async function deviceWith(build: string) {
  const d = device();
  d.setNetwork(host(build, [build]));
  await d.update();
  return d;
}

describe('opening the app around an update', () => {
  it('opens the version before while the new files are missing, then the new one', async () => {
    const d = await deviceWith('old');
    d.setNetwork(host('new', ['old']));
    expect(await d.openApp()).toBe('old');
    d.setNetwork(host('new', ['new']));
    expect(await d.openApp()).toBe('new');
    d.setNetwork(offline);
    expect(await d.openApp()).toBe('new');
  });

  it('does not keep the home page in place of a code file or picture', async () => {
    const d = device();
    d.setNetwork(() => html(pageOf('new')));
    await d.get(jsOf('new'));
    await d.get(PICTURE);
    d.setNetwork(host('new', ['new']));
    expect(await d.get(jsOf('new'))).toBe('code new');
    expect(await d.get(PICTURE)).toBe('picture');
  });

  it('repairs a device that already saved the wrong file', async () => {
    const d = device();
    const old = await d.caches.open('time-hoppers-app-v6');
    await old.put('/', html(pageOf('new')));
    await old.put(jsOf('new'), html(pageOf('new')));
    d.setNetwork(host('new', ['new']));
    await d.update();
    expect(await d.caches.keys()).toEqual([APP, MEDIA]);
    expect(await d.openApp()).toBe('new');
  });

  it('ignores a wrong file in the current saved copy', async () => {
    const d = await deviceWith('new');
    await (await d.caches.open(APP)).put(jsOf('new'), html(pageOf('new')));
    expect(await d.openApp()).toBe('new');
  });

  it('keeps the version before when an update is only half there', async () => {
    const d = device();
    const old = await d.caches.open('time-hoppers-app-v6');
    await old.put('/', html(pageOf('old')));
    d.setNetwork(host('new', ['old']));
    await expect(d.update()).rejects.toThrow('update not ready');
    expect(await d.caches.keys()).toContain('time-hoppers-app-v6');
    expect(await (await d.caches.open(APP)).match('/')).toBeUndefined();
  });

  it('keeps saved pictures when they cannot be downloaded again', async () => {
    const d = device();
    await (await d.caches.open('time-hoppers-media-v6')).put(PICTURE, file('saved picture'));
    d.setNetwork((p) => (p === PICTURE ? html(pageOf('new')) : host('new', ['new'])(p)));
    await d.update();
    d.setNetwork(offline);
    expect(await d.get(PICTURE)).toBe('saved picture');
  });

  it('never saves a Wi-Fi sign-in page as the app', async () => {
    const d = await deviceWith('new');
    d.setNetwork(() => html('Welcome to the hotel Wi-Fi'));
    expect(await d.get('/', 'navigate')).toContain('hotel');
    d.setNetwork(offline);
    expect(await d.openApp()).toBe('new');
  });

  it('works with no internet, and touches only its own saved copies', async () => {
    const d = device();
    await (await d.caches.open('something-else')).put('/x', file('keep me'));
    d.setNetwork(host('new', ['new']));
    await d.update();
    d.setNetwork(offline);
    expect(await d.openApp()).toBe('new');
    expect(await d.get(PICTURE)).toBe('picture');
    expect(await d.caches.keys()).toContain('something-else');
    expect(SW).not.toMatch(/localStorage|indexedDB|clear-site-data/i);
  });
});

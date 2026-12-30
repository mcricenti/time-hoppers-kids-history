import type { SimId } from '../types/history';
import { DINO_TILES } from './dino';
import type { SimAction } from './types';

const tap = (...ids: string[]): SimAction[] => ids.map((id) => ({ id }));
const slide = (id: string, ...values: number[]): SimAction[] => values.map((value) => ({ id, value }));
const times = (n: number, id: string): SimAction[] => Array.from({ length: n }, () => ({ id }));

/**
 * One way to play each sim from start to finish, with a wrong turn where the sim has one.
 * Used only by tests.
 */
export const DEMOS: Record<SimId, SimAction[]> = {
  'titanic-iceberg-dive': slide('dive', 3, 7, 10),
  'egypt-pyramid-pull': tap('pull', 'pour', 'pour', 'pull', 'dry', 'pull', 'pull', 'pull', 'pull', 'pour', 'pull', 'pull', 'pull'),
  'texas-gusher': times(6, 'drill'),
  'apollo-moon-jump': [...tap('jump'), ...slide('power', 2), ...tap('jump'), ...slide('power', 3), ...tap('jump')],
  'vikings-sail-west': tap('row', 'sail', 'sail', 'row', 'sail', 'row'),
  'china-beacon-fires': [...times(6, 'light'), ...tap('sky'), ...times(6, 'light')],
  'inca-quipu-knots': [
    ...times(4, 'one'), ...tap('untie'), ...times(3, 'one'), ...tap('next', 'ten', 'one', 'one', 'next'),
    ...tap('hundred', 'ten', 'ten'), ...times(4, 'one'), ...tap('next'),
  ],
  'greece-vote': tap('p0', 'p4', 'count', 'p2', 'p6', 'more', 'count'),
  'wright-balance': [
    ...slide('twist', 2, -2), ...tap('gust'), ...slide('twist', 1, 3), ...tap('gust'), ...slide('twist', -1),
  ],
  'rome-arch': [...times(4, 'stone'), ...tap('frame', 'retry'), ...times(7, 'stone'), ...tap('frame')],
  'dino-dig': [...tap('t0', 't5', 't20'), ...times(Math.ceil(DINO_TILES / 3), 'brush')],
  'knight-castle-builder': tap('hill', 'keep', 'wall', 'moat', 'bridge', 'crank'),
  'tubman-north-star-walk': [
    ...tap('walk'), ...slide('look', 40, 74), ...tap('walk'), ...slide('look', 24), ...tap('walk'), ...slide('look', 58), ...tap('walk'),
  ],
  'lc-map-maker': slide('go', 14, 32, 46, 66, 76, 90, 100),
  'gold-pan-swirl': tap(
    'swirl', 'dip', 'swirl', 'swirl', 'swirl', 'scoop', 'dip', 'swirl', 'swirl', 'swirl', 'scoop', 'dip', 'swirl', 'swirl', 'swirl',
  ),
  'rail-meet-in-the-middle': tap('west', 'east', 'west', 'east', 'west', 'east', 'west', 'east', 'spike'),
  'rev-lantern-code': tap('w0', 'w1', 'send', 'down', 'send', 'next', 'hang', 'hang', 'send'),
  'cw-country-map': slide('year', 1, 2, 3, 4, 5),
  'maya-snake-shadow': slide('sun', 40, 80, 100),
  // Too dry, then a flood, then just enough.
  'meso-water-the-barley': tap('dig', 'dig', 'dig', 'dig', 'wait', 'gate', 'wait', 'wait', 'wait', 'gate', 'wait', 'wait'),
};

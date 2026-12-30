import type { HistorySegment, SimId } from '../types/history';
import type { AnySim } from './types';
import { apolloSim } from './apollo';
import { chinaSim } from './china';
import { civilWarSim } from './civilWar';
import { dinoSim } from './dino';
import { egyptSim } from './egypt';
import { goldRushSim } from './goldRush';
import { greeceSim } from './greece';
import { incaSim } from './inca';
import { knightsSim } from './knights';
import { lewisClarkSim } from './lewisClark';
import { mayaSim } from './maya';
import { mesopotamiaSim } from './mesopotamia';
import { railroadSim } from './railroad';
import { revolutionSim } from './revolution';
import { romeSim } from './rome';
import { texasSim } from './texas';
import { titanicSim } from './titanic';
import { tubmanSim } from './tubman';
import { vikingsSim } from './vikings';
import { wrightSim } from './wright';

/** Every playable simulation. A story slide shows one by naming it in `simId`. */
export const SIMS: Record<SimId, AnySim> = {
  'titanic-iceberg-dive': titanicSim,
  'egypt-pyramid-pull': egyptSim,
  'texas-gusher': texasSim,
  'apollo-moon-jump': apolloSim,
  'vikings-sail-west': vikingsSim,
  'china-beacon-fires': chinaSim,
  'inca-quipu-knots': incaSim,
  'greece-vote': greeceSim,
  'wright-balance': wrightSim,
  'rome-arch': romeSim,
  'dino-dig': dinoSim,
  'knight-castle-builder': knightsSim,
  'tubman-north-star-walk': tubmanSim,
  'lc-map-maker': lewisClarkSim,
  'gold-pan-swirl': goldRushSim,
  'rail-meet-in-the-middle': railroadSim,
  'rev-lantern-code': revolutionSim,
  'cw-country-map': civilWarSim,
  'maya-snake-shadow': mayaSim,
  'meso-water-the-barley': mesopotamiaSim,
};

/** The first simulation in a world, for the Play Lab card on the world's page. */
export function getWorldSim(segment: HistorySegment): AnySim | null {
  for (const mission of segment.missions) {
    for (const slide of mission.slides) {
      if (slide.simId) return SIMS[slide.simId];
    }
  }
  return null;
}

import type { FreshItem } from './types';
import { americanRevolutionFresh } from './americanRevolution';
import { ancientChinaFresh } from './ancientChina';
import { ancientEgyptFresh } from './ancientEgypt';
import { ancientGreeceFresh } from './ancientGreece';
import { ancientMayaFresh } from './ancientMaya';
import { apollo11Fresh } from './apollo11';
import { civilWarFresh } from './civilWar';
import { dinosaursFresh } from './dinosaurs';
import { goldenSpikeFresh } from './goldenSpike';
import { goldRushFresh } from './goldRush';
import { harrietTubmanFresh } from './harrietTubman';
import { incaFresh } from './inca';
import { knightsCastlesFresh } from './knightsCastles';
import { lewisClarkFresh } from './lewisClark';
import { mesopotamiaFresh } from './mesopotamia';
import { romePompeiiFresh } from './romePompeii';
import { texasHistoryFresh } from './texasHistory';
import { titanicFresh } from './titanic';
import { vikingsFresh } from './vikings';
import { wrightBrothersFresh } from './wrightBrothers';

/**
 * Extra questions for each world, by segment id. Slide ids can repeat between worlds
 * (Greece and the Gold Rush both have a "gr1-s1"), so always look them up inside one world.
 */
export const FRESH_ITEMS: Record<string, FreshItem[]> = {
  titanic: titanicFresh,
  'ancient-egypt': ancientEgyptFresh,
  'texas-history': texasHistoryFresh,
  'apollo-11': apollo11Fresh,
  vikings: vikingsFresh,
  'ancient-china': ancientChinaFresh,
  'inca-empire': incaFresh,
  'ancient-greece': ancientGreeceFresh,
  'wright-brothers': wrightBrothersFresh,
  'rome-pompeii': romePompeiiFresh,
  'dinosaurs-fossils': dinosaursFresh,
  'knights-castles': knightsCastlesFresh,
  'underground-railroad': harrietTubmanFresh,
  'lewis-clark': lewisClarkFresh,
  'gold-rush': goldRushFresh,
  'transcontinental-railroad': goldenSpikeFresh,
  'american-revolution': americanRevolutionFresh,
  'civil-war': civilWarFresh,
  'ancient-maya': ancientMayaFresh,
  mesopotamia: mesopotamiaFresh,
};

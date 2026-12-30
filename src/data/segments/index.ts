import type { HistorySegment } from '../../types/history';
import { titanicSegment } from './titanic';
import { ancientEgyptSegment } from './ancientEgypt';
import { texasHistorySegment } from './texasHistory';
import { apollo11Segment } from './apollo11';
import { vikingsSegment } from './vikings';
import { ancientChinaSegment } from './ancientChina';
import { incaSegment } from './inca';
import { ancientGreeceSegment } from './ancientGreece';
import { wrightBrothersSegment } from './wrightBrothers';
import { romePompeiiSegment } from './romePompeii';
import { dinosaursSegment } from './dinosaurs';
import { knightsCastlesSegment } from './knightsCastles';
import { harrietTubmanSegment } from './harrietTubman';
import { lewisClarkSegment } from './lewisClark';
import { goldRushSegment } from './goldRush';
import { goldenSpikeSegment } from './goldenSpike';
import { americanRevolutionSegment } from './americanRevolution';
import { civilWarSegment } from './civilWar';
import { ancientMayaSegment } from './ancientMaya';
import { mesopotamiaSegment } from './mesopotamia';
import { MISSION_ENRICHMENTS } from '../missionEnrichments';

const RAW_SEGMENTS: HistorySegment[] = [
  titanicSegment,
  ancientEgyptSegment,
  texasHistorySegment,
  apollo11Segment,
  vikingsSegment,
  ancientChinaSegment,
  incaSegment,
  ancientGreeceSegment,
  wrightBrothersSegment,
  romePompeiiSegment,
  dinosaursSegment,
  knightsCastlesSegment,
  harrietTubmanSegment,
  lewisClarkSegment,
  goldRushSegment,
  goldenSpikeSegment,
  americanRevolutionSegment,
  civilWarSegment,
  ancientMayaSegment,
  mesopotamiaSegment,
];

/**
 * Master list of active History Segments in Time Hoppers, enriched with verified
 * real historical photos, curated kid-safe educational videos, and bonus fun fact decks.
 */
export const SEGMENTS: HistorySegment[] = RAW_SEGMENTS.map((segment) => ({
  ...segment,
  missions: segment.missions.map((mission) => {
    const extra = MISSION_ENRICHMENTS[mission.id];
    if (!extra) return mission;
    return {
      ...mission,
      videoUrl: mission.videoUrl ?? extra.videoUrl,
      videoTitle: mission.videoTitle ?? extra.videoTitle,
      videoChannel: mission.videoChannel ?? extra.videoChannel,
      historicalPhotos: mission.historicalPhotos ?? extra.historicalPhotos,
      deepFacts: mission.deepFacts ?? extra.deepFacts,
    };
  }),
}));

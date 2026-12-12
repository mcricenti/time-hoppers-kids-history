import type { HistorySegment } from '../../types/history';
import { titanicSegment } from './titanic';
import { ancientEgyptSegment } from './ancientEgypt';

/**
 * Master list of active History Segments in Time Hoppers.
 * To add a new segment:
 * 1. Create src/data/segments/<yourSegment>.ts matching HistorySegment.
 * 2. Import and append it to SEGMENTS below.
 */
export const SEGMENTS: HistorySegment[] = [titanicSegment, ancientEgyptSegment];

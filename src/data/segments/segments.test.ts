import { describe, expect, it } from 'vitest';
import { SEGMENTS } from './index';
import { getYouTubeEmbedUrl } from '../../utils/video';

describe('History Segments Data Integrity', () => {
  it('validates all segments, missions, slides, and unique SRS cardIds', () => {
    expect(SEGMENTS.length).toBeGreaterThanOrEqual(4);
    const seenCardIds = new Set<string>();
    const seenMissionIds = new Set<string>();
    // Each checked video belongs to one mission, so titles can't drift from the link.
    const seenVideoIds = new Set<string>();

    for (const seg of SEGMENTS) {
      expect(seg.yearsAgoLabel.length).toBeGreaterThan(3);
      expect(seg.regionLabel.length).toBeGreaterThan(3);
      expect(seg.missions).toHaveLength(5);

      for (const mission of seg.missions) {
        expect(seenMissionIds.has(mission.id)).toBe(false);
        seenMissionIds.add(mission.id);

        expect(mission.slides.length).toBeGreaterThanOrEqual(4);
        expect(mission.questions.length).toBeGreaterThanOrEqual(4);
        expect(mission.historicalPhotos?.length).toBeGreaterThanOrEqual(1);
        expect(mission.deepFacts?.length).toBeGreaterThanOrEqual(3);
        if (mission.videoUrl) {
          expect(getYouTubeEmbedUrl(mission.videoUrl)).toBeTruthy();
          expect(mission.videoTitle).toBeTruthy();
          const id = getYouTubeEmbedUrl(mission.videoUrl)!;
          expect(seenVideoIds.has(id)).toBe(false);
          seenVideoIds.add(id);
        }

        for (const slide of mission.slides) {
          expect(slide.textAge8.length).toBeGreaterThan(25);
          expect(slide.textAge5.length).toBeGreaterThan(20);
        }

        for (const q of mission.questions) {
          expect(seenCardIds.has(q.cardId)).toBe(false);
          seenCardIds.add(q.cardId);

          if (q.type === 'multiple-choice') {
            expect(q.options?.length).toBeGreaterThanOrEqual(3);
            const hasCorrect = q.options?.some((o) => o.id === q.correctOptionId);
            expect(hasCorrect).toBe(true);
          } else if (q.type === 'true-false') {
            expect(typeof q.correctBool).toBe('boolean');
          } else if (q.type === 'order') {
            expect(q.orderItems?.length).toBeGreaterThanOrEqual(3);
          } else if (q.type === 'match') {
            expect(q.matchPairs?.length).toBeGreaterThanOrEqual(3);
          }
        }
      }
    }

    // 20 unique SRS cards per segment x 4 segments = 80 unique SRS cards
    expect(seenCardIds.size).toBe(80);
  });
});

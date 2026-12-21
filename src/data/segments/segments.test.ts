import { describe, expect, it } from 'vitest';
import { SEGMENTS } from './index';
import { getYouTubeEmbedUrl } from '../../utils/video';
import { WIDGET_DECKS } from '../widgets';
import type { DeckWidgetId } from '../../types/history';

describe('History Segments Data Integrity', () => {
  it('validates all segments, missions, slides, and unique SRS cardIds', () => {
    expect(SEGMENTS.length).toBeGreaterThanOrEqual(7);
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

    // 20 unique SRS cards per segment
    expect(seenCardIds.size).toBe(SEGMENTS.length * 20);
  });

  it('gives every tap-through widget used on a slide its items', () => {
    const used = SEGMENTS.flatMap((seg) =>
      seg.missions.flatMap((m) => m.slides.map((s) => s.widgetId).filter(Boolean)),
    ) as string[];
    for (const id of Object.keys(WIDGET_DECKS)) {
      const deck = WIDGET_DECKS[id as DeckWidgetId];
      expect(used, `${id} is never shown`).toContain(id);
      expect(deck.items.length, id).toBeGreaterThanOrEqual(3);
      for (const item of deck.items) {
        expect(item.infoAge8.length, `${id} ${item.label}`).toBeGreaterThan(20);
        expect(item.infoAge5.length, `${id} ${item.label}`).toBeGreaterThan(10);
      }
    }
  });
});

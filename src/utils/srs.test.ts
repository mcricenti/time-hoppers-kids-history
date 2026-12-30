import { describe, expect, it } from 'vitest';
import {
  addDays,
  formatReviewDay,
  getDueCardIds,
  getSegmentMastery,
  isReadyToCount,
  recordCardAnswer,
} from './srs';
import { cleanTextForSpeech } from './speech';
import type { CardReviewState, HistorySegment } from '../types/history';

const mockSegment: HistorySegment = {
  id: 'mock',
  title: 'Mock Era',
  era: '1900',
  yearsAgoLabel: '126 years ago',
  regionLabel: 'North Atlantic',
  subtitle: 'Test',
  emoji: '🧭',
  themeColor: '#1d4ed8',
  accentColor: '#f59e0b',
  gradient: 'linear-gradient(135deg, #1d4ed8, #3b82f6)',
  heroIllustrationId: 'titanic-shipyard',
  descriptionAge8: 'Test 8',
  descriptionAge5: 'Test 5',
  missions: [
    {
      id: 'm1',
      dayNumber: 1,
      title: 'Day 1',
      subtitle: 'Sub',
      estimatedMinutes: 8,
      badgeEmoji: '⭐',
      badgeName: 'Star',
      slides: [],
      questions: [
        {
          id: 'q1',
          cardId: 'c1',
          type: 'true-false',
          promptAge8: 'P1',
          promptAge5: 'P1',
          correctBool: true,
          explanationAge8: 'E1',
          explanationAge5: 'E1',
        },
        {
          id: 'q2',
          cardId: 'c2',
          type: 'true-false',
          promptAge8: 'P2',
          promptAge5: 'P2',
          correctBool: false,
          explanationAge8: 'E2',
          explanationAge5: 'E2',
        },
      ],
    },
  ],
};

describe('Spaced Repetition System (Leitner)', () => {
  it('advances boxes on consecutive first-try correct answers up to box 5', () => {
    let reviews: Record<string, CardReviewState> = {};

    // First-time correct jumps straight to box 2 (+3 days)
    reviews = recordCardAnswer(reviews, 'c1', 'mock', true, '2026-12-11');
    expect(reviews.c1.box).toBe(2);
    expect(reviews.c1.nextReviewDate).toBe('2026-12-14');
    expect(reviews.c1.correctCount).toBe(1);

    // Second correct -> box 3 (+7 days)
    reviews = recordCardAnswer(reviews, 'c1', 'mock', true, '2026-12-14');
    expect(reviews.c1.box).toBe(3);
    expect(reviews.c1.nextReviewDate).toBe('2026-12-21');

    // Box 4 -> Box 5 -> stays at 5
    reviews = recordCardAnswer(reviews, 'c1', 'mock', true, '2026-12-21');
    expect(reviews.c1.box).toBe(4);
    reviews = recordCardAnswer(reviews, 'c1', 'mock', true, '2027-01-04');
    expect(reviews.c1.box).toBe(5);
    reviews = recordCardAnswer(reviews, 'c1', 'mock', true, '2027-02-03');
    expect(reviews.c1.box).toBe(5);
  });

  it('does not let replays before the review day build mastery', () => {
    let reviews: Record<string, CardReviewState> = {};

    // Three plays of the same chapter on one day: only the first one counts.
    for (let i = 0; i < 3; i += 1) {
      reviews = recordCardAnswer(reviews, 'c1', 'mock', true, '2026-12-11');
    }
    expect(reviews.c1.box).toBe(2);
    expect(reviews.c1.nextReviewDate).toBe('2026-12-14');
    expect(reviews.c1.correctCount).toBe(3);

    // The day before it is due still doesn't count; the due day does.
    reviews = recordCardAnswer(reviews, 'c1', 'mock', true, '2026-12-13');
    expect(reviews.c1.box).toBe(2);
    reviews = recordCardAnswer(reviews, 'c1', 'mock', true, '2026-12-14');
    expect(reviews.c1.box).toBe(3);
  });

  it('keeps cards that were already mastered when a chapter is replayed', () => {
    const mastered: CardReviewState = {
      cardId: 'c1',
      segmentId: 'mock',
      box: 5,
      nextReviewDate: '2027-01-10',
      correctCount: 4,
      wrongCount: 0,
      lastReviewedAt: '2026-12-11T10:00:00Z',
    };
    const after = recordCardAnswer({ c1: mastered }, 'c1', 'mock', true, '2026-12-24');
    expect(after.c1.box).toBe(5);
    expect(after.c1.nextReviewDate).toBe('2027-01-10');

    // Forgetting still brings a card back tomorrow, due or not.
    const missed = recordCardAnswer({ c1: mastered }, 'c1', 'mock', false, '2026-12-24');
    expect(missed.c1.box).toBe(1);
    expect(missed.c1.nextReviewDate).toBe('2026-12-25');
  });

  it('knows when a card is ready to count and says the day in words', () => {
    expect(isReadyToCount(undefined, '2026-12-24')).toBe(true);
    const review = { nextReviewDate: '2026-12-28' } as CardReviewState;
    expect(isReadyToCount(review, '2026-12-27')).toBe(false);
    expect(isReadyToCount(review, '2026-12-28')).toBe(true);
    expect(formatReviewDay('2026-12-25', '2026-12-24')).toBe('tomorrow');
    expect(formatReviewDay('2026-12-28', '2026-12-24')).toBe('on Monday, December 28');
  });

  it('keeps remediated retry answers in box 1 (+1 day) after a miss in the same session', () => {
    let reviews: Record<string, CardReviewState> = {};

    // Missed first attempt -> box 1
    reviews = recordCardAnswer(reviews, 'c1', 'mock', false, '2026-12-11');
    expect(reviews.c1.box).toBe(1);

    // Correct on re-queued retry in the same session -> stays box 1 (due tomorrow)
    reviews = recordCardAnswer(reviews, 'c1', 'mock', true, '2026-12-11', undefined, true);
    expect(reviews.c1.box).toBe(1);
    expect(reviews.c1.nextReviewDate).toBe(addDays('2026-12-11', 1));
    expect(reviews.c1.correctCount).toBe(1);
    expect(reviews.c1.wrongCount).toBe(1);
  });

  it('remembers which question was missed until it is right on a later day', () => {
    let reviews: Record<string, CardReviewState> = {};
    reviews = recordCardAnswer(reviews, 'c1', 'mock', true, '2026-12-01');
    expect(reviews.c1.missedAt).toBeUndefined();
    // Missed at the second answer, missed again on the retry, then right with help the same day.
    reviews = recordCardAnswer(reviews, 'c1', 'mock', false, '2026-12-04');
    reviews = recordCardAnswer(reviews, 'c1', 'mock', false, '2026-12-04', undefined, true);
    reviews = recordCardAnswer(reviews, 'c1', 'mock', true, '2026-12-04', undefined, true);
    expect(reviews.c1.missedAt).toBe(1);
    // Missed again the next day: still the same question.
    reviews = recordCardAnswer(reviews, 'c1', 'mock', false, '2026-12-05');
    expect(reviews.c1.missedAt).toBe(1);
    reviews = recordCardAnswer(reviews, 'c1', 'mock', true, '2026-12-06');
    expect(reviews.c1.missedAt).toBeUndefined();
    expect(reviews.c1.box).toBe(2);
  });

  it('resets a card back to box 1 (+1 day) when answered incorrectly', () => {
    let reviews: Record<string, CardReviewState> = {
      c1: {
        cardId: 'c1',
        segmentId: 'mock',
        box: 4,
        nextReviewDate: '2026-12-11',
        correctCount: 3,
        wrongCount: 0,
        lastReviewedAt: '2026-12-01T10:00:00Z',
      },
    };

    reviews = recordCardAnswer(reviews, 'c1', 'mock', false, '2026-12-11');
    expect(reviews.c1.box).toBe(1);
    expect(reviews.c1.nextReviewDate).toBe(addDays('2026-12-11', 1));
    expect(reviews.c1.wrongCount).toBe(1);
  });

  it('lists due cards with the most urgent first', () => {
    const reviews: Record<string, CardReviewState> = {
      c1: {
        cardId: 'c1',
        segmentId: 'mock',
        box: 3,
        nextReviewDate: '2026-12-10',
        correctCount: 2,
        wrongCount: 0,
        lastReviewedAt: '2026-12-03T00:00:00Z',
      },
      c2: {
        cardId: 'c2',
        segmentId: 'mock',
        box: 1,
        nextReviewDate: '2026-12-11',
        correctCount: 0,
        wrongCount: 1,
        lastReviewedAt: '2026-12-10T00:00:00Z',
      },
    };

    const dueIds = getDueCardIds(reviews, undefined, '2026-12-11');
    // c2 (box 1) is more urgent than c1 (box 3), even though c1 is declared first in mockSegment!
    expect(dueIds).toEqual(['c2', 'c1']);
  });

  it('calculates segment mastery stats accurately', () => {
    const reviews: Record<string, CardReviewState> = {
      c1: {
        cardId: 'c1',
        segmentId: 'mock',
        box: 4, // Mastered (100)
        nextReviewDate: '2026-12-25',
        correctCount: 3,
        wrongCount: 0,
        lastReviewedAt: '2026-12-11T00:00:00Z',
      },
      c2: {
        cardId: 'c2',
        segmentId: 'mock',
        box: 2, // Learning (45)
        nextReviewDate: '2026-12-10', // Due
        correctCount: 1,
        wrongCount: 0,
        lastReviewedAt: '2026-12-07T00:00:00Z',
      },
    };

    const stats = getSegmentMastery(mockSegment, reviews, '2026-12-11');
    expect(stats.totalCards).toBe(2);
    expect(stats.masteredCount).toBe(1);
    expect(stats.learningCount).toBe(1);
    expect(stats.newCount).toBe(0);
    expect(stats.dueCount).toBe(1);
    expect(stats.percent).toBe(73); // Math.round((100 + 45) / 2)
  });

  it('cleans markdown symbols for natural text-to-speech output', () => {
    expect(cleanTextForSpeech('Signal (`SOS`) — fast!')).toBe('Signal (SOS) , fast!');
  });
});

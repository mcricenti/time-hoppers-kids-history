import { describe, expect, it } from 'vitest';
import {
  addDays,
  getDueCardIds,
  getSegmentMastery,
  recordCardAnswer,
} from './srs';
import type { CardReviewState, HistorySegment } from '../types/history';

const mockSegment: HistorySegment = {
  id: 'mock',
  title: 'Mock Era',
  era: '1900',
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
  it('advances boxes on consecutive correct answers up to box 5', () => {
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

  it('filters due cards by date and optional segmentId', () => {
    const reviews: Record<string, CardReviewState> = {
      c1: {
        cardId: 'c1',
        segmentId: 'titanic',
        box: 2,
        nextReviewDate: '2026-12-10',
        correctCount: 1,
        wrongCount: 0,
        lastReviewedAt: '2026-12-07T00:00:00Z',
      },
      c2: {
        cardId: 'c2',
        segmentId: 'egypt',
        box: 1,
        nextReviewDate: '2026-12-11',
        correctCount: 0,
        wrongCount: 1,
        lastReviewedAt: '2026-12-10T00:00:00Z',
      },
      c3: {
        cardId: 'c3',
        segmentId: 'titanic',
        box: 3,
        nextReviewDate: '2026-12-20',
        correctCount: 2,
        wrongCount: 0,
        lastReviewedAt: '2026-12-11T00:00:00Z',
      },
    };

    expect(getDueCardIds(reviews, undefined, '2026-12-11')).toEqual(['c2', 'c1']);
    expect(getDueCardIds(reviews, 'titanic', '2026-12-11')).toEqual(['c1']);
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
});

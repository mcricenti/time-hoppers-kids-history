import type { CardReviewState, HistorySegment, LeitnerBox, QuizQuestion } from '../types/history';

/** Leitner spaced-repetition interval (in days) per mastery box. */
export const BOX_INTERVAL_DAYS: Record<LeitnerBox, number> = {
  1: 1,
  2: 3,
  3: 7,
  4: 14,
  5: 30,
};

/** Returns local YYYY-MM-DD date string. */
export function getLocalDateString(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Adds N days to a YYYY-MM-DD string and returns YYYY-MM-DD. */
export function addDays(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return getLocalDateString(dt);
}

/**
 * Updates a child's Leitner review record after answering a card.
 * - Correct: advances box up to 5 (Mastered), schedules next review by box interval.
 * - Incorrect: resets to box 1, schedules review for tomorrow (+1 day).
 */
export function recordCardAnswer(
  reviews: Record<string, CardReviewState>,
  cardId: string,
  segmentId: string,
  isCorrect: boolean,
  todayStr: string = getLocalDateString(),
  nowIso: string = new Date().toISOString(),
): Record<string, CardReviewState> {
  const existing = reviews[cardId];
  const currentBox: LeitnerBox = existing?.box ?? 1;

  const nextBox: LeitnerBox = isCorrect
    ? ((existing ? Math.min(5, currentBox + 1) : 2) as LeitnerBox)
    : 1;

  const intervalDays = BOX_INTERVAL_DAYS[nextBox];
  const nextReviewDate = addDays(todayStr, intervalDays);

  const updated: CardReviewState = {
    cardId,
    segmentId,
    box: nextBox,
    nextReviewDate,
    correctCount: (existing?.correctCount ?? 0) + (isCorrect ? 1 : 0),
    wrongCount: (existing?.wrongCount ?? 0) + (isCorrect ? 0 : 1),
    lastReviewedAt: nowIso,
  };

  return {
    ...reviews,
    [cardId]: updated,
  };
}

/** Returns card IDs due for spaced-repetition review today (nextReviewDate <= todayStr). */
export function getDueCardIds(
  reviews: Record<string, CardReviewState>,
  segmentId?: string,
  todayStr: string = getLocalDateString(),
): string[] {
  return Object.values(reviews)
    .filter((r) => {
      if (segmentId && r.segmentId !== segmentId) return false;
      return r.nextReviewDate <= todayStr;
    })
    .sort((a, b) => a.box - b.box || a.nextReviewDate.localeCompare(b.nextReviewDate))
    .map((r) => r.cardId);
}

export interface SegmentMasteryStats {
  percent: number;
  masteredCount: number;
  learningCount: number;
  newCount: number;
  totalCards: number;
  dueCount: number;
}

/**
 * Computes encouraging mastery progress across all unique cards in a segment.
 * Box 4–5 = Mastered (100%), Box 3 = 75%, Box 2 = 45%, Box 1 = 20%, Unseen = 0%.
 */
export function getSegmentMastery(
  segment: HistorySegment,
  reviews: Record<string, CardReviewState>,
  todayStr: string = getLocalDateString(),
): SegmentMasteryStats {
  const uniqueCardIds = new Set<string>();
  for (const mission of segment.missions) {
    for (const q of mission.questions) {
      uniqueCardIds.add(q.cardId);
    }
  }

  const totalCards = uniqueCardIds.size;
  if (totalCards === 0) {
    return {
      percent: 0,
      masteredCount: 0,
      learningCount: 0,
      newCount: 0,
      totalCards: 0,
      dueCount: 0,
    };
  }

  let scoreSum = 0;
  let masteredCount = 0;
  let learningCount = 0;
  let newCount = 0;
  let dueCount = 0;

  for (const cardId of uniqueCardIds) {
    const rev = reviews[cardId];
    if (!rev) {
      newCount += 1;
      continue;
    }

    if (rev.nextReviewDate <= todayStr) {
      dueCount += 1;
    }

    if (rev.box >= 4) {
      masteredCount += 1;
      scoreSum += 100;
    } else if (rev.box === 3) {
      learningCount += 1;
      scoreSum += 75;
    } else if (rev.box === 2) {
      learningCount += 1;
      scoreSum += 45;
    } else {
      learningCount += 1;
      scoreSum += 20;
    }
  }

  return {
    percent: Math.round(scoreSum / totalCards),
    masteredCount,
    learningCount,
    newCount,
    totalCards,
    dueCount,
  };
}

/** Looks up quiz questions matching a list of due card IDs across segments. */
export function findQuestionsForCardIds(
  segments: HistorySegment[],
  cardIds: string[],
): Array<{ segment: HistorySegment; question: QuizQuestion }> {
  const targetSet = new Set(cardIds);
  const seen = new Set<string>();
  const results: Array<{ segment: HistorySegment; question: QuizQuestion }> = [];

  for (const segment of segments) {
    for (const mission of segment.missions) {
      for (const question of mission.questions) {
        if (targetSet.has(question.cardId) && !seen.has(question.cardId)) {
          seen.add(question.cardId);
          results.push({ segment, question });
        }
      }
    }
  }
  return results;
}

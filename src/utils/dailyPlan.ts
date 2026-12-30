import type {
  AgeMode,
  CardReviewState,
  ChildProfile,
  HistorySegment,
  Mission,
  QuizQuestion,
} from '../types/history';
import { getDueCardIds, getLocalDateString } from './srs';

/**
 * How many review questions fit in one sitting.
 * - `warmUp`: the most that open a chapter. With more than this waiting, it is a Memory Day.
 * - `memoryDay`: the most in a session that is only review.
 */
export const REVIEW_LIMITS: Record<AgeMode, { warmUp: number; memoryDay: number }> = {
  age8: { warmUp: 8, memoryDay: 12 },
  age5: { warmUp: 6, memoryDay: 10 },
};

/** After this many Memory Days the next chapter opens, even if some facts are still waiting. */
export const MAX_MEMORY_DAYS_IN_ROW = 2;

export interface ReviewItem {
  segment: HistorySegment;
  mission: Mission;
  question: QuizQuestion;
}

export type DailyPlan =
  /** The usual day: a few review questions, then the next chapter. */
  | { kind: 'chapter'; segment: HistorySegment; mission: Mission; reviewCount: number }
  /** Too many facts are waiting (or every chapter is done), so today is only review. */
  | {
      kind: 'memory-day';
      reviewCount: number;
      /** 1 or 2: which Memory Day this is since the last new chapter. */
      dayInRow: number;
      allChaptersDone: boolean;
      /** The worlds today's questions come from, in the order they come up. */
      worlds: HistorySegment[];
    };

/** Takes one item from each group in turn. Groups and their items keep the order they came in. */
function takeTurns<T>(items: T[], groupOf: (item: T) => string): T[] {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const key = groupOf(item);
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }
  const mixed: T[] = [];
  for (let round = 0; mixed.length < items.length; round += 1) {
    for (const group of groups.values()) {
      if (round < group.length) mixed.push(group[round]);
    }
  }
  return mixed;
}

/**
 * Every fact that is due, mixed so that worlds (and chapters inside a world) take turns.
 * Facts missed last time come first, since the child was told they would be back. After those,
 * the ones that have waited longest. Saved cards that are no longer in any lesson are left out,
 * so they can never hold back a new chapter.
 */
export function getMixedReview(
  segments: HistorySegment[],
  reviews: Record<string, CardReviewState>,
  segmentId?: string,
  today: string = getLocalDateString(),
): ReviewItem[] {
  const lessons = new Map<string, ReviewItem>();
  for (const segment of segments) {
    for (const mission of segment.missions) {
      for (const question of mission.questions) {
        if (!lessons.has(question.cardId)) lessons.set(question.cardId, { segment, mission, question });
      }
    }
  }

  const due = getDueCardIds(reviews, segmentId, today)
    .flatMap((cardId) => lessons.get(cardId) ?? [])
    .sort((a, b) =>
      reviews[a.question.cardId].nextReviewDate.localeCompare(reviews[b.question.cardId].nextReviewDate),
    );
  const wasMissed = (item: ReviewItem) => reviews[item.question.cardId].box === 1;
  const mix = (items: ReviewItem[]) =>
    takeTurns(takeTurns(items, (i) => i.mission.id), (i) => i.segment.id);

  return [...mix(due.filter(wasMissed)), ...mix(due.filter((item) => !wasMissed(item)))];
}

function getNextChapter(
  segments: HistorySegment[],
  completedIds: string[],
): { segment: HistorySegment; mission: Mission } | null {
  for (const segment of segments) {
    for (const mission of segment.missions) {
      if (!completedIds.includes(mission.id)) return { segment, mission };
    }
  }
  return null;
}

/** What "Start Today's Mission" does today. */
export function planToday(
  segments: HistorySegment[],
  profile: Pick<ChildProfile, 'ageMode' | 'completedMissionIds' | 'memoryDaysInRow' | 'reviews'>,
  today: string = getLocalDateString(),
): DailyPlan {
  const { warmUp, memoryDay } = REVIEW_LIMITS[profile.ageMode];
  const waiting = getMixedReview(segments, profile.reviews, undefined, today);
  const next = getNextChapter(segments, profile.completedMissionIds);

  const chapterIsOwed = profile.memoryDaysInRow >= MAX_MEMORY_DAYS_IN_ROW;
  if (next ? waiting.length > warmUp && !chapterIsOwed : waiting.length > 0) {
    const cards = waiting.slice(0, memoryDay);
    return {
      kind: 'memory-day',
      reviewCount: cards.length,
      dayInRow: profile.memoryDaysInRow + 1,
      allChaptersDone: !next,
      worlds: [...new Set(cards.map((item) => item.segment))],
    };
  }
  return {
    kind: 'chapter',
    // With every chapter done and nothing due, start again from the first one.
    ...(next ?? { segment: segments[0], mission: segments[0].missions[0] }),
    reviewCount: Math.min(waiting.length, warmUp),
  };
}

/** About how long some review questions take, counting listening to them. */
export function reviewMinutes(questionCount: number): number {
  return Math.round(questionCount * 0.65);
}

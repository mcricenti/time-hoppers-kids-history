import { describe, expect, it } from 'vitest';
import { SEGMENTS } from '../data/segments';
import type { AgeMode, CardReviewState, ChildProfile, LeitnerBox } from '../types/history';
import { getMixedReview, planToday, REVIEW_LIMITS } from './dailyPlan';
import { addDays, recordCardAnswer } from './srs';
import { applySessionCompletionToProfile, createDefaultProfiles } from './storage';

const TODAY = '2026-12-30';
const CHAPTERS = SEGMENTS.flatMap((segment) => segment.missions.map((mission) => ({ segment, mission })));

function card(cardId: string, segmentId: string, nextReviewDate: string, box: LeitnerBox = 2): CardReviewState {
  return { cardId, segmentId, box, nextReviewDate, correctCount: 1, wrongCount: 0, lastReviewedAt: '' };
}

/** A child who finished the first `count` chapters, with every fact due since `dueDate`. */
function childAfter(count: number, ageMode: AgeMode, dueDate = '2026-12-25'): ChildProfile {
  const child: ChildProfile = { ...createDefaultProfiles(TODAY)[0], ageMode };
  for (const { segment, mission } of CHAPTERS.slice(0, count)) {
    child.completedMissionIds.push(mission.id);
    for (const q of mission.questions) child.reviews[q.cardId] = card(q.cardId, segment.id, dueDate);
  }
  return child;
}

const worldsOf = (items: ReturnType<typeof getMixedReview>) => items.map((i) => i.segment.id);

describe('mixed daily review', () => {
  it('brings back facts from finished worlds and lets the worlds take turns', () => {
    const child = childAfter(12, 'age8'); // two whole worlds and part of a third
    const review = getMixedReview(SEGMENTS, child.reviews, undefined, TODAY);
    expect(review).toHaveLength(48);
    const first = worldsOf(review).slice(0, 8);
    expect(new Set(first).size).toBe(3);
    first.slice(1).forEach((world, i) => expect(world).not.toBe(first[i]));
  });

  it('lets chapters take turns when only one world is due', () => {
    const child = childAfter(3, 'age8');
    const chapters = getMixedReview(SEGMENTS, child.reviews, SEGMENTS[0].id, TODAY).map((i) => i.mission.id);
    expect(chapters).toHaveLength(12);
    chapters.slice(1).forEach((id, i) => expect(id).not.toBe(chapters[i]));
  });

  it('asks facts missed last time first, then the ones that waited longest', () => {
    const [a, b, c] = CHAPTERS[0].mission.questions.map((q) => q.cardId);
    const world = SEGMENTS[0].id;
    const reviews = {
      [a]: card(a, world, '2026-12-29', 3),
      [b]: card(b, world, '2026-12-01', 4),
      [c]: card(c, world, '2026-12-30', 1),
    };
    const order = getMixedReview(SEGMENTS, reviews, undefined, TODAY).map((i) => i.question.cardId);
    expect(order).toEqual([c, b, a]);
  });
});

describe('planToday', () => {
  it('opens the next chapter with a warm-up while few facts are waiting', () => {
    expect(planToday(SEGMENTS, childAfter(0, 'age8'), TODAY)).toMatchObject({ kind: 'chapter', reviewCount: 0 });
    const plan = planToday(SEGMENTS, childAfter(2, 'age8'), TODAY);
    expect(plan).toMatchObject({ kind: 'chapter', reviewCount: 8 });
    expect(plan.kind === 'chapter' && plan.mission.id).toBe(CHAPTERS[2].mission.id);
  });

  it('keeps the first day short for a child with a big pile of waiting facts', () => {
    for (const ageMode of ['age8', 'age5'] as const) {
      const plan = planToday(SEGMENTS, childAfter(40, ageMode), TODAY);
      expect(plan).toMatchObject({
        kind: 'memory-day',
        reviewCount: REVIEW_LIMITS[ageMode].memoryDay,
        dayInRow: 1,
        allChaptersDone: false,
      });
    }
  });

  it('never holds a new chapter for more than two Memory Days', () => {
    let child = childAfter(40, 'age5');
    for (const day of [1, 2]) {
      expect(planToday(SEGMENTS, child, TODAY)).toMatchObject({ kind: 'memory-day', dayInRow: day });
      child = applySessionCompletionToProfile(child, 7, undefined, undefined, TODAY, true);
    }
    expect(planToday(SEGMENTS, child, TODAY)).toMatchObject({
      kind: 'chapter',
      reviewCount: REVIEW_LIMITS.age5.warmUp,
    });
  });

  it('is not held back by saved cards that are no longer in any lesson', () => {
    const child = childAfter(1, 'age8', '2027-01-05');
    for (let i = 0; i < 20; i += 1) child.reviews[`gone-${i}`] = card(`gone-${i}`, 'titanic', '2026-12-01');
    expect(planToday(SEGMENTS, child, TODAY)).toMatchObject({ kind: 'chapter', reviewCount: 0 });
  });

  it('keeps reviewing once every chapter is done, and only then replays the first one', () => {
    const plan = planToday(SEGMENTS, childAfter(CHAPTERS.length, 'age8'), TODAY);
    expect(plan).toMatchObject({ kind: 'memory-day', allChaptersDone: true });
    const caughtUp = planToday(SEGMENTS, childAfter(CHAPTERS.length, 'age8', '2027-02-01'), TODAY);
    expect(caughtUp).toMatchObject({ kind: 'chapter', reviewCount: 0 });
  });
});

/** Plays "Start Today's Mission" once a day, missing every `missEvery`th first answer. */
function play90Days(ageMode: AgeMode, missEvery: number) {
  let child = childAfter(0, ageMode);
  let answered = 0;
  let longestReview = 0;
  let today = TODAY;
  for (let day = 0; day < 90; day += 1, today = addDays(today, 1)) {
    const plan = planToday(SEGMENTS, child, today);
    const answer = (cardId: string, segmentId: string) => {
      answered += 1;
      const isRight = answered % missEvery !== 0;
      const save = (right: boolean, retry: boolean) => {
        const reviews = recordCardAnswer(child.reviews, cardId, segmentId, right, today, today, retry);
        child = { ...child, reviews };
      };
      save(isRight, false);
      return () => !isRight && save(true, true);
    };
    const review = getMixedReview(SEGMENTS, child.reviews, undefined, today).slice(0, plan.reviewCount);
    longestReview = Math.max(longestReview, review.length);
    review.forEach((item) => answer(item.question.cardId, item.segment.id));
    if (plan.kind === 'chapter') {
      plan.mission.questions.map((q) => answer(q.cardId, plan.segment.id)).forEach((retry) => retry());
    }
    const missionId = plan.kind === 'chapter' ? plan.mission.id : undefined;
    child = applySessionCompletionToProfile(child, 8, missionId, undefined, today, !missionId);
  }
  const cards = Object.values(child.reviews);
  return {
    chapters: child.completedMissionIds.length,
    facts: cards.length,
    mastered: cards.filter((c) => c.box >= 4).length,
    overdue: cards.filter((c) => c.nextReviewDate < today).length,
    longestReview,
  };
}

describe('90 days of daily missions', () => {
  it('masters most facts and still opens new chapters, at both ages', () => {
    for (const ageMode of ['age8', 'age5'] as const) {
      const result = play90Days(ageMode, 10); // nine right out of ten
      expect(result.chapters).toBeGreaterThanOrEqual(35);
      expect(result.mastered / result.facts).toBeGreaterThan(0.7);
      expect(result.overdue / result.facts).toBeLessThan(0.2);
      expect(result.longestReview).toBeLessThanOrEqual(REVIEW_LIMITS[ageMode].memoryDay);
    }
  });
});

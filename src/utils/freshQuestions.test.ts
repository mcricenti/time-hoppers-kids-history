import { describe, expect, it } from 'vitest';
import { SEGMENTS } from '../data/segments';
import { FRESH_ITEMS } from '../data/fresh';
import { SIM_QUESTIONS } from '../data/fresh/simQuestions';
import type { QuizQuestion } from '../types/history';
import { SAME_FACT_QUESTIONS } from '../data/fresh/sameFact';
import { getSlideTry, getWorldClue, pickRetry, pickReview, pickVersion, versionCount } from './freshQuestions';
import { fleschKincaidGrade } from './readability';

const CARDS = SEGMENTS.flatMap((segment) =>
  segment.missions.flatMap((mission) =>
    mission.questions.map((question) => ({ segment, mission, question })),
  ),
);

function expectPlayable(q: QuizQuestion) {
  expect(q.promptAge8.length, q.id).toBeGreaterThan(8);
  expect(q.promptAge5.length, q.id).toBeGreaterThan(8);
  expect(q.explanationAge8.length, q.id).toBeGreaterThan(5);
  expect(q.explanationAge5.length, q.id).toBeGreaterThan(5);
  if (q.type === 'multiple-choice') {
    const options = q.options ?? [];
    expect(options.length, q.id).toBeGreaterThanOrEqual(3);
    expect(options.filter((o) => o.id === q.correctOptionId), q.id).toHaveLength(1);
    // Two choices that read the same would make a right answer look wrong.
    expect(new Set(options.map((o) => o.labelAge8.toLowerCase())).size, q.id).toBe(options.length);
    expect(new Set(options.map((o) => o.labelAge5.toLowerCase())).size, q.id).toBe(options.length);
  }
  if (q.type === 'true-false') expect(typeof q.correctBool, q.id).toBe('boolean');
}

describe('fresh questions', () => {
  it('can ask every card at least three ways before one comes back', () => {
    for (const { question } of CARDS) {
      const count = versionCount(question);
      expect(count, question.cardId).toBeGreaterThanOrEqual(3);
      const prompts = new Set<string>();
      for (let n = 0; n < count; n += 1) {
        const version = pickVersion(question, n);
        expect(version.cardId).toBe(question.cardId);
        expectPlayable(version);
        prompts.add(version.promptAge8);
      }
      expect(prompts.size, question.cardId).toBe(count);
      expect(pickVersion(question, 0)).toBe(question);
    }
  });

  it('never asks the same way twice in a row', () => {
    for (const { question } of CARDS) {
      for (let n = 0; n < versionCount(question) * 2; n += 1) {
        expect(pickVersion(question, n + 1).id).not.toBe(pickVersion(question, n).id);
      }
    }
  });

  it('never reviews a fact with a coin flip: every review has three or more choices', () => {
    for (const { question } of CARDS) {
      for (let n = 1; n <= 12; n += 1) {
        const version = pickVersion(question, n);
        expect(version.type, `${question.cardId} at ${n}`).not.toBe('true-false');
        expectPlayable(version);
      }
    }
  });

  it('asks the hand-written question at the first review of a pick-one or Fact or Fib card', () => {
    for (const { question } of CARDS) {
      if (question.type !== 'multiple-choice' && question.type !== 'true-false') continue;
      expect(pickVersion(question, 1).id).toBe(`${question.cardId}~fresh`);
    }
  });

  it('makes Captain Maybe right about one time in three, and changes the claim each lap', () => {
    const claims = CARDS.flatMap(({ question }) => [2, 3, 4].map((n) => pickVersion(question, n))).filter(
      (q) => q.promptAge8.includes('Captain Maybe'),
    );
    const right = claims.filter((q) => q.options?.[0].id === q.correctOptionId).length / claims.length;
    expect(claims.length).toBeGreaterThan(200);
    expect(right).toBeGreaterThan(0.23);
    expect(right).toBeLessThan(0.43);

    const { question } = CARDS.find((c) => c.question.type === 'multiple-choice')!;
    const lap = versionCount(question);
    expect(pickVersion(question, 2).id).not.toBe(pickVersion(question, 2 + lap).id);
  });

  it('brings a missed fact back easier each time, and always ends with the answer said together', () => {
    for (const { question } of CARDS) {
      for (const isAge5 of [true, false]) {
        const mostMisses = isAge5 ? 2 : 3;
        let asked = question;
        for (let misses = 1; misses <= mostMisses; misses += 1) {
          const retry = pickRetry(asked, misses, isAge5);
          const options = retry.question.options ?? [];
          expect(retry.question.type).toBe('multiple-choice');
          // The very same question comes back, not a neighbor fact. Games and Fact or Fib turn into choices.
          if (asked.type === 'multiple-choice') expect(retry.question.promptAge5).toBe(asked.promptAge5);
          expect(options).toHaveLength(mostMisses - misses + 1);
          expect(options.some((o) => o.id === retry.question.correctOptionId)).toBe(true);
          expect(retry.together).toBe(misses === mostMisses);
          asked = retry.question;
        }
      }
    }
  });

  it('asks a missed question again at the next review, then goes back to taking turns', () => {
    const review = { cardId: 'x', segmentId: 's', box: 1 as const, nextReviewDate: '', lastReviewedAt: '' };
    for (const { question } of CARDS) {
      const missed = pickReview(question, { ...review, correctCount: 4, wrongCount: 3, missedAt: 3 });
      expect(missed.id).toBe(pickVersion(question, 3).id);
      const next = pickReview(question, { ...review, correctCount: 5, wrongCount: 3 });
      expect(next.id).toBe(pickVersion(question, 8).id);

      const missedInLesson = pickReview(question, { ...review, correctCount: 1, wrongCount: 1, missedAt: 0 });
      if (question.type === 'true-false') expect(missedInLesson.type).toBe('multiple-choice');
      else expect(missedInLesson.id).toBe(question.id);
    }
  });

  it('has a same-fact question only for real Fact or Fib cards, once each', () => {
    const ids = SAME_FACT_QUESTIONS.map((q) => q.cardId);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(CARDS.find((c) => c.question.cardId === id)?.question.type, id ?? '').toBe('true-false');
    }
  });

  it('names the world of a mixed question, but not when that gives the answer away', () => {
    const find = (cardId: string) => CARDS.find((c) => c.question.cardId === cardId)!;
    const farm = find('vikings-most-were-farmers');
    expect(getWorldClue(farm.segment, pickVersion(farm.question, 1))).toBe(farm.segment.title);
    for (const { segment, question } of CARDS) {
      const version = pickVersion(question, 1);
      const right = version.options?.find((o) => o.id === version.correctOptionId);
      if (right?.labelAge8 === 'Harriet Tubman') expect(getWorldClue(segment, version)).toBeNull();
    }
  });

  it('gives every story scene one "you try" question from its own chapter', () => {
    for (const segment of SEGMENTS) {
      for (const mission of segment.missions) {
        for (const slide of mission.slides) {
          const q = getSlideTry(segment, slide);
          expect(q, `${segment.id} ${slide.id}`).not.toBeNull();
          expectPlayable(q!);
        }
      }
    }
  });

  it('points every fresh question at a real scene and card in the same chapter', () => {
    expect(Object.keys(FRESH_ITEMS).sort()).toEqual(SEGMENTS.map((s) => s.id).sort());
    for (const segment of SEGMENTS) {
      for (const item of FRESH_ITEMS[segment.id]) {
        const cardId = item.kind === 'pair' ? item.matchCardId : item.cardId;
        const bySlide = segment.missions.find((m) => m.slides.some((s) => s.id === item.slideId));
        const byCard = segment.missions.find((m) => m.questions.some((q) => q.cardId === cardId));
        if (item.slideId) expect(bySlide, `${segment.id} ${item.slideId}`).toBeDefined();
        if (cardId) expect(byCard, cardId).toBeDefined();
        if (bySlide && byCard) expect(byCard.id, `${cardId} ${item.slideId}`).toBe(bySlide.id);
      }
    }
  });

  it('asks about the simulation on a scene that has one', () => {
    const segment = SEGMENTS[0];
    const slide = { ...segment.missions[2].slides[1], simId: 'titanic-iceberg-dive' as const };
    expect(getSlideTry(segment, slide)?.promptAge8).toContain('Your sub');
    // One memory question for each world's simulation.
    expect(Object.keys(SIM_QUESTIONS)).toHaveLength(SEGMENTS.length);
  });

  it('keeps the new age 8 questions easy to read', () => {
    const text = [...Object.values(FRESH_ITEMS).flat(), ...SAME_FACT_QUESTIONS]
      .flatMap((item) => (item.kind === 'question' ? [item.ask, item.why] : []))
      .map((words) => (typeof words === 'string' ? words : words[0]))
      .join(' ');
    expect(fleschKincaidGrade(text)).toBeLessThanOrEqual(4.5);
  });
});

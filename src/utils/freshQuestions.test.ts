import { describe, expect, it } from 'vitest';
import { SEGMENTS } from '../data/segments';
import { FRESH_ITEMS } from '../data/fresh';
import { SIM_QUESTIONS } from '../data/fresh/simQuestions';
import type { QuizQuestion } from '../types/history';
import { getSlideTry, pickVersion, versionCount } from './freshQuestions';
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

  it('makes Captain Maybe right about half the time, and changes his mind each lap', () => {
    const claims = CARDS.map(({ question }) => pickVersion(question, 1)).filter((q) =>
      q.promptAge8.includes('Captain Maybe'),
    );
    const right = claims.filter((q) => q.correctBool).length / claims.length;
    expect(claims.length).toBeGreaterThan(200);
    expect(right).toBeGreaterThan(0.35);
    expect(right).toBeLessThan(0.65);

    const { question } = CARDS.find((c) => c.question.type === 'multiple-choice')!;
    const lap = versionCount(question);
    expect(pickVersion(question, 1).correctBool).not.toBe(pickVersion(question, 1 + lap).correctBool);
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
    const text = Object.values(FRESH_ITEMS)
      .flat()
      .flatMap((item) => (item.kind === 'question' ? [item.ask, item.why] : []))
      .map((words) => (typeof words === 'string' ? words : words[0]))
      .join(' ');
    expect(fleschKincaidGrade(text)).toBeLessThanOrEqual(4.5);
  });
});

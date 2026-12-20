import { describe, expect, it } from 'vitest';
import { fleschKincaidGrade, textStats } from './readability';
import { SEGMENTS } from '../data/segments';

describe('readability estimator', () => {
  it('scores simple text low and dense text high', () => {
    expect(fleschKincaidGrade('The cat sat on the mat. It was fun.')).toBeLessThan(2);
    expect(
      fleschKincaidGrade(
        'Extraordinarily sophisticated hydrodynamic engineering considerations necessitated comprehensive international regulatory reconsideration.',
      ),
    ).toBeGreaterThan(12);
  });

  it('counts numbers with commas as one word', () => {
    expect(textStats('It was 1,139 feet down.').words).toBe(5);
  });
});

describe('story text reading level for the age 8 profile', () => {
  for (const seg of SEGMENTS) {
    it(`${seg.id} stays readable for an 8-year-old`, () => {
      const grades = seg.missions.flatMap((m) => m.slides.map((s) => fleschKincaidGrade(s.textAge8)));
      const avg = grades.reduce((a, b) => a + b, 0) / grades.length;
      expect(avg).toBeLessThanOrEqual(4.5);
      expect(Math.max(...grades)).toBeLessThanOrEqual(7);
    });
  }
});

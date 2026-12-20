import { describe, expect, it } from 'vitest';
import {
  GATE_COOLDOWN_MS,
  checkParentAnswer,
  createParentChallenge,
  isGateLocked,
  registerGateFailure,
} from './parentGate';

describe('parent gate', () => {
  it('makes a two-digit by one-digit problem that changes', () => {
    const seen = new Set<string>();
    for (let i = 0; i < 50; i++) {
      const c = createParentChallenge();
      expect(c.a).toBeGreaterThanOrEqual(23);
      expect(c.a).toBeLessThanOrEqual(90);
      expect(c.a % 10).not.toBe(0);
      expect(c.b).toBeGreaterThanOrEqual(6);
      expect(c.b).toBeLessThanOrEqual(9);
      expect(c.answer).toBe(c.a * c.b);
      seen.add(`${c.a}x${c.b}`);
    }
    expect(seen.size).toBeGreaterThan(10);
  });

  it('is never the old fixed 6 × 4 question', () => {
    const lowest = createParentChallenge(() => 0);
    const highest = createParentChallenge(() => 0.9999);
    expect(lowest.answer).not.toBe(24);
    expect(highest.answer).not.toBe(24);
  });

  it('checks answers and ignores spaces and commas', () => {
    const c = { a: 47, b: 8, answer: 376 };
    expect(checkParentAnswer(c, '376')).toBe(true);
    expect(checkParentAnswer(c, ' 3 76 ')).toBe(true);
    expect(checkParentAnswer(c, '24')).toBe(false);
    expect(checkParentAnswer(c, '376abc')).toBe(false);
    expect(checkParentAnswer(c, '')).toBe(false);
  });

  it('pauses after three wrong answers in a row', () => {
    let s = { failures: 0, lockedUntil: null as number | null };
    s = registerGateFailure(s, 1000);
    s = registerGateFailure(s, 1000);
    expect(isGateLocked(s, 1000)).toBe(false);
    s = registerGateFailure(s, 1000);
    expect(isGateLocked(s, 1000)).toBe(true);
    expect(isGateLocked(s, 1000 + GATE_COOLDOWN_MS)).toBe(false);
  });
});

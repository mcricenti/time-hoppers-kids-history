/**
 * Grown-up check for the Parent Corner. Each time it opens it asks a new
 * two-digit by one-digit multiplication problem (like 47 × 8), so the answer
 * can't be memorized or read from the README. Wrong answers get a fresh
 * problem, and three misses in a row pause the check for a short while.
 */

export interface ParentChallenge {
  a: number;
  b: number;
  answer: number;
}

export const MAX_GATE_ATTEMPTS = 3;
export const GATE_COOLDOWN_MS = 30_000;

export function createParentChallenge(random: () => number = Math.random): ParentChallenge {
  // 23–89 so it avoids easy tens and teens; 6–9 so it isn't a simple fact.
  let a = 23 + Math.floor(random() * 67);
  if (a % 10 === 0) a += 1;
  const b = 6 + Math.floor(random() * 4);
  return { a, b, answer: a * b };
}

export function checkParentAnswer(challenge: ParentChallenge, input: string): boolean {
  const cleaned = input.trim().replace(/[,\s]/g, '');
  if (!/^\d+$/.test(cleaned)) return false;
  return Number(cleaned) === challenge.answer;
}

export interface GateState {
  failures: number;
  lockedUntil: number | null;
}

/** Records one wrong answer and starts the cooldown after too many in a row. */
export function registerGateFailure(state: GateState, now: number): GateState {
  const failures = state.failures + 1;
  if (failures >= MAX_GATE_ATTEMPTS) {
    return { failures: 0, lockedUntil: now + GATE_COOLDOWN_MS };
  }
  return { failures, lockedUntil: state.lockedUntil };
}

export function isGateLocked(state: GateState, now: number): boolean {
  return state.lockedUntil !== null && now < state.lockedUntil;
}

/** One text for both kids, or [age 8, age 5]. */
export type Words = string | [age8: string, age5: string];

/** [emoji, words for age 8, words for age 5 when they differ] */
export type Choice = [emoji: string, age8: string, age5?: string];

/** A second question about a fact, written from what the story slide says. */
export interface FreshQuestion {
  kind: 'question';
  /** The slide that teaches this idea. The child tries this question right after it. */
  slideId: string | null;
  /** The review card this belongs to, or null when it is only a "you try" question. */
  cardId: string | null;
  ask: Words;
  right: Choice;
  wrong: Choice[];
  why: Words;
}

/** Uses one pair from the chapter's matching game as the slide's "you try" question. */
export interface FreshPair {
  kind: 'pair';
  slideId: string;
  matchCardId: string;
  pairIndex: number;
}

export type FreshItem = FreshQuestion | FreshPair;

export function fresh(
  slideId: string | null,
  cardId: string | null,
  ask: Words,
  right: Choice,
  wrongA: Choice,
  wrongB: Choice,
  why: Words,
): FreshQuestion {
  return { kind: 'question', slideId, cardId, ask, right, wrong: [wrongA, wrongB], why };
}

export function pair(slideId: string, matchCardId: string, pairIndex: number): FreshPair {
  return { kind: 'pair', slideId, matchCardId, pairIndex };
}

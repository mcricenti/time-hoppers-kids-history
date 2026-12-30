import type { CardReviewState, HistorySegment, QuizOption, QuizQuestion, StorySlide } from '../types/history';
import { FRESH_ITEMS } from '../data/fresh';
import { SAME_FACT_QUESTIONS } from '../data/fresh/sameFact';
import { SIM_QUESTIONS } from '../data/fresh/simQuestions';
import type { Choice, FreshQuestion, Words } from '../data/fresh/types';

/**
 * Fresh questions: every fact can be asked several ways, so a child has to remember the fact
 * and can't just remember which button to press. The extra versions come from
 *  1. the hand-written question in src/data/fresh/,
 *  2. "Captain Maybe says…" (is this answer right, and if not, what is?), and
 *  3. single pairs and steps taken out of matching and ordering games.
 * Versions 2 and 3 reuse words already in the lesson, so they add no new facts.
 */

const age8 = (w: Words): string => (typeof w === 'string' ? w : w[0]);
const age5 = (w: Words): string => (typeof w === 'string' ? w : w[1]);

function toOption(id: string, [emoji, label8, label5]: Choice): QuizOption {
  return { id, emoji, labelAge8: label8, labelAge5: label5 ?? label8 };
}

function toQuizQuestion(id: string, item: FreshQuestion): QuizQuestion {
  return {
    id,
    cardId: item.cardId ?? id,
    type: 'multiple-choice',
    promptAge8: age8(item.ask),
    promptAge5: age5(item.ask),
    options: [toOption('right', item.right), ...item.wrong.map((w, i) => toOption(`wrong-${i}`, w))],
    correctOptionId: 'right',
    explanationAge8: age8(item.why),
    explanationAge5: age5(item.why),
  };
}

/** Hand-written second question for each review card. */
const HAND_WRITTEN = new Map<string, QuizQuestion>();
for (const items of Object.values(FRESH_ITEMS)) {
  for (const item of items) {
    if (item.kind === 'question' && item.cardId) {
      HAND_WRITTEN.set(item.cardId, toQuizQuestion(`${item.cardId}~fresh`, item));
    }
  }
}
// Where the hand-written question teaches a neighbor fact, reviews ask about the card's own fact.
for (const item of SAME_FACT_QUESTIONS) {
  if (item.cardId) HAND_WRITTEN.set(item.cardId, toQuizQuestion(`${item.cardId}~fresh`, item));
}

/** A steady number from a card id, so each card gets its own mix of true and false claims. */
function cardNumber(cardId: string): number {
  let sum = 0;
  for (const ch of cardId) sum += ch.charCodeAt(0);
  return sum;
}

const quote = (text: string): string => `“${text.replace(/[.!]+$/, '')}.”`;

/**
 * Turns a pick-one question into "Captain Maybe says X. Is that right?" The child can't just say no:
 * every "no" names a different answer. The captain is right one time in three, the same odds as
 * any other choice, so guessing doesn't pay.
 */
function toClaim(q: QuizQuestion, turn: number): QuizQuestion {
  const options = q.options ?? [];
  const right = options.find((o) => o.id === q.correctOptionId) ?? options[0];
  const said = [right, ...options.filter((o) => o.id !== right.id)][turn % options.length];
  const isTrue = said.id === right.id;
  return {
    id: `${q.id}~claim-${said.id}`,
    cardId: q.cardId,
    type: 'multiple-choice',
    promptAge8: `${q.promptAge8} Captain Maybe says: ${quote(said.labelAge8)} Is that right?`,
    promptAge5: `${q.promptAge5} Captain Maybe says: ${quote(said.labelAge5)} Is that right?`,
    hintAge8: q.hintAge8,
    hintAge5: q.hintAge5,
    options: [
      { id: said.id, emoji: '✅', labelAge8: 'Yes, that is right', labelAge5: 'Yes, that is right!' },
      ...options
        .filter((o) => o.id !== said.id)
        .map((o) => ({
          ...o,
          labelAge8: `No. The answer is: ${o.labelAge8}`,
          labelAge5: `No! It is this one: ${o.labelAge5}`,
        })),
    ],
    correctOptionId: right.id,
    explanationAge8: `${isTrue ? 'The captain got it!' : 'The captain mixed it up.'} The answer is: ${quote(right.labelAge8)}`,
    explanationAge5: `${isTrue ? 'The captain got it!' : 'Silly captain!'} The answer is: ${quote(right.labelAge5)}`,
  };
}

const DOTS = ['🔵', '🟡', '🟢', '🟣', '🟠'];

/** One pair from a matching game. Forward shows the left side; backward shows the right side. */
export function toPairQuestion(q: QuizQuestion, pairIndex: number, backward: boolean): QuizQuestion {
  const pairs = q.matchPairs ?? [];
  const target = pairs[pairIndex % pairs.length];
  const clue8 = backward ? target.rightAge8 : target.leftAge8;
  const clue5 = backward ? target.rightAge5 : target.leftAge5;
  return {
    id: `${q.id}~pair-${target.id}-${backward ? 'back' : 'front'}`,
    cardId: q.cardId,
    type: 'multiple-choice',
    promptAge8: `What goes with ${quote(clue8).replace('.”', '”')}?`,
    promptAge5: `What goes with ${quote(clue5).replace('.”', '”')}?`,
    options: pairs.map((p, i) => ({
      id: p.id,
      emoji: backward ? p.leftEmoji : DOTS[i % DOTS.length],
      labelAge8: backward ? p.leftAge8 : p.rightAge8,
      labelAge5: backward ? p.leftAge5 : p.rightAge5,
    })),
    correctOptionId: target.id,
    explanationAge8: `${target.leftAge8}: ${target.rightAge8}.`,
    explanationAge5: `${target.leftAge5}: ${target.rightAge5}!`,
  };
}

/** "What came right after (or before) X?" from an ordering game. */
function toNeighborQuestion(q: QuizQuestion, side: 'after' | 'before', pick: number): QuizQuestion {
  const items = q.orderItems ?? [];
  const at = side === 'after' ? pick % (items.length - 1) : 1 + (pick % (items.length - 1));
  const from = items[at];
  const answer = items[side === 'after' ? at + 1 : at - 1];
  const others = items.filter((i) => i.id !== from.id && i.id !== answer.id);
  if (others.length < 2) {
    // A three-step story leaves only two cards, so add one more choice to think about.
    const label = side === 'after' ? 'Nothing. It came last' : 'Nothing. It came first';
    others.push({ id: 'nothing', emoji: '🚫', labelAge8: label, labelAge5: label });
  }
  const clean = (text: string) => quote(text).replace('.”', '”');
  return {
    id: `${q.id}~${side}-${from.id}`,
    cardId: q.cardId,
    type: 'multiple-choice',
    promptAge8: `What came right ${side} ${clean(from.labelAge8)}?`,
    promptAge5: `What came right ${side} ${clean(from.labelAge5)}?`,
    options: [answer, ...others].map((i) => ({
      id: i.id,
      emoji: i.emoji,
      labelAge8: i.labelAge8,
      labelAge5: i.labelAge5,
    })),
    correctOptionId: answer.id,
    explanationAge8: `Here is the order. ${items.map((i, n) => `${n + 1}. ${i.labelAge8}.`).join(' ')}`,
    explanationAge5: `Here is the order. ${items.map((i, n) => `${n + 1}. ${i.labelAge5}.`).join(' ')}`,
  };
}

/** How many ways a card can be asked before the first one comes back. */
export function versionCount(question: QuizQuestion): number {
  if (question.type === 'match') return 1 + (question.matchPairs?.length ?? 0) * 2;
  if (question.type === 'order') return 1 + ((question.orderItems?.length ?? 1) - 1) * 2;
  const hand = HAND_WRITTEN.has(question.cardId);
  if (question.type === 'multiple-choice') return hand ? 4 : 2;
  return hand ? 3 : 1;
}

/**
 * Picks the way to ask a card, given how many times the child has answered it before.
 * The first time is always the lesson's own question. A Fact or Fib is a coin flip, so it is only
 * ever asked in the lesson. Every review after that has three or more choices.
 */
export function pickVersion(question: QuizQuestion, timesAnswered: number): QuizQuestion {
  if (timesAnswered === 0) return question;
  const count = versionCount(question);
  const step = timesAnswered % count;

  if (question.type === 'match') {
    if (step === 0) return question;
    const pairs = question.matchPairs?.length ?? 1;
    // Go around the pairs twice, so each one is asked from the front and from the back.
    const n = step - 1;
    const flip = pairs % 2 === 0 ? Math.floor(n / pairs) : 0;
    return toPairQuestion(question, n % pairs, (n + flip) % 2 === 1);
  }

  if (question.type === 'order') {
    if (step === 0) return question;
    const n = step - 1;
    return toNeighborQuestion(question, n % 2 === 0 ? 'after' : 'before', Math.floor(n / 2));
  }

  const hand = HAND_WRITTEN.get(question.cardId);
  const turn = cardNumber(question.cardId) + Math.floor(timesAnswered / count);

  if (question.type === 'multiple-choice') {
    if (step === 0) return question;
    if (step === 1 && hand) return hand;
    if (step === 2) return toClaim(question, turn);
    return toClaim(hand ?? question, turn + 1);
  }

  // The lesson asked this one as a Fact or Fib. From now on, take turns with the two fuller ways.
  if (!hand) return question;
  return timesAnswered % 2 === 1 ? hand : toClaim(hand, cardNumber(question.cardId) + timesAnswered / 2);
}

/** A missed question on its way back. `together` means the answer is shown and the child says it. */
export interface RetryQuestion {
  question: QuizQuestion;
  together: boolean;
}

/**
 * The next try at a question missed in a chapter quiz. It asks for the same fact, with one less wrong
 * choice after each miss (age 5 starts one step easier). A missed Fact or Fib or game comes back as
 * choices, since a second coin flip would prove nothing. When no wrong choices are left, the child
 * says the answer together with the app, so every fact ends right and nobody gets stuck.
 */
export function pickRetry(missed: QuizQuestion, misses: number, isAge5: boolean): RetryQuestion {
  const base = missed.type === 'multiple-choice' ? missed : pickVersion(missed, 1);
  const wrongLeft = Math.max(0, (isAge5 ? 2 : 3) - misses);
  const right = base.options?.filter((o) => o.id === base.correctOptionId) ?? [];
  const wrong = base.options?.filter((o) => o.id !== base.correctOptionId) ?? [];
  return {
    question: { ...base, options: [...right, ...wrong.slice(0, wrongLeft)] },
    together: wrongLeft === 0,
  };
}

/**
 * The world a mixed review question is about, so the child knows where it belongs. Left out when
 * the world's name would give the answer away.
 */
export function getWorldClue(segment: HistorySegment, question: QuizQuestion): string | null {
  const right = question.options?.find((o) => o.id === question.correctOptionId);
  if (!right) return segment.title;
  const answer = `${right.labelAge8} ${right.labelAge5}`.toLowerCase();
  const names = segment.title.toLowerCase().match(/[a-z]{4,}/g) ?? [];
  return names.some((name) => answer.includes(name)) ? null : segment.title;
}

export function timesAnswered(review: CardReviewState | undefined): number {
  return review ? review.correctCount + review.wrongCount : 0;
}

/**
 * The question for a card's next review. A missed question is asked the same way until it is right,
 * so a neighbor question can't stand in for it. After that the ways take turns again.
 */
export function pickReview(question: QuizQuestion, review: CardReviewState | undefined): QuizQuestion {
  if (review?.missedAt === undefined) return pickVersion(question, timesAnswered(review));
  const wasFactOrFib = review.missedAt === 0 && question.type === 'true-false';
  return pickVersion(question, wasFactOrFib ? 1 : review.missedAt);
}

/**
 * The "you try" question right after a story slide. A slide with a Play Lab simulation asks
 * about the simulation. Otherwise it asks about the one idea the slide just taught.
 * These are practice only and never change a review card.
 */
export function getSlideTry(segment: HistorySegment, slide: StorySlide): QuizQuestion | null {
  const simId = getSlideSimId(slide);
  const simQuestion = simId ? getSimQuestion(simId) : null;
  if (simQuestion) return simQuestion;

  const item = FRESH_ITEMS[segment.id]?.find((i) => i.slideId === slide.id);
  if (!item) return null;
  if (item.kind === 'question') return toQuizQuestion(`try~${segment.id}~${slide.id}`, item);

  const match = segment.missions.flatMap((m) => m.questions).find((q) => q.cardId === item.matchCardId);
  return match?.matchPairs ? toPairQuestion(match, item.pairIndex, false) : null;
}

/** The one question to answer from memory after a Play Lab simulation. */
export function getSimQuestion(simId: string): QuizQuestion | null {
  const item = SIM_QUESTIONS[simId];
  return item ? toQuizQuestion(`try~${simId}`, item) : null;
}

/** Slides get a `simId` when they show a Play Lab simulation. */
export function getSlideSimId(slide: StorySlide): string | undefined {
  return (slide as { simId?: string }).simId;
}

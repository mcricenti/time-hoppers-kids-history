import type { CardReviewState, HistorySegment, QuizOption, QuizQuestion, StorySlide } from '../types/history';
import { FRESH_ITEMS } from '../data/fresh';
import { SIM_QUESTIONS } from '../data/fresh/simQuestions';
import type { Choice, FreshQuestion, Words } from '../data/fresh/types';

/**
 * Fresh questions: every fact can be asked several ways, so a child has to remember the fact
 * and can't just remember which button to press. The extra versions come from
 *  1. the hand-written question in src/data/fresh/,
 *  2. "Captain Maybe says…" (is this answer a fact or a fib?), and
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

/** Steady yes/no from a card id, so half the first "Captain Maybe" claims are true and half are fibs. */
function startsTrue(cardId: string): boolean {
  let sum = 0;
  for (const ch of cardId) sum += ch.charCodeAt(0);
  return sum % 2 === 0;
}

const quote = (text: string): string => `“${text.replace(/[.!]+$/, '')}.”`;

/** Turns a pick-one question into "Captain Maybe says X. Fact or fib?" */
function toClaim(q: QuizQuestion, isTrue: boolean, wrongPick: number): QuizQuestion {
  const options = q.options ?? [];
  const right = options.find((o) => o.id === q.correctOptionId) ?? options[0];
  const wrong = options.filter((o) => o.id !== right.id);
  const said = isTrue ? right : wrong[wrongPick % wrong.length];
  return {
    id: `${q.id}~claim-${isTrue ? 'fact' : `fib-${wrongPick % wrong.length}`}`,
    cardId: q.cardId,
    type: 'true-false',
    promptAge8: `${q.promptAge8} Captain Maybe says: ${quote(said.labelAge8)} Fact or Fib?`,
    promptAge5: `${q.promptAge5} Captain Maybe says: ${quote(said.labelAge5)} Fact or Fib?`,
    hintAge8: q.hintAge8,
    hintAge5: q.hintAge5,
    correctBool: isTrue,
    explanationAge8: `${isTrue ? 'Fact!' : 'Fib!'} The answer is: ${quote(right.labelAge8)}`,
    explanationAge5: `${isTrue ? 'Fact!' : 'Fib!'} The answer is: ${quote(right.labelAge5)}`,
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
 * The first time is always the lesson's own question.
 */
export function pickVersion(question: QuizQuestion, timesAnswered: number): QuizQuestion {
  const count = versionCount(question);
  const step = timesAnswered % count;
  const lap = Math.floor(timesAnswered / count);
  if (step === 0) return question;

  if (question.type === 'match') {
    const pairs = question.matchPairs?.length ?? 1;
    // Go around the pairs twice, so each one is asked from the front and from the back.
    const n = step - 1;
    const flip = pairs % 2 === 0 ? Math.floor(n / pairs) : 0;
    return toPairQuestion(question, n % pairs, (n + flip) % 2 === 1);
  }

  if (question.type === 'order') {
    const n = step - 1;
    return toNeighborQuestion(question, n % 2 === 0 ? 'after' : 'before', Math.floor(n / 2));
  }

  const hand = HAND_WRITTEN.get(question.cardId);
  const isTrue = startsTrue(question.cardId) !== (lap % 2 === 1);

  if (question.type === 'multiple-choice') {
    if (step === 1) return toClaim(question, isTrue, lap);
    if (step === 2 && hand) return hand;
    // The two claims in one lap get opposite answers.
    return toClaim(hand ?? question, !isTrue, lap);
  }

  // Fact or Fib cards
  if (!hand) return question;
  return step === 1 ? toClaim(hand, isTrue, lap) : hand;
}

export function timesAnswered(review: CardReviewState | undefined): number {
  return review ? review.correctCount + review.wrongCount : 0;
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

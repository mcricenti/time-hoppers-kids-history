import type { OrderItem, QuestionType, QuizQuestion } from '../types/history';

/** Questions like "Which of these…" can't be answered before the choices, so ask what they remember. */
const NEEDS_CHOICES = /\b(which|what) (one )?of (these|the)\b|\bwhich (one|knight|place)\b/i;

/** What a child does before any choices show: answer from memory, out loud or typed. */
export function getThinkLine(question: QuizQuestion, isAge5: boolean): string {
  const prompt = isAge5 ? question.promptAge5 : question.promptAge8;
  switch (question.type) {
    case 'true-false':
      return isAge5
        ? 'Say it out loud first. Is it a fact or a fib?'
        : 'Answer first. Is it a fact or a fib, and how do you know?';
    case 'order':
      return isAge5
        ? 'These are mixed up! Which one came first? Say it out loud!'
        : 'These are mixed up. Say or type the right order before you move them.';
    case 'match':
      return isAge5
        ? 'What do you remember about each one? Say it out loud!'
        : 'Say or type what you remember about each one before you see the partners.';
    default:
      if (NEEDS_CHOICES.test(prompt)) {
        return isAge5
          ? 'What do you remember? Say it out loud first!'
          : 'Before you see the choices, tell what you remember.';
      }
      return isAge5
        ? 'Say your answer out loud first!'
        : 'Answer from memory first. Type it, or say it out loud.';
  }
}

/**
 * "Match each one" and "Put these in order" make no sense with nothing on screen, so those show
 * what the question is about. A match shows only its left side, never the partners.
 */
export function getThinkCues(
  question: QuizQuestion,
  shuffledOrder: OrderItem[],
  isAge5: boolean,
): { id: string; emoji: string; label: string }[] {
  if (question.type === 'match') {
    return (question.matchPairs ?? []).map((pair) => ({
      id: pair.id,
      emoji: pair.leftEmoji,
      label: isAge5 ? pair.leftAge5 : pair.leftAge8,
    }));
  }
  if (question.type === 'order') {
    return shuffledOrder.map((item) => ({
      id: item.id,
      emoji: item.emoji,
      label: isAge5 ? item.labelAge5 : item.labelAge8,
    }));
  }
  return [];
}

/** What to do once the choices show. */
export const REVEAL_LINE: Record<QuestionType, string> = {
  'multiple-choice': 'Now find the one that matches.',
  'true-false': 'Now tap your answer.',
  order: 'Now move the cards into order.',
  match: 'Tap a card on the left, then its partner on the right.',
};

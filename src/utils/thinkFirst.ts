import type { QuestionType, QuizQuestion } from '../types/history';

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
        ? 'What came first? Say it out loud!'
        : 'Before you see the cards, what do you think comes first?';
    case 'match':
      return isAge5
        ? 'What do you remember? Say it out loud first!'
        : 'Before you see the cards, tell one thing you remember.';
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

/** What to do once the choices show. */
export const REVEAL_LINE: Record<QuestionType, string> = {
  'multiple-choice': 'Now find the one that matches.',
  'true-false': 'Now tap your answer.',
  order: 'Now move the cards into order.',
  match: 'Tap a card on the left, then its partner on the right.',
};

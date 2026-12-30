import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SEGMENTS } from '../data/segments';
import type { QuestionType } from '../types/history';
import { QuestionCard } from './QuestionCard';
import { ReviewStars } from './ReviewStars';

const questions = SEGMENTS.flatMap((s) => s.missions.flatMap((m) => m.questions));
const first = (type: QuestionType) => questions.find((q) => q.type === type)!;

function show(type: QuestionType, isAge5: boolean): string {
  return renderToStaticMarkup(
    <QuestionCard
      question={first(type)}
      isAge5={isAge5}
      soundEnabled={false}
      autoNarrate={false}
      tag="Test"
      missLine="Good try!"
      onContinue={() => {}}
    />,
  );
}

describe('QuestionCard', () => {
  it('asks for an answer from memory before any choices show', () => {
    for (const type of ['multiple-choice', 'true-false', 'order', 'match'] as const) {
      for (const isAge5 of [true, false]) {
        const html = show(type, isAge5);
        expect(html).toContain('think-first');
        expect(html).not.toContain('option-btn');
        expect(html).not.toContain('order-row');
        expect(html).not.toContain('match-card');
      }
    }
  });

  it('shows what a match or order question is about, but never a match partner', () => {
    for (const isAge5 of [true, false]) {
      const match = show('match', isAge5).replaceAll('&quot;', '"').replaceAll('&#x27;', "'").replaceAll('&amp;', '&');
      for (const pair of first('match').matchPairs!) {
        expect(match).toContain(isAge5 ? pair.leftAge5 : pair.leftAge8);
        expect(match).not.toContain(isAge5 ? pair.rightAge5 : pair.rightAge8);
      }
      expect(show('order', isAge5).match(/<li/g)).toHaveLength(first('order').orderItems!.length);
      expect(show('multiple-choice', isAge5)).not.toContain('think-cues');
    }
  });

  it('lets the older child type, and the younger child just say it', () => {
    expect(show('multiple-choice', false)).toContain('Type your answer');
    expect(show('multiple-choice', true)).not.toContain('<input');
    expect(show('multiple-choice', true)).toContain('I said it!');
  });

  it('shows the answer and its one choice when a fact is said together', () => {
    const question = first('multiple-choice');
    const right = question.options!.find((o) => o.id === question.correctOptionId)!;
    const html = renderToStaticMarkup(
      <QuestionCard
        question={{ ...question, options: [right] }}
        isAge5
        together
        soundEnabled={false}
        autoNarrate={false}
        tag="Test"
        missLine="Good try!"
        onContinue={() => {}}
      />,
    );
    expect(html).not.toContain('think-first');
    expect(html).toContain('Say it out loud, then tap it!');
    expect(html.match(/option-btn/g)).toHaveLength(1);
  });

  it('says when extra practice does not grow the stars', () => {
    const review = {
      cardId: 'c',
      segmentId: 's',
      box: 2 as const,
      nextReviewDate: '2099-01-05',
      correctCount: 2,
      wrongCount: 0,
      lastReviewedAt: '',
    };
    expect(renderToStaticMarkup(<ReviewStars review={review} counted={false} />)).toContain(
      'Extra practice! Your stars can grow on Monday, January 5.',
    );
    expect(renderToStaticMarkup(<ReviewStars review={review} counted />)).toContain('Box 2');
  });
});

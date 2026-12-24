import type { CardReviewState } from '../types/history';
import { BOX_LABELS, formatReviewDay } from '../utils/srs';

/** The review stars shown after a graded question, and when they can grow next. */
export function ReviewStars({
  review,
  counted,
}: {
  review: CardReviewState | undefined;
  counted: boolean;
}) {
  const box = review?.box ?? 1;
  return (
    <div className="leitner-pill" title="5-Box Spaced Repetition Level">
      <span>
        {'★'.repeat(box)}
        {'☆'.repeat(5 - box)}
      </span>
      <span>
        {counted || !review
          ? `Box ${box}: ${BOX_LABELS[box]}`
          : `Extra practice! Your stars can grow ${formatReviewDay(review.nextReviewDate)}.`}
      </span>
    </div>
  );
}

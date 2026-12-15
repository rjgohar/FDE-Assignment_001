/** Leitner study rules (spec, "Leitner Rules"). Pure: no I/O. */

export const MIN_BOX = 1;
export const MAX_BOX = 5;

/** Correct moves up one box (capped at 5); wrong goes back to box 1. */
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : MIN_BOX;
}

/** The fields the study order needs. */
export type Reviewable = {
  box: number;
  last_reviewed_at: string | null;
  created_at: string;
};

/** Never reviewed (null) comes before any review, then oldest review first. */
function compareReviewTimes(a: string | null, b: string | null): number {
  if (a === null && b === null) return 0;
  if (a === null) return -1;
  if (b === null) return 1;
  return Date.parse(a) - Date.parse(b);
}

/**
 * The study queue order (Leitner Rule 6): box ascending, then never-reviewed
 * first, then oldest review, then oldest created. Returns a new array.
 */
export function orderStudyQueue<T extends Reviewable>(cards: T[]): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box ||
      compareReviewTimes(a.last_reviewed_at, b.last_reviewed_at) ||
      Date.parse(a.created_at) - Date.parse(b.created_at),
  );
}

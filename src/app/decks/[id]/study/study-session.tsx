"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  errorClass,
  largeButtonClass,
  primaryButtonClass,
  primaryColors,
  surfaceClass,
} from "@/app/ui";
import { answerCard } from "./actions";

export type StudyCard = { id: string; front: string; back: string };

type SessionProps = { deckId: string; queue: StudyCard[] };

/**
 * cacheComponents keeps a page's state when you navigate away and back, so a
 * finished session would reappear. Keying on bfcacheId starts a new session
 * (with the deck's current cards) on every fresh navigation, while browser
 * back/forward still returns to the session in progress.
 */
export function StudySession(props: SessionProps) {
  const { bfcacheId } = useRouter();
  return <Session key={bfcacheId} {...props} />;
}

/**
 * One pass through a fixed queue: each card is shown once, and a missed card
 * is not repeated. Each answer is saved before moving on.
 */
function Session(props: SessionProps) {
  // Snapshot the queue so a server re-render can never reorder the session.
  const [queue] = useState(props.queue);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [missedCount, setMissedCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (index >= queue.length) {
    return (
      <section className={`${surfaceClass} reveal flex flex-col items-center gap-6 px-6 py-10 text-center`}>
        <p className="text-2xl font-bold">
          Session complete: {correctCount} correct, {missedCount} missed
        </p>
        <Link href={`/decks/${props.deckId}`} className={primaryButtonClass}>
          Back to deck
        </Link>
      </section>
    );
  }

  const card = queue[index];

  async function answer(correct: boolean) {
    setSaving(true);
    setError(null);
    const result = await answerCard(props.deckId, card.id, correct).catch(
      () => ({ ok: false as const, error: "Could not save your answer. Please try again." }),
    );
    setSaving(false);
    if (!result.ok) {
      setError(result.error); // Stay on this card so the answer can be retried.
      return;
    }
    if (correct) setCorrectCount((n) => n + 1);
    else setMissedCount((n) => n + 1);
    setRevealed(false);
    setIndex((i) => i + 1);
  }

  const progress = (index / queue.length) * 100;

  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <p className="shrink-0 text-sm font-medium text-muted">
          Card {index + 1} / {queue.length}
        </p>
        <div aria-hidden="true" className="h-2 flex-1 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      <article className={`${surfaceClass} flex min-h-64 flex-col justify-center gap-6 p-6 sm:p-10`}>
        <p className="text-center text-2xl font-semibold break-words sm:text-3xl">
          {card.front}
        </p>
        {revealed && (
          <p className="reveal border-t border-line pt-6 text-center text-xl break-words text-muted">
            {card.back}
          </p>
        )}
      </article>
      {revealed ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(false)}
            className={`${largeButtonClass} border border-danger/30 bg-surface text-danger shadow-sm hover:bg-danger/5`}
          >
            Missed it
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(true)}
            className={`${largeButtonClass} bg-success text-white shadow-sm hover:bg-success/90`}
          >
            Got it
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className={`${largeButtonClass} ${primaryColors}`}
        >
          Show answer
        </button>
      )}
      <p aria-live="polite" className={errorClass}>
        {error}
      </p>
    </section>
  );
}

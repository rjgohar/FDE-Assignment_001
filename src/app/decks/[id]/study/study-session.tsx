"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  errorClass,
  largeButtonClass,
  primaryButtonClass,
  primaryColors,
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
      <section className="index-card reveal flex flex-col gap-6 rounded-lg px-5 pt-14 pb-6 sm:px-8">
        <p className="text-2xl leading-8 font-extrabold">
          Session complete: {correctCount} correct, {missedCount} missed
        </p>
        <Link href={`/decks/${props.deckId}`} className={`${primaryButtonClass} self-start`}>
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
      <article className="index-card flex min-h-[19.5rem] flex-col rounded-lg">
        <header className="flex h-14 items-center justify-between gap-4 px-5 sm:px-8">
          <p className="text-sm font-semibold text-ink-soft">
            Card {index + 1} / {queue.length}
          </p>
          <div
            aria-hidden="true"
            className="h-1.5 w-24 overflow-hidden rounded-full bg-rule/60 sm:w-40"
          >
            <div
              className="h-full rounded-full bg-pass transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
        </header>
        <div className="flex flex-col px-5 pb-8 sm:px-8">
          <p className="text-2xl leading-8 font-bold break-words">{card.front}</p>
          {revealed && (
            <p className="reveal mt-8 text-xl leading-8 break-words text-ink-soft">
              {card.back}
            </p>
          )}
        </div>
      </article>
      {revealed ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(false)}
            className={`${largeButtonClass} border-2 border-margin bg-card text-margin hover:bg-margin/10`}
          >
            Missed it
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(true)}
            className={`${largeButtonClass} bg-pass text-card hover:bg-pass/85`}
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

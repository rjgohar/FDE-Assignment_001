"use client";

import Link from "next/link";
import { useState } from "react";
import { answerCard } from "./actions";

export type StudyCard = { id: string; front: string; back: string };

/**
 * One pass through a fixed queue: each card is shown once, and a missed card
 * is not repeated. Each answer is saved before moving on.
 */
export function StudySession(props: { deckId: string; queue: StudyCard[] }) {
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
      <section className="flex flex-col gap-4">
        <p className="text-lg font-semibold">
          Session complete: {correctCount} correct, {missedCount} missed
        </p>
        <Link href={`/decks/${props.deckId}`} className="underline">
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

  return (
    <section className="flex flex-col gap-4">
      <p className="text-sm">
        Card {index + 1} / {queue.length}
      </p>
      <div className="border rounded p-4 flex flex-col gap-2">
        <p className="break-words text-lg">{card.front}</p>
        {revealed && <p className="break-words border-t pt-2">{card.back}</p>}
      </div>
      {revealed ? (
        <div className="flex gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(true)}
            className="border rounded px-3 py-1"
          >
            Got it
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(false)}
            className="border rounded px-3 py-1"
          >
            Missed it
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="self-start border rounded px-3 py-1"
        >
          Show answer
        </button>
      )}
      <p aria-live="polite" className="text-red-600">
        {error}
      </p>
    </section>
  );
}

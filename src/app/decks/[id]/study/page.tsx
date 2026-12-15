import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { orderStudyQueue } from "@/lib/leitner";
import { StudySession, type StudyCard } from "./study-session";

async function StudyDetails({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const deck = await getDeck(id);

  if (!deck) {
    return (
      <>
        <p>Deck not found</p>
        <Link href="/" className="underline">
          ← All decks
        </Link>
      </>
    );
  }

  const backLink = (
    <Link href={`/decks/${deck.id}`} className="underline">
      ← Back to deck
    </Link>
  );

  // Built once per page load and fixed for the whole session (Leitner Rule 7).
  const queue: StudyCard[] = orderStudyQueue(await listCards(deck.id)).map(
    ({ id, front, back }) => ({ id, front, back }),
  );

  if (queue.length === 0) {
    return (
      <>
        {backLink}
        <h1 className="text-2xl font-bold">{deck.name}</h1>
        <p>Add cards first</p>
      </>
    );
  }

  return (
    <>
      {backLink}
      <h1 className="text-2xl font-bold">Study: {deck.name}</h1>
      <StudySession deckId={deck.id} queue={queue} />
    </>
  );
}

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto w-full max-w-xl p-6 flex flex-col gap-6">
      <Suspense fallback={<p>Loading session…</p>}>
        <StudyDetails params={params} />
      </Suspense>
    </main>
  );
}

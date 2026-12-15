import { connection } from "next/server";
import { Suspense } from "react";
import {
  BackLink,
  deckTitleClass,
  emptyStateClass,
  pageClass,
} from "@/app/ui";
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
        <BackLink href="/">← All decks</BackLink>
        <p>Deck not found</p>
      </>
    );
  }

  const backLink = (
    <BackLink href={`/decks/${deck.id}`}>← Back to deck</BackLink>
  );

  // Built once per page load and fixed for the whole session (Leitner Rule 7).
  const queue: StudyCard[] = orderStudyQueue(await listCards(deck.id)).map(
    ({ id, front, back }) => ({ id, front, back }),
  );

  if (queue.length === 0) {
    return (
      <>
        {backLink}
        <h1 className={deckTitleClass}>
          {deck.name}
        </h1>
        <p className={emptyStateClass}>
          Add cards first
        </p>
      </>
    );
  }

  return (
    <>
      {backLink}
      <h1 className="text-xl font-bold text-ink-soft break-words">
        Study: {deck.name}
      </h1>
      <StudySession deckId={deck.id} queue={queue} />
    </>
  );
}

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className={pageClass}>
      <Suspense fallback={<p className="text-ink-soft">Loading session…</p>}>
        <StudyDetails params={params} />
      </Suspense>
    </main>
  );
}

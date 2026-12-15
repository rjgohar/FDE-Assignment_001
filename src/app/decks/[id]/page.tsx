import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { cardCountLabel } from "@/lib/format";
import {
  BackLink,
  deckTitleClass,
  pageClass,
  primaryButtonClass,
} from "@/app/ui";
import { AddCardForm } from "./add-card-form";
import { CardList } from "./card-list";

async function DeckDetails({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const deck = await getDeck(id);

  if (!deck) return <p>Deck not found</p>;

  const cards = await listCards(deck.id);

  return (
    <>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className={deckTitleClass}>{deck.name}</h1>
        {cards.length > 0 ? (
          <Link href={`/decks/${deck.id}/study`} className={primaryButtonClass}>
            Study {cardCountLabel(cards.length)}
          </Link>
        ) : (
          <p className="text-muted">Add cards first</p>
        )}
      </header>
      <AddCardForm deckId={deck.id} />
      <CardList deckId={deck.id} cards={cards} />
    </>
  );
}

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className={pageClass}>
      <BackLink href="/">← All decks</BackLink>
      <Suspense fallback={<p className="text-muted">Loading deck…</p>}>
        <DeckDetails params={params} />
      </Suspense>
    </main>
  );
}

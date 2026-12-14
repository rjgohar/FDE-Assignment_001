import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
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
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">{deck.name}</h1>
        {cards.length > 0 ? (
          <Link
            href={`/decks/${deck.id}/study`}
            className="border rounded px-3 py-1"
          >
            Study
          </Link>
        ) : (
          <p>Add cards first</p>
        )}
      </div>
      <AddCardForm deckId={deck.id} />
      <CardList deckId={deck.id} cards={cards} />
    </>
  );
}

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto w-full max-w-xl p-6 flex flex-col gap-6">
      <Link href="/" className="underline">
        ← All decks
      </Link>
      <Suspense fallback={<p>Loading deck…</p>}>
        <DeckDetails params={params} />
      </Suspense>
    </main>
  );
}

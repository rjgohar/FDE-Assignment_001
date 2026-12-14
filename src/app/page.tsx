import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { listDecks } from "@/lib/decks";
import { deleteDeck } from "./actions";
import { CreateDeckForm } from "./create-deck-form";

async function DeckList() {
  await connection();
  const decks = await listDecks();

  if (decks.length === 0) {
    return <p>No decks yet. Create one above.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {decks.map((deck) => (
        <li key={deck.id} className="flex items-center justify-between gap-2">
          <Link href={`/decks/${deck.id}`} className="underline">
            {deck.name}
          </Link>
          <form action={deleteDeck.bind(null, deck.id)}>
            <button type="submit" className="border rounded px-2 py-1">
              Delete
            </button>
          </form>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-xl p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-bold">StudySprint</h1>
      <CreateDeckForm />
      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Decks</h2>
        <Suspense fallback={<p>Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}

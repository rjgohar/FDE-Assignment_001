import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { listDecks } from "@/lib/decks";
import { deleteDeck } from "./actions";
import { CreateDeckForm } from "./create-deck-form";
import {
  dangerButtonClass,
  emptyStateClass,
  pageClass,
  surfaceClass,
} from "./ui";

async function DeckList() {
  await connection();
  const decks = await listDecks();

  if (decks.length === 0) {
    return (
      <p className={emptyStateClass}>
        No decks yet. Create one above.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {decks.map((deck) => (
        <li
          key={deck.id}
          className={`${surfaceClass} flex items-center gap-2 pr-2`}
        >
          <Link
            href={`/decks/${deck.id}`}
            className="flex min-h-14 min-w-0 flex-1 items-center rounded-l-lg px-4 text-lg font-semibold break-words hover:bg-desk/50"
          >
            <span className="min-w-0 break-words">{deck.name}</span>
          </Link>
          <form action={deleteDeck.bind(null, deck.id)}>
            <button type="submit" className={dangerButtonClass}>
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
    <main className={pageClass}>
      <h1 className="text-4xl font-extrabold tracking-tight">StudySprint</h1>
      <CreateDeckForm />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">Decks</h2>
        <Suspense fallback={<p className="text-ink-soft">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}

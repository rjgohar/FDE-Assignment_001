import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { listDecks } from "@/lib/decks";
import { cardCountLabel } from "@/lib/format";
import { deleteDeck } from "./actions";
import { CreateDeckForm } from "./create-deck-form";
import {
  deleteButtonClass,
  emptyStateClass,
  pageClass,
  sectionTitleClass,
  surfaceClass,
} from "./ui";

async function DeckList() {
  await connection();
  const decks = await listDecks();

  if (decks.length === 0) {
    return <p className={emptyStateClass}>No decks yet. Create one above.</p>;
  }

  return (
    <ul className="flex flex-col gap-3">
      {decks.map((deck) => (
        <li
          key={deck.id}
          className={`${surfaceClass} flex items-center gap-2 pr-2 transition-colors hover:border-accent/40`}
        >
          <Link
            href={`/decks/${deck.id}`}
            className="group flex min-h-16 min-w-0 flex-1 flex-col justify-center rounded-l-xl px-4 py-3"
          >
            <span className="min-w-0 break-words font-semibold group-hover:text-accent">
              {deck.name}
            </span>
            <span className="text-sm text-muted">
              {cardCountLabel(deck.cardCount)}
            </span>
          </Link>
          <form action={deleteDeck.bind(null, deck.id)}>
            <button type="submit" className={deleteButtonClass}>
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
      <h1 className="text-3xl font-bold tracking-tight">StudySprint</h1>
      <CreateDeckForm />
      <section className="flex flex-col gap-3">
        <h2 className={sectionTitleClass}>Decks</h2>
        <Suspense fallback={<p className="text-muted">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}

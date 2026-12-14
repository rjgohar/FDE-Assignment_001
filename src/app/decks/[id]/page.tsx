import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { getDeck } from "@/lib/decks";

async function DeckDetails({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const deck = await getDeck(id);

  if (!deck) return <p>Deck not found</p>;

  return <h1 className="text-2xl font-bold">{deck.name}</h1>;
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

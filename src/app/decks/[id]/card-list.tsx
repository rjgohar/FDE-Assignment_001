import type { Card } from "@/lib/cards";
import { deleteCard } from "./actions";

export function CardList({ deckId, cards }: { deckId: string; cards: Card[] }) {
  if (cards.length === 0) return null;

  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-lg font-semibold">Cards ({cards.length})</h2>
      <ul className="flex flex-col gap-2">
        {cards.map((card) => (
          <li
            key={card.id}
            className="flex items-start justify-between gap-2 border rounded p-2"
          >
            <div className="flex flex-col gap-1 min-w-0">
              <p className="break-words">
                <span className="font-medium">Q:</span> {card.front}
              </p>
              <p className="break-words">
                <span className="font-medium">A:</span> {card.back}
              </p>
              <p className="text-sm">Box {card.box}</p>
            </div>
            <form action={deleteCard.bind(null, deckId, card.id)}>
              <button type="submit" className="border rounded px-2 py-1">
                Delete
              </button>
            </form>
          </li>
        ))}
      </ul>
    </section>
  );
}

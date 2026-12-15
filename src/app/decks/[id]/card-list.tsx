import { BoxBadge, dangerButtonClass, surfaceClass } from "@/app/ui";
import type { Card } from "@/lib/cards";
import { deleteCard } from "./actions";

export function CardList({ deckId, cards }: { deckId: string; cards: Card[] }) {
  if (cards.length === 0) return null;

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl font-bold">Cards ({cards.length})</h2>
      <ul className="flex flex-col gap-2">
        {cards.map((card) => (
          <li
            key={card.id}
            className={`${surfaceClass} flex flex-col gap-3 p-4`}
          >
            <div className="flex min-w-0 flex-col gap-1">
              <p className="break-words font-semibold">
                <span className="text-ink-soft">Q:</span> {card.front}
              </p>
              <p className="break-words">
                <span className="font-semibold text-ink-soft">A:</span> {card.back}
              </p>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-ink/10 pt-2">
              <BoxBadge box={card.box} />
              <form action={deleteCard.bind(null, deckId, card.id)}>
                <button type="submit" className={dangerButtonClass}>
                  Delete
                </button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

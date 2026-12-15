import {
  BoxBadge,
  deleteButtonClass,
  sectionTitleClass,
  surfaceClass,
} from "@/app/ui";
import type { Card } from "@/lib/cards";
import { deleteCard } from "./actions";

export function CardList({ deckId, cards }: { deckId: string; cards: Card[] }) {
  if (cards.length === 0) return null;

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h2 className={sectionTitleClass}>Cards ({cards.length})</h2>
        <p className="text-sm text-muted">
          Answers are hidden. Tap Study to reveal them.
        </p>
      </div>
      <ul className="flex flex-col gap-3">
        {cards.map((card) => (
          <li key={card.id} className={`${surfaceClass} flex flex-col gap-3 p-4`}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-col gap-1">
                <p className="break-words font-semibold">
                  <span className="text-muted">Q:</span> {card.front}
                </p>
                {/* The answer is never sent to the page; it shows only while studying. */}
                <p className="text-muted">
                  <span className="font-semibold">A:</span>{" "}
                  <span aria-label="Answer hidden">****</span>
                </p>
              </div>
              <BoxBadge box={card.box} />
            </div>
            <form
              action={deleteCard.bind(null, deckId, card.id)}
              className="-mb-2 -mr-2 self-end"
            >
              <button type="submit" className={deleteButtonClass}>
                Delete
              </button>
            </form>
          </li>
        ))}
      </ul>
    </section>
  );
}

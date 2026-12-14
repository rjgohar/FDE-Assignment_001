import "server-only";
import { isUuid } from "./ids";
import { db } from "./supabase";

export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  last_reviewed_at: string | null;
  created_at: string;
};

const CARD_COLUMNS = "id, deck_id, front, back, box, last_reviewed_at, created_at";

/** Cards of a deck, oldest first. Empty for a malformed deck id. */
export async function listCards(deckId: string): Promise<Card[]> {
  if (!isUuid(deckId)) return [];
  const { data, error } = await db()
    .from("cards")
    .select(CARD_COLUMNS)
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Could not load cards: ${error.message}`);
  return data;
}

/** New cards start in box 1 (database default). */
export async function insertCard(
  deckId: string,
  front: string,
  back: string,
): Promise<void> {
  if (!isUuid(deckId)) throw new Error("Invalid deck id");
  const { error } = await db()
    .from("cards")
    .insert({ deck_id: deckId, front, back });
  if (error) throw new Error(`Could not create card: ${error.message}`);
}

export async function removeCard(deckId: string, cardId: string): Promise<void> {
  if (!isUuid(deckId) || !isUuid(cardId)) return;
  const { error } = await db()
    .from("cards")
    .delete()
    .eq("id", cardId)
    .eq("deck_id", deckId);
  if (error) throw new Error(`Could not delete card: ${error.message}`);
}

import "server-only";
import { isUuid } from "./ids";
import { db } from "./supabase";

export type Deck = { id: string; name: string; created_at: string };

const DECK_COLUMNS = "id, name, created_at";

export type DeckSummary = Deck & { cardCount: number };

/** All decks, oldest first, each with its number of cards. */
export async function listDecks(): Promise<DeckSummary[]> {
  const { data, error } = await db()
    .from("decks")
    .select(`${DECK_COLUMNS}, cards(count)`)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Could not load decks: ${error.message}`);
  return data.map(({ cards, ...deck }) => ({
    ...deck,
    cardCount: cards[0]?.count ?? 0,
  }));
}

/** Returns null when the id is malformed or no deck has it. */
export async function getDeck(id: string): Promise<Deck | null> {
  if (!isUuid(id)) return null;
  const { data, error } = await db()
    .from("decks")
    .select(DECK_COLUMNS)
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Could not load deck: ${error.message}`);
  return data;
}

export async function insertDeck(name: string): Promise<void> {
  const { error } = await db().from("decks").insert({ name });
  if (error) throw new Error(`Could not create deck: ${error.message}`);
}

/** Cards are removed by the database's on delete cascade. */
export async function removeDeck(id: string): Promise<void> {
  if (!isUuid(id)) return;
  const { error } = await db().from("decks").delete().eq("id", id);
  if (error) throw new Error(`Could not delete deck: ${error.message}`);
}

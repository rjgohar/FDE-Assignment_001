"use server";

import { revalidatePath } from "next/cache";
import { recordAnswer } from "@/lib/cards";

export type AnswerResult = { ok: true } | { ok: false; error: string };

/** Saves one study answer right away, so progress survives a closed tab. */
export async function answerCard(
  deckId: string,
  cardId: string,
  correct: boolean,
): Promise<AnswerResult> {
  if (typeof correct !== "boolean") {
    return { ok: false, error: "Invalid answer" };
  }
  try {
    await recordAnswer(deckId, cardId, correct);
  } catch (err) {
    console.error(err);
    return { ok: false, error: "Could not save your answer. Please try again." };
  }
  revalidatePath(`/decks/${deckId}`);
  return { ok: true };
}

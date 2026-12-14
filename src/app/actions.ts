"use server";

import { revalidatePath } from "next/cache";
import { insertDeck, removeDeck } from "@/lib/decks";
import { validateDeckName } from "@/lib/validation";

export type FormState = { error?: string };

export async function createDeck(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = validateDeckName(formData.get("name"));
  if (!result.ok) return { error: result.error };
  try {
    await insertDeck(result.value);
  } catch (err) {
    console.error(err);
    return { error: "Could not create the deck. Please try again." };
  }
  revalidatePath("/");
  return {};
}

export async function deleteDeck(id: string): Promise<void> {
  await removeDeck(id);
  revalidatePath("/");
  revalidatePath(`/decks/${id}`);
}

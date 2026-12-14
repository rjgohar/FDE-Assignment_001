"use server";

import { revalidatePath } from "next/cache";
import { insertCard, removeCard } from "@/lib/cards";
import { validateCard, type CardErrors, type CardInput } from "@/lib/validation";

export type CardFormState = {
  errors?: CardErrors;
  formError?: string;
  values?: CardInput;
};

/** A form field as a string; missing or file fields become "". */
function formString(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

export async function createCard(
  deckId: string,
  _prev: CardFormState,
  formData: FormData,
): Promise<CardFormState> {
  const values: CardInput = {
    front: formString(formData.get("front")),
    back: formString(formData.get("back")),
  };
  const result = validateCard(values.front, values.back);
  if (!result.ok) return { errors: result.errors, values };
  try {
    await insertCard(deckId, result.value.front, result.value.back);
  } catch (err) {
    console.error(err);
    return { formError: "Could not add the card. Please try again.", values };
  }
  revalidatePath(`/decks/${deckId}`);
  return {};
}

export async function deleteCard(deckId: string, cardId: string): Promise<void> {
  await removeCard(deckId, cardId);
  revalidatePath(`/decks/${deckId}`);
}

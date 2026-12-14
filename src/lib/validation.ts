export const MAX_TEXT_LENGTH = 200;

export type Validation =
  | { ok: true; value: string }
  | { ok: false; error: string };

/** Trims a form value and checks it is present and not too long. */
function validateText(raw: unknown, label: string): Validation {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (value === "") return { ok: false, error: `${label} is required` };
  if (value.length > MAX_TEXT_LENGTH) {
    return {
      ok: false,
      error: `${label} must be ${MAX_TEXT_LENGTH} characters or fewer`,
    };
  }
  return { ok: true, value };
}

export function validateDeckName(raw: unknown): Validation {
  return validateText(raw, "Deck name");
}

export type CardErrors = { front?: string; back?: string };

export type CardInput = { front: string; back: string };

export type CardValidation =
  | { ok: true; value: CardInput }
  | { ok: false; errors: CardErrors };

export function validateCard(front: unknown, back: unknown): CardValidation {
  const frontResult = validateText(front, "Front");
  const backResult = validateText(back, "Back");
  if (frontResult.ok && backResult.ok) {
    return { ok: true, value: { front: frontResult.value, back: backResult.value } };
  }
  const errors: CardErrors = {};
  if (!frontResult.ok) errors.front = frontResult.error;
  if (!backResult.ok) errors.back = backResult.error;
  return { ok: false, errors };
}

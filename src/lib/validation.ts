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
      error: `${label} must be ${MAX_TEXT_LENGTH} characters or less`,
    };
  }
  return { ok: true, value };
}

export function validateDeckName(raw: unknown): Validation {
  return validateText(raw, "Deck name");
}

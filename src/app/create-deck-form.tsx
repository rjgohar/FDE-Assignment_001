"use client";

import { useActionState } from "react";
import { MAX_TEXT_LENGTH } from "@/lib/validation";
import { createDeck, type FormState } from "./actions";
import { errorClass, inputClass, panelClass, primaryButtonClass } from "./ui";

const initialState: FormState = {};

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} className={`${panelClass} flex flex-col gap-2`}>
      <label htmlFor="name" className="font-semibold">
        New deck
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="name"
          name="name"
          required
          maxLength={MAX_TEXT_LENGTH}
          placeholder="e.g. Biology"
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "name-error" : undefined}
          className={inputClass}
        />
        <button type="submit" disabled={pending} className={primaryButtonClass}>
          {pending ? "Creating…" : "Create"}
        </button>
      </div>
      <p id="name-error" aria-live="polite" className={errorClass}>
        {state.error}
      </p>
    </form>
  );
}

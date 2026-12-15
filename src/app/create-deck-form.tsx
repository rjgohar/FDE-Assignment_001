"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import { MAX_TEXT_LENGTH } from "@/lib/validation";
import { createDeck, type FormState } from "./actions";
import {
  errorClass,
  inputClass,
  labelClass,
  panelClass,
  primaryButtonClass,
} from "./ui";

const initialState: FormState = {};

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);
  // Unique ids: hidden pages stay in the DOM (cacheComponents), so fixed ids could clash.
  const inputId = useId();
  const errorId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  // After a deck is created the form resets; put the cursor back for the next one.
  useEffect(() => {
    if (state !== initialState && !state.error) inputRef.current?.focus();
  }, [state]);

  return (
    <form action={formAction} className={`${panelClass} flex flex-col gap-2`}>
      <label htmlFor={inputId} className={labelClass}>
        New deck
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          ref={inputRef}
          id={inputId}
          name="name"
          required
          maxLength={MAX_TEXT_LENGTH}
          placeholder="e.g. Biology"
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? errorId : undefined}
          className={inputClass}
        />
        <button type="submit" disabled={pending} className={primaryButtonClass}>
          {pending ? "Creating…" : "Create"}
        </button>
      </div>
      <p id={errorId} aria-live="polite" className={errorClass}>
        {state.error}
      </p>
    </form>
  );
}

"use client";

import { useActionState } from "react";
import { MAX_TEXT_LENGTH } from "@/lib/validation";
import { createDeck, type FormState } from "./actions";

const initialState: FormState = {};

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="name" className="font-medium">
        New deck
      </label>
      <div className="flex gap-2">
        <input
          id="name"
          name="name"
          required
          maxLength={MAX_TEXT_LENGTH}
          placeholder="e.g. Biology"
          className="flex-1 border rounded px-2 py-1"
        />
        <button
          type="submit"
          disabled={pending}
          className="border rounded px-3 py-1"
        >
          {pending ? "Creating…" : "Create"}
        </button>
      </div>
      <p aria-live="polite" className="text-red-600">
        {state.error}
      </p>
    </form>
  );
}

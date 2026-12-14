"use client";

import { useActionState } from "react";
import { MAX_TEXT_LENGTH } from "@/lib/validation";
import { createCard, type CardFormState } from "./actions";

const initialState: CardFormState = {};

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    createCard.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <h2 className="text-lg font-semibold">Add a card</h2>
      <Field
        name="front"
        label="Front (question)"
        defaultValue={state.values?.front}
        error={state.errors?.front}
      />
      <Field
        name="back"
        label="Back (answer)"
        defaultValue={state.values?.back}
        error={state.errors?.back}
      />
      <button
        type="submit"
        disabled={pending}
        className="self-start border rounded px-3 py-1"
      >
        {pending ? "Adding…" : "Add card"}
      </button>
      <p aria-live="polite" className="text-red-600">
        {state.formError}
      </p>
    </form>
  );
}

function Field(props: {
  name: string;
  label: string;
  defaultValue?: string;
  error?: string;
}) {
  const errorId = `${props.name}-error`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={props.name}>{props.label}</label>
      <input
        id={props.name}
        name={props.name}
        required
        maxLength={MAX_TEXT_LENGTH}
        defaultValue={props.defaultValue}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={props.error ? errorId : undefined}
        className="border rounded px-2 py-1"
      />
      {props.error && (
        <p id={errorId} className="text-red-600">
          {props.error}
        </p>
      )}
    </div>
  );
}

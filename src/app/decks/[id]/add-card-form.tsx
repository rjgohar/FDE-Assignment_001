"use client";

import { useActionState } from "react";
import {
  errorClass,
  inputClass,
  panelClass,
  primaryButtonClass,
} from "@/app/ui";
import { MAX_TEXT_LENGTH } from "@/lib/validation";
import { createCard, type CardFormState } from "./actions";

const initialState: CardFormState = {};

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    createCard.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} className={`${panelClass} flex flex-col gap-4`}>
      <h2 className="text-xl font-bold">Add a card</h2>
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
        className={`${primaryButtonClass} self-stretch sm:self-start`}
      >
        {pending ? "Adding…" : "Add card"}
      </button>
      <p aria-live="polite" className={errorClass}>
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
      <label htmlFor={props.name} className="font-semibold">
        {props.label}
      </label>
      <input
        id={props.name}
        name={props.name}
        required
        maxLength={MAX_TEXT_LENGTH}
        defaultValue={props.defaultValue}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={props.error ? errorId : undefined}
        className={inputClass}
      />
      {props.error && (
        <p id={errorId} className={errorClass}>
          {props.error}
        </p>
      )}
    </div>
  );
}

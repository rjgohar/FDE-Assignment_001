"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import {
  errorClass,
  inputClass,
  labelClass,
  panelClass,
  primaryButtonClass,
  sectionTitleClass,
} from "@/app/ui";
import { MAX_TEXT_LENGTH } from "@/lib/validation";
import { createCard, type CardFormState } from "./actions";

const initialState: CardFormState = {};

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    createCard.bind(null, deckId),
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  // After a card is added the form resets; put the cursor back on the front.
  useEffect(() => {
    if (state !== initialState && !state.errors && !state.formError) {
      const front = formRef.current?.elements.namedItem("front");
      if (front instanceof HTMLInputElement) front.focus();
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className={`${panelClass} flex flex-col gap-4`}>
      <h2 className={sectionTitleClass}>Add a card</h2>
      <div className="grid gap-4 sm:grid-cols-2">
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
      </div>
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
  // Unique ids: hidden pages stay in the DOM (cacheComponents), so fixed ids could clash.
  const inputId = useId();
  const errorId = useId();
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={inputId} className={labelClass}>
        {props.label}
      </label>
      <input
        id={inputId}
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

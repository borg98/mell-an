"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitRsvp, type RsvpFormState } from "./actions";
import { SquareCheckbox } from "./square-checkbox";
import { UnderlineField } from "./underline-field";

const initialState: RsvpFormState = { error: null, success: false };

export function RsvpForm() {
  const [state, formAction, pending] = useActionState(submitRsvp, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="flex w-full max-w-md flex-col gap-4 text-foreground"
    >
      <UnderlineField
        id="first_name"
        name="first_name"
        label="Förnamn"
        required
        autoComplete="given-name"
      />
      <UnderlineField
        id="last_name"
        name="last_name"
        label="Efternamn"
        required
        autoComplete="family-name"
      />
      <UnderlineField
        id="email"
        name="email"
        label="E-post"
        type="email"
        required
        autoComplete="email"
      />

      <div className="flex flex-col gap-3">
        <SquareCheckbox
          id="saturday"
          name="saturday"
          label="Jag kommer på bröllopet"
        />
        <SquareCheckbox
          id="friday"
          name="friday"
          label="Jag kommer på fredagen också"
        />
      </div>

      <UnderlineField
        id="food_preferences"
        name="food_preferences"
        label="Matpreferenser / allergier"
      />
      <div className="grid grid-cols-2 gap-4">
        <UnderlineField
          id="song_title"
          name="song_title"
          label="Önskelåt – titel"
        />
        <UnderlineField
          id="song_artist"
          name="song_artist"
          label="Önskelåt – artist"
        />
      </div>
      <UnderlineField id="notes" name="notes" label="Övrigt" />

      {state.error ? (
        <p role="alert" className="text-heading-alt">
          {state.error}
        </p>
      ) : null}

      {state.success ? (
        <p role="status" className="text-foreground">
          Tack! Din OSA är skickad.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="mt-2 w-full bg-heading px-8 py-3 text-background transition-opacity disabled:opacity-60 rounded-md hover:opacity-90 hover:cursor-pointer"
      >
        {pending ? "Skickar…" : "Skicka OSA"}
      </button>
    </form>
  );
}

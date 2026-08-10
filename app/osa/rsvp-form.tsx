"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { submitRsvp, type RsvpFormState } from "./actions";
import { SquareCheckbox } from "./square-checkbox";
import { UnderlineField } from "./underline-field";

const initialState: RsvpFormState = { error: null, success: false };
const attendanceError = "Kryssa i om du kommer eller om du inte kan komma.";

export function RsvpForm() {
  const [state, formAction, pending] = useActionState(submitRsvp, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const [clientError, setClientError] = useState<string | null>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
      setClientError(null);
    }
  }, [state.success]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const friday = form.elements.namedItem("friday") as HTMLInputElement | null;
    const saturday = form.elements.namedItem(
      "saturday",
    ) as HTMLInputElement | null;
    const cannotAttend = form.elements.namedItem(
      "cannot_attend",
    ) as HTMLInputElement | null;

    if (!friday?.checked && !saturday?.checked && !cannotAttend?.checked) {
      event.preventDefault();
      setClientError(attendanceError);
      return;
    }

    setClientError(null);
  }

  const error = clientError ?? state.error;

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={handleSubmit}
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
        <SquareCheckbox
          id="cannot_attend"
          name="cannot_attend"
          label="Jag kan tyvärr inte komma"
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

      {error ? (
        <p role="alert" className="text-heading-alt">
          {error}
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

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
      className="grid w-full grid-cols-1 gap-6 text-foreground lg:grid-cols-2 lg:gap-x-8 lg:gap-y-5"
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
      <div className="lg:col-span-2">
        <UnderlineField
          id="email"
          name="email"
          label="E-post"
          type="email"
          required
          autoComplete="email"
        />
      </div>

      <div className="flex flex-col gap-3 my-4 lg:col-span-2 lg:flex-row lg:flex-wrap lg:gap-x-8 lg:gap-y-3">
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

      <div className="lg:col-span-2 mb-6">
        <UnderlineField
          id="food_preferences"
          name="food_preferences"
          label="Matpreferenser / allergier"
        />
      </div>
      <h2 className="text-title-sm lg:col-span-2 mt-6">Jag lovar att dansa om jag får höra…</h2>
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
      <div className="lg:col-span-2 mt-6">
        <UnderlineField id="notes" name="notes" label="Övrigt" />
      </div>

      {error ? (
        <p role="alert" className="text-heading-alt lg:col-span-2">
          {error}
        </p>
      ) : null}

      {state.success ? (
        <p role="status" className="text-foreground lg:col-span-2">
          Tack! Din OSA är skickad.
        </p>
      ) : null}

      <div className="mt-2 lg:col-span-2 lg:flex lg:justify-end">
        <button
          type="submit"
          disabled={pending}
          className="w-full bg-heading px-8 py-3 text-background transition-opacity disabled:opacity-60 rounded-md hover:opacity-90 hover:cursor-pointer lg:w-auto lg:min-w-48"
        >
          {pending ? "Skickar…" : "Skicka OSA"}
        </button>
      </div>
    </form>
  );
}

"use client";

import { useActionState } from "react";
import { UnderlineField } from "@/app/osa/underline-field";
import { loginGuest, type LoginState } from "./actions";

const initialState: LoginState = { error: null };

export function GuestLoginForm() {
  const [state, formAction, pending] = useActionState(loginGuest, initialState);

  return (
    <form
      action={formAction}
      className="grid w-full grid-cols-1 gap-6 text-foreground"
    >
      <UnderlineField
        id="password"
        name="password"
        label="Lösenord"
        type="password"
        required
        autoComplete="current-password"
        autoFocus
      />

      {state.error ? (
        <p role="alert" className="text-heading-alt">
          {state.error}
        </p>
      ) : null}

      <div className="mt-2">
        <button
          type="submit"
          disabled={pending}
          className="w-full bg-heading px-8 py-3 text-background transition-opacity disabled:opacity-60 rounded-md hover:opacity-90 hover:cursor-pointer"
        >
          {pending ? "Kontrollerar…" : "Logga in"}
        </button>
      </div>
    </form>
  );
}

"use server";

import { redirect } from "next/navigation";
import {
  setGuestSession,
  setGuestWelcomeFlash,
  verifyGuestPassword,
} from "@/lib/auth/guest";

export type LoginState = {
  error: string | null;
};

export async function loginGuest(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  try {
    const password = String(formData.get("password") ?? "");

    if (!password) {
      return { error: "Ange lösenordet" };
    }

    if (!verifyGuestPassword(password)) {
      return { error: "Fel lösenord" };
    }

    await setGuestSession();
    await setGuestWelcomeFlash();
  } catch {
    return { error: "Något gick fel. Försök igen." };
  }

  redirect("/");
}

"use server";

import { clearGuestWelcomeFlash } from "@/lib/auth/guest";

export async function dismissGuestWelcome(): Promise<void> {
  await clearGuestWelcomeFlash();
}

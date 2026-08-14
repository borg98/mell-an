"use server";

import { redirect } from "next/navigation";
import { clearGuestSession } from "@/lib/auth/guest";

/** Temporary helper for testing the guest login flow. */
export async function resetGuestLogin(): Promise<void> {
  await clearGuestSession();
  redirect("/login");
}

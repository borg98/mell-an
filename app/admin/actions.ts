"use server";

import { redirect } from "next/navigation";
import {
  clearAdminSession,
  setAdminSession,
  verifyAdminPassword,
} from "@/lib/auth/admin";

export type LoginState = {
  error: string | null;
};

export async function loginAdmin(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  try {
    const password = String(formData.get("password") ?? "");

    if (!password) {
      return { error: "Password is required" };
    }

    if (!verifyAdminPassword(password)) {
      return { error: "Incorrect password" };
    }

    await setAdminSession();
  } catch {
    return { error: "Something went wrong. Please try again." };
  }

  redirect("/admin");
}

export async function logoutAdmin(): Promise<void> {
  await clearAdminSession();
  redirect("/admin");
}

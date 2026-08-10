"use server";

import { createRsvp } from "@/lib/supabase";

export type RsvpFormState = {
  error: string | null;
  success: boolean;
};

export async function submitRsvp(
  _prevState: RsvpFormState,
  formData: FormData,
): Promise<RsvpFormState> {
  try {
    const { error } = await createRsvp({
      first_name: String(formData.get("first_name") ?? ""),
      last_name: String(formData.get("last_name") ?? ""),
      email: String(formData.get("email") ?? ""),
      saturday: formData.get("saturday") === "on",
      friday: formData.get("friday") === "on",
      cannot_attend: formData.get("cannot_attend") === "on",
      food_preferences: String(formData.get("food_preferences") ?? "") || null,
      song_title: String(formData.get("song_title") ?? "") || null,
      song_artist: String(formData.get("song_artist") ?? "") || null,
      notes: String(formData.get("notes") ?? "") || null,
    });

    if (error) {
      return { error, success: false };
    }

    return { error: null, success: true };
  } catch {
    return { error: "Något gick fel. Försök igen.", success: false };
  }
}

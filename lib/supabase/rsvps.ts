import { createServerClient, createServiceClient } from "./client";
import type { CreateRsvpInput, Rsvp } from "./types";

/**
 * Insert a guest RSVP. Uses the anon key — pair with an INSERT RLS policy
 * on the `rsvps` table so guests can submit without authentication.
 */
export async function createRsvp(
  input: CreateRsvpInput,
): Promise<{ data: Rsvp | null; error: string | null }> {
  const firstName = input.first_name?.trim();
  const lastName = input.last_name?.trim();
  const email = input.email?.trim();

  if (!firstName) {
    return { data: null, error: "First name is required" };
  }
  if (!lastName) {
    return { data: null, error: "Last name is required" };
  }
  if (!email) {
    return { data: null, error: "Email is required" };
  }
  if (!input.friday && !input.saturday && !input.cannot_attend) {
    return {
      data: null,
      error: "Kryssa i om du kommer eller om du inte kan komma.",
    };
  }

  const supabase = createServerClient();
  // Insert only — no `.select()`. Returning the row requires a SELECT RLS
  // policy, which we intentionally omit so guests can't read RSVPs.
  const { error } = await supabase.from("rsvps").insert({
    first_name: firstName,
    last_name: lastName,
    email,
    friday: input.friday,
    saturday: input.saturday,
    cannot_attend: input.cannot_attend,
    food_preferences: input.food_preferences?.trim() || null,
    song_title: input.song_title?.trim() || null,
    song_artist: input.song_artist?.trim() || null,
    notes: input.notes?.trim() || null,
  });

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: null, error: null };
}

/**
 * Fetch all RSVPs for the admin view. Uses the service role key so it
 * works even when SELECT is restricted for anonymous users.
 */
export async function getAllRsvps(): Promise<{
  data: Rsvp[];
  error: string | null;
}> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("rsvps")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return { data: [], error: error.message };
  }

  return { data: data ?? [], error: null };
}

/** Count Friday / Saturday attendance and declines. */
export async function getRsvpStats(): Promise<{
  data: {
    friday: number;
    saturday: number;
    cannot_attend: number;
    total: number;
  } | null;
  error: string | null;
}> {
  const { data, error } = await getAllRsvps();
  if (error) {
    return { data: null, error };
  }

  const friday = data.filter((r) => r.friday).length;
  const saturday = data.filter((r) => r.saturday).length;
  const cannot_attend = data.filter((r) => r.cannot_attend).length;

  return {
    data: { friday, saturday, cannot_attend, total: data.length },
    error: null,
  };
}

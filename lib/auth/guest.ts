import { createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const GUEST_COOKIE_NAME = "guest_session";
export const GUEST_COOKIE_MAX_AGE = 60 * 60 * 24 * 180; // 180 days (~6 months)
export const GUEST_WELCOME_COOKIE_NAME = "guest_welcome";

function getSitePassword(): string | null {
  return process.env.SITE_PASSWORD || null;
}

export function isSitePasswordConfigured(): boolean {
  return Boolean(getSitePassword());
}

export function getGuestSessionToken(password: string) {
  return createHash("sha256").update(`guest:${password}`).digest("hex");
}

export function verifyGuestPassword(password: string): boolean {
  const expected = getSitePassword();
  if (!expected) return false;

  const provided = Buffer.from(password);
  const expectedBuf = Buffer.from(expected);

  if (provided.length !== expectedBuf.length) {
    return false;
  }

  return timingSafeEqual(provided, expectedBuf);
}

export function isValidGuestSessionToken(token: string | undefined): boolean {
  const password = getSitePassword();
  if (!password || !token) return false;

  const expected = getGuestSessionToken(password);
  const provided = Buffer.from(token);
  const expectedBuf = Buffer.from(expected);

  if (provided.length !== expectedBuf.length) {
    return false;
  }

  return timingSafeEqual(provided, expectedBuf);
}

export async function isGuestAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(GUEST_COOKIE_NAME)?.value;
  return isValidGuestSessionToken(token);
}

export async function setGuestSession(): Promise<void> {
  const password = getSitePassword();
  if (!password) {
    throw new Error("Missing SITE_PASSWORD in .env.local");
  }

  const cookieStore = await cookies();
  cookieStore.set(GUEST_COOKIE_NAME, getGuestSessionToken(password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: GUEST_COOKIE_MAX_AGE,
  });
}

/** One-time flag set only on successful password login. */
export async function setGuestWelcomeFlash(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(GUEST_WELCOME_COOKIE_NAME, "1", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60,
  });
}

export async function hasGuestWelcomeFlash(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get(GUEST_WELCOME_COOKIE_NAME)?.value === "1";
}

export async function clearGuestWelcomeFlash(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(GUEST_WELCOME_COOKIE_NAME);
}

export async function clearGuestSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(GUEST_COOKIE_NAME);
  cookieStore.delete(GUEST_WELCOME_COOKIE_NAME);
}

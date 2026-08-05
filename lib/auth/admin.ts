import { createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";
const COOKIE_MAX_AGE = 60 * 60; // 1 hour

function getAdminPassword(): string | null {
  return process.env.ADMIN_PASSWORD || null;
}

function getSessionToken(password: string) {
  return createHash("sha256").update(`admin:${password}`).digest("hex");
}

export function verifyAdminPassword(password: string): boolean {
  const expected = getAdminPassword();
  if (!expected) return false;

  const provided = Buffer.from(password);
  const expectedBuf = Buffer.from(expected);

  if (provided.length !== expectedBuf.length) {
    return false;
  }

  return timingSafeEqual(provided, expectedBuf);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const password = getAdminPassword();
  if (!password) return false;

  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return false;

  const expected = getSessionToken(password);
  const provided = Buffer.from(token);
  const expectedBuf = Buffer.from(expected);

  if (provided.length !== expectedBuf.length) {
    return false;
  }

  return timingSafeEqual(provided, expectedBuf);
}

export async function setAdminSession(): Promise<void> {
  const password = getAdminPassword();
  if (!password) {
    throw new Error("Missing ADMIN_PASSWORD in .env.local");
  }

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, getSessionToken(password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
}

export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

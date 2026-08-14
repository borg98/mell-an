import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  GUEST_COOKIE_NAME,
  isSitePasswordConfigured,
  isValidGuestSessionToken,
} from "@/lib/auth/guest";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Gate is off until SITE_PASSWORD is configured
  if (!isSitePasswordConfigured()) {
    return NextResponse.next();
  }

  const token = request.cookies.get(GUEST_COOKIE_NAME)?.value;
  const authenticated = isValidGuestSessionToken(token);
  const isLoginPage = pathname === "/login";

  if (isLoginPage) {
    if (authenticated) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  if (!authenticated) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all paths except Next.js internals and common static assets.
     * Page HTML still requires the guest session cookie.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};

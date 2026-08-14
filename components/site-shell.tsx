"use client";

import { usePathname } from "next/navigation";
import { SiteMenu } from "@/components/site-menu";
import { WelcomeScreen } from "@/components/welcome-screen";
import { resetGuestLogin } from "@/app/login/reset-actions";

export function SiteShell({
  children,
  showWelcome = false,
}: {
  children: React.ReactNode;
  showWelcome?: boolean;
}) {
  const pathname = usePathname();
  const hideMenu = pathname === "/login";

  return (
    <>
      {hideMenu ? null : <SiteMenu />}
      {children}
      <WelcomeScreen show={showWelcome} />

      {/* TEMP: remove before launch */}
      {hideMenu ? null : (
        <form action={resetGuestLogin} className="fixed bottom-4 left-4 z-[60]">
          <button
            type="submit"
            className="bg-heading-alt px-3 py-2 text-sm text-background opacity-80 hover:opacity-100 hover:cursor-pointer"
          >
            Reset login (test)
          </button>
        </form>
      )}
    </>
  );
}

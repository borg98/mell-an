"use client";

import { usePathname } from "next/navigation";
import { SiteMenu } from "@/components/site-menu";
import { WelcomeScreen } from "@/components/welcome-screen";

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
    </>
  );
}

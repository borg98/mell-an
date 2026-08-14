"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { SiteMenu } from "@/components/site-menu";
import { WelcomeScreen } from "@/components/welcome-screen";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideMenu = pathname === "/login";

  return (
    <>
      {hideMenu ? null : <SiteMenu />}
      {children}
      <Suspense fallback={null}>
        <WelcomeScreen />
      </Suspense>
    </>
  );
}

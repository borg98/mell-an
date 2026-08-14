"use client";

import { usePathname } from "next/navigation";
import { SiteMenu } from "@/components/site-menu";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideMenu = pathname === "/login";

  return (
    <>
      {hideMenu ? null : <SiteMenu />}
      {children}
    </>
  );
}

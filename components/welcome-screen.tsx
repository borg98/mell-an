"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Phase = "hidden" | "enter" | "hold" | "exit";

export function WelcomeScreen() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("hidden");

  useEffect(() => {
    if (searchParams.get("welcome") !== "1") return;

    setPhase("enter");

    const holdTimer = window.setTimeout(() => setPhase("hold"), 700);
    const exitTimer = window.setTimeout(() => setPhase("exit"), 2200);
    const hideTimer = window.setTimeout(() => {
      setPhase("hidden");
      router.replace(pathname, { scroll: false });
    }, 3000);

    return () => {
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [pathname, router, searchParams]);

  if (phase === "hidden") return null;

  return (
    <div
      className={`welcome-screen welcome-screen--${phase}`}
      aria-live="polite"
      role="status"
    >
      <p className="welcome-screen__text">Välkommen</p>
    </div>
  );
}

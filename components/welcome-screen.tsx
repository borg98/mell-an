"use client";

import { useEffect, useState } from "react";
import { dismissGuestWelcome } from "@/app/login/welcome-actions";

type Phase = "hidden" | "enter" | "hold" | "exit";

export function WelcomeScreen({ show }: { show: boolean }) {
  const [phase, setPhase] = useState<Phase>(show ? "enter" : "hidden");

  useEffect(() => {
    if (!show) return;

    void dismissGuestWelcome();

    const holdTimer = window.setTimeout(() => setPhase("hold"), 700);
    const exitTimer = window.setTimeout(() => setPhase("exit"), 2200);
    const hideTimer = window.setTimeout(() => setPhase("hidden"), 3000);

    return () => {
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [show]);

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

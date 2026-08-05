"use client";

import { useEffect, useState } from "react";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const UNITS = [
  { key: "days", label: "Dagar" },
  { key: "hours", label: "Timmar" },
  { key: "minutes", label: "Minuter" },
  { key: "seconds", label: "Sekunder" },
] as const;

function getTimeLeft(target: Date): TimeLeft {
  const diff = Math.max(0, target.getTime() - Date.now());

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

type CountdownTimerProps = {
  targetDate: Date | string;
  className?: string;
};

export function CountdownTimer({ targetDate, className }: CountdownTimerProps) {
  const targetMs =
    typeof targetDate === "string"
      ? new Date(targetDate).getTime()
      : targetDate.getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const target = new Date(targetMs);
    setTimeLeft(getTimeLeft(target));

    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft(target));
    }, 1000);

    return () => window.clearInterval(id);
  }, [targetMs]);

  const display = timeLeft ?? { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return (
    <div
      className={`flex items-start justify-center gap-4 sm:gap-8 ${className ?? ""}`}
      role="timer"
      aria-live="polite"
      aria-atomic="true"
    >
      {UNITS.map(({ key, label }) => (
        <div
          key={key}
          className="flex min-w-14 flex-col items-center sm:min-w-18"
        >
          <span className="text-4xl tabular-nums leading-none tracking-tight text-black sm:text-5xl">
            {pad(display[key])}
          </span>
          <span className="mt-2 text-[0.65rem] uppercase tracking-[0.18em] text-muted sm:text-xs">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

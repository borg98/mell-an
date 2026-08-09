"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/", label: "Hem" },
  { href: "/korschema", label: "Körschema" },
  { href: "/boenden", label: "Location & Boenden" },
  { href: "/toastmasters", label: "Toastmasters" },
  { href: "/vara-basta-tips", label: "Vara Bästa Tips" },
  { href: "/osa", label: "OSA" },
  { href: "/fragor-och-svar", label: "Frågor & Svar" },
] as const;

export function SiteMenu() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <div
        id="site-header"
        className={`bg-background w-screen h-18 sticky top-0 left-0 right-0 z-50 transition-shadow duration-200 ease-in-out ${scrolled ? "shadow-[0_4px_6px_-4px_rgb(0_0_0_/0.12)]" : "shadow-none"
          } ${open ? "bg-transparent shadow-none" : "bg-background"}`}
      >
        <button
          type="button"
          className="fixed top-4 right-4 z-50 grid size-11 place-items-center rounded-lg border-0 bg-transparent p-0 cursor-pointer"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span
            aria-hidden="true"
            className={`absolute left-1/2 h-0.5 w-[1.35rem] -translate-x-1/2 rounded-full bg-current transition duration-220 ease-in-out ${open ? "rotate-45" : "translate-y-[-0.4rem]"
              }`}
          />
          <span
            aria-hidden="true"
            className={`absolute left-1/2 h-0.5 w-[1.35rem] -translate-x-1/2 rounded-full bg-current transition duration-180 ease-in-out ${open ? "opacity-0" : "opacity-100"
              }`}
          />
          <span
            aria-hidden="true"
            className={`absolute left-1/2 h-0.5 w-[1.35rem] -translate-x-1/2 rounded-full bg-current transition duration-220 ease-in-out ${open ? "-rotate-45" : "translate-y-[0.4rem]"
              }`}
          />
        </button>
      </div >

      <div
        className={`fixed inset-0 z-40 bg-black/45 transition-opacity duration-220 ease-in-out ${open
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
          }`}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      />

      <aside
        id={panelId}
        className={`fixed top-0 right-0 z-45 h-full w-[70vw] max-w-md bg-surface px-6 pb-8 pt-4  transition-transform duration-280 ease-in-out ${open ? "translate-x-0" : "translate-x-full"
          }`}
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <div className="flex flex-col gap-20">
          <h2 className="text-4xl font-bold text-heading">Meny</h2>
          <nav className="flex flex-col" aria-label="Site">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xl mt-2 leading-snug text-foreground no-underline hover:underline border-b border-border"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}

import type { Metadata } from "next";
import { GuestLoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Logga in · Melissa & Anton",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh w-full flex-col items-center justify-center gap-8 pb-16">
      <h1 className="w-full text-center text-[14vw] text-heading md:text-[70px]">
        Melissa & Anton
      </h1>
      <p className="text-center text-heading-alt">08.05.2027</p>
      <div className="w-full max-w-xs">
        <GuestLoginForm />
      </div>
    </main>
  );
}

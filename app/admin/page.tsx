import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/auth/admin";
import { getAllRsvps } from "@/lib/supabase/rsvps";
import { logoutAdmin } from "./actions";
import { AdminLoginForm } from "./login-form";
import { RsvpTable } from "./rsvp-table";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return <AdminLoginForm />;
  }

  const { data: rsvps, error } = await getAllRsvps();

  return (
    <main className="mx-auto w-full min-w-0 px-4 pt-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl text-heading">OSA</h1>
        <form action={logoutAdmin}>
          <button
            type="submit"
            className="text-muted underline-offset-2 hover:underline hover:cursor-pointer"
          >
            Logga ut
          </button>
        </form>
      </div>

      {error ? (
        <p role="alert" className="mt-8 text-heading-alt">
          Kunde inte hämta OSA: {error}
        </p>
      ) : (
        <RsvpTable rsvps={rsvps} />
      )}
    </main>
  );
}

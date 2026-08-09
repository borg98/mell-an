import { RsvpForm } from "./rsvp-form";

export default function OsaPage() {
    return (
        <main className="flex min-h-dvh flex-col items-center gap-8 pb-16">
            <h1 className="text-right text-[14vw] text-heading md:text-[153px]">
                OSA
            </h1>
            <div className="flex w-full max-w-md flex-col gap-2">
                <RsvpForm />
            </div>
        </main>
    );
}

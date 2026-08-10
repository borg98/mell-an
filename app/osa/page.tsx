import { RsvpForm } from "./rsvp-form";

export default function OsaPage() {
    return (
        <main className="flex min-h-dvh w-full flex-col items-center gap-8 pb-16">
            <h1 className="w-full text-center text-[14vw] text-heading md:text-[70px]">
                OSA
            </h1>
            <div className="w-full">
                <RsvpForm />
            </div>
        </main>
    );
}

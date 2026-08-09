import Link from "next/link";

export default function NotFound() {
  return (
    <main className="h-[calc(100dvh-64px)] flex flex-col items-center justify-center gap-6 text-center">
      <h1 className="text-[18vw] md:text-[120px] text-heading leading-none">
        Vi återkommer…
      </h1>
      <p className="text-xl text-heading-alt max-w-sm">
        Den här sidan är under arbete. Kom tillbaka snart!
      </p>
      <Link
        href="/"
        className="mt-4 text-lg text-foreground underline underline-offset-4 hover:text-heading"
      >
        Tillbaka till startsidan
      </Link>
    </main>
  );
}

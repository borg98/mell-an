import { CountdownTimer } from "@/components/countdown-timer";
import { InlineSvg } from "@/components/inline-svg";

export default function Home() {
  return (
    <main className="h-[calc(100svh-64px)] max-h-192 flex flex-col items-center justify-between">
      <h1 className="text-[20vw] md:text-[153px] text-right text-heading leading-none mt-8">
        Mellissa & <br />
        Anton
      </h1>
      <h2 className="text-[10vw] text-heading-alt">08.05.2027</h2>
      <div id="hero-image-container">
        <InlineSvg
          src="/art/couple.svg"
          alt="Mellissa & Anton"
          className="w-full max-w-md text-foreground -scale-x-100"
        />
      </div>
      <CountdownTimer targetDate={new Date("2027-05-08T10:00:00Z")} />
    </main>
  );
}

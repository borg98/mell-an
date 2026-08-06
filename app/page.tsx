import { CountdownTimer } from "@/components/countdown-timer";
import { InlineSvg } from "@/components/inline-svg";
import Image from "next/image";

export default function Home() {
  return (
    <main className="h-[calc(100svh-64px)] max-h-192 flex flex-col gap-12 items-center justify-between">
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
      <div id="welcome-message-container" className="pb-16 w-full">
        <div className="flex flex-col gap-4 w-full">
          <div className="relative w-full h-full aspect-3/4">
            <Image src="/images/landning_exempel.jpg" fill alt="Landning exempel" className="object-cover" />
          </div>
          <p className="text-xl text-foreground">
            Vi gifter oss…
            <br />
            <br />… och det vill vi fira med just dig! Den 8 maj 2027 gifter vi oss i Spanien, Benalmadena. Save the date och håll span på hemsidan där vi uppdaterar med mer information.
          </p>
        </div>
      </div>
    </main>
  );
}

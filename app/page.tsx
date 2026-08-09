import { CountdownTimer } from "@/components/countdown-timer";
import { InlineSvg } from "@/components/inline-svg";
import { ScrollDownArrow } from "@/components/scroll-down-arrow";
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex w-full flex-col items-center lg:w-[70vw] lg:max-w-270">
      <div className="flex h-[calc(100dvh-72px)] w-full flex-col items-center justify-between pb-12 ">
        <h1 className="text-right text-[18vw] leading-none text-heading sm:text-[116px]">
          Melissa & Anton
        </h1>
        <h2 className="text-[10vw] text-heading-alt md:text-[77px]">08.05.2027</h2>
        <div id="hero-image-container">
          <InlineSvg
            src="/art/couple.svg"
            alt="Mellissa & Anton"
            className="w-full max-w-md -scale-x-100 text-foreground"
          />
        </div>
        <CountdownTimer targetDate={new Date("2027-05-08T10:00:00Z")} className="lg:col-span-2" />
        <ScrollDownArrow targetId="welcome-message-container" />
      </div>
      <div id="welcome-message-container" className="mt-4 h-dvh w-full pt-4">
        <div className="flex w-full flex-col gap-4 items-center">
          <p className="text-xl text-foreground">
            Vi gifter oss…
            <br />
            <br />… och det vill vi fira med just dig! Den 8 maj 2027 gifter
            vi oss i Spanien, Benalmadena. Save the date och håll span på
            hemsidan där vi uppdaterar med mer information.
          </p>
          <div className="relative aspect-3/4 h-full w-full lg:w-1/2">
            <Image
              src="/images/landning.jpg"
              fill
              alt="Landning exempel"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </main>
  );
}

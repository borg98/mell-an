import { CountdownTimer } from "@/components/countdown-timer";
import { InlineSvg } from "@/components/inline-svg";
import { ScrollDownArrow } from "@/components/scroll-down-arrow";
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex w-full flex-col items-center">
      <div className="h-[calc(100dvh-72px)] w-full flex items-center justify-center lg:hidden">
        <div className="flex h-full max-h-192 w-full flex-col items-center justify-between pb-12">
          <div className="flex justify-center">
            <h1 className="text-right text-[70px] leading-none text-heading">
              Melissa &<br /> Anton
            </h1>
          </div>
          <h2 className="text-[40px] text-heading-alt">08.05.2027</h2>
          <div id="hero-image-container" className="flex justify-center w-[85%] max-w-70">
            <InlineSvg
              src="/art/couple.svg"
              alt="Mellissa & Anton"
              className="w-full max-w-md -scale-x-100 text-foreground"
            />
          </div>
          <CountdownTimer targetDate={new Date("2027-05-08T10:00:00Z")} className="max-w-70 mb-4" />
          <ScrollDownArrow targetId="welcome-message-container" />
        </div>
      </div>
      <div className="hidden h-[calc(100dvh-72px)] w-full items-center justify-center lg:flex">
        <div className="grid-cols-2 h-full max-h-192 py-6 w-full hidden lg:grid">
          <div className="flex flex-col justify-center items-end w-85 justify-self-end">
            <h1 className="text-right mx-auto text-[85px] leading-none text-heading">
              Melissa & Anton
            </h1>
            <h2 className="text-[55px] text-heading-alt">08.05.2027</h2>
          </div>
          <div id="hero-image-container" className="flex justify-center w-full max-w-80">
            <InlineSvg
              src="/art/couple.svg"
              alt="Mellissa & Anton"
              className="w-full  -scale-x-100 text-foreground"
            />
          </div>
          <div className="col-span-2 flex justify-center h-14">
            <CountdownTimer targetDate={new Date("2027-05-08T10:00:00Z")} className="max-w-150" />
          </div>
          <div className="flex justify-center col-span-2">
            <ScrollDownArrow targetId="welcome-message-container" />
          </div>
        </div>
      </div>
      <div id="welcome-message-container" className="mt-4 h-dvh w-full pt-4">
        <div className="flex w-full flex-col gap-4 items-center">
          <p className="text-xl text-foreground">
            Vi gifter oss…
            <br />
            <br />… och det vill vi fira med just dig! Den 8 maj 2027 gifter
            vi oss i Benalmadena, Spanien. Save the date och håll span på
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

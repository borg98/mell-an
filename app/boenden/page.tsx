import { InlineSvg } from "@/components/inline-svg";
import Image from "next/image";
import Link from "next/link";

export default function BoendenPage() {
    return <main className="min-h-[calc(100dvh-64px)] flex flex-col items-center gap-8">
        <h1 className="text-[14vw] md:text-[70px] text-heading text-center">
            Location & Boenden
        </h1>
        <div className="flex flex-col gap-6">
            <div className="w-full flex flex-col gap-2">
                <h3 className="text-heading text-2xl">Lördag</h3>
                <h2 className="text-heading-alt text-5xl">Blankko</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="relative w-full aspect-3/4">
                    <Image src="/images/lokal1.jpeg" alt="Blankko" fill priority sizes="100vw" className="object-cover object-bottom-left" />
                </div>
                <div className="relative w-full aspect-3/4">
                    <Image src="/images/lokal2.jpeg" alt="Blankko" fill priority sizes="100vw" className="object-cover object-bottom-left" />
                </div>
            </div>
            <p>Anton ville ha en lokal i bergen och Melissa ville ha en lokal vid havet, så vi kompromissade och valde en lokal precis vid havet! Med Medelhavet som granne och en solnedgång som (förhoppningsvis!) levererar känns det som den perfekta platsen för att säga ja och sedan fira ordentligt tillsammans med er.</p>
            <div className="flex gap-4">
                <Link className="bg-heading text-background px-4 py-2 rounded-md" href="https://www.google.com/maps/place/Blankko+Restaurant+%26+Lounge+Bar/@36.5781619,-4.5693628,17z/data=!3m2!4b1!5s0xd72e3323a07e473:0x52ef9aaac0ecf1e4!4m6!3m5!1s0xd72e333292a5d8f:0x30fa221fa11bd837!8m2!3d36.5781619!4d-4.5667879!16s%2Fg%2F1yhbl8ynm?entry=ttu&g_ep=EgoyMDI2MDgwMi4wIKXMDSoASAFQAw%3D%3D" target="_blank">Google Maps</Link>
                <Link className="bg-heading text-background px-4 py-2 rounded-md" href="https://blankko.es/en/" target="_blank">Hemsida</Link>
            </div>
        </div>
        <div className="flex flex-col gap-6">
            <div className="w-full flex flex-col gap-2">
                <h3 className="text-heading text-2xl">Fredag</h3>
                <h2 className="text-heading-alt text-5xl">Hotel Benalma, Nix Skybar</h2>
            </div>
            <div className="relative w-full aspect-video">
                <Image src="/images/nix-bar.jpg" alt="Nix Skybar" fill className="object-cover object-center" />
            </div>
            <p>Anton ville ha en lokal i bergen och Melissa ville ha en lokal vid havet, så vi kompromissade och valde en lokal precis vid havet! Med Medelhavet som granne och en solnedgång som (förhoppningsvis!) levererar känns det som den perfekta platsen för att säga ja och sedan fira ordentligt tillsammans med er.</p>
            <div className="flex gap-4">
                <Link className="bg-heading text-background px-4 py-2 rounded-md" href="https://www.google.com/maps/place/Hotel+Benalma+Costa+del+Sol/@36.579165,-4.5659199,696m/data=!3m2!1e3!4b1!4m9!3m8!1s0xd72e3331e5ca4a3:0x6ff8baba73acf798!5m2!4m1!1i2!8m2!3d36.579165!4d-4.563345!16s%2Fg%2F11fhqldcp9?entry=ttu&g_ep=EgoyMDI2MDgxMC4wIKXMDSoASAFQAw%3D%3D" target="_blank">Google Maps</Link>
                <Link className="bg-heading text-background px-4 py-2 rounded-md" href="https://www.hotelbenalma.com/en/restaurants-and-bars/nix-sky-bar/" target="_blank">Hemsida</Link>
            </div>
        </div>
        <div className="flex flex-col gap-6 w-full">
            <h2 className="text-heading text-5xl mt-12">Boenden</h2>
            <p className="text-heading-alt text-2xl">Några tips nära lokalen:</p>
            <ul className="list-disc list-inside">
                <li>Hotel Benalma Costa Del Sol</li>
                <li>First Flatotel international</li>
                <li>Vive Costa Azul (oklart hur långt i förväg de tar emot bokningar, välkomna till Spanien :))</li>
            </ul>
            <p>För dig som vill bo mer i ”centrum” med större utbud av butiker och restauranger, finns mängder av hotell i närheten av Bil Bil Beach samt Benalmadena Puerto Marina.</p>
        </div>
        <InlineSvg src="/art/castle.svg" alt="Castle" className="max-w-md" />
    </main>;
}
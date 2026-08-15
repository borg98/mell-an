import Image from "next/image";
import { TipsCard, TipsCardProps } from "@/components/tips-card";
import { InlineSvg } from "@/components/inline-svg";

const cn = (...classes: string[]): string => classes.filter(Boolean).join(" ");

const tips: TipsCardProps[] = [
    {
        title: "Caminito Del Rey",
        description: "Perfekt för dig som älskar höjder och hängbroar! Vägen dit är också mysig bland olivgårdar och berg.",
        image: "/images/caminito-del-rey.jpeg"
    },
    {
        title: "Gamla stan i Malaga (Centro Histórico)",
        description: "Om du är som Anton och älskar kyrkor finns en hel del att se! Är du som Melissa och älskar att sitta ner finns massa mysiga kaféer och restauranger där man kan ägna sig åt people watching bakom solglajjor och med drink i handen.",
        image: "/images/malaga.jpeg"
    },
    {
        title: "Benalmadena Puerto Marina",
        description: "Den lille hamnen i Benalmadena som består av vita hus, båtar och mängder av irländska barer.",
        image: "/images/hamnen.jpeg"
    },
    {
        title: "Ronda",
        description: "Mysig stad med ”dramatisk klippbrant” (rakt av kopierat från Google). Perfekt för den som vill ta en dagsutflykt och strosa i mysig by med cool utsikt.",
        image: "/images/ronda.jpeg"
    },
    {
        title: "Benalmadena Cable Car",
        description: "Turist, javisst! Men fin utsikt på toppen!",
    },
]

function getTipsCardClassName(index: number): string {
    switch (index) {
        case 1:
            return "object-bottom";
        case 3:
            return "object-bottom-right"
        default:
            return "";
    }
}

export default function VaraBastaTipsPage() {
    return <main className="flex flex-col gap-8 items-center">
        <h1 className="text-[14vw] md:text-[70px] text-center text-heading">
            Våra Bästa Tips
        </h1>
        <div className="flex flex-col gap-4">
            <h2 className="text-heading-alt text-4xl text-left mb-4">Restauranger</h2>
            <div className="flex flex-col gap-2">
                <h3 className="text-title-sm text-2xl">Iconic steak and lobster house</h3>
                <p>Ser inte mycket ut för världen men det är otroligt kött och så prisvärt! Rekommenderar att boka bord då den är väldigt liten.</p>
            </div>
            <div className="flex flex-col gap-2">
                <h3 className="text-title-sm text-2xl">OcampO</h3>
                <p>Insprängt på trång gata ligger denna argentinska restaurang, med mysig uteservering i ett lugnt område i byn.</p>
            </div>
            <div className="flex flex-col gap-2">
                <h3 className="text-title-sm text-2xl">Yucas Mare</h3>
                <p>Ett stenkast från där vi spenderar våra somrar ligger denna restaurang med allt från kött till sushi och med den bästa havsutsikten.</p>
            </div>
        </div>
        <div className="flex flex-col gap-8 w-full">
            <h2 className="text-heading-alt text-4xl text-left mt-4">Utflykter</h2>

            {tips.map((tip, i) => (
                <TipsCard key={tip.title} {...tip} className={cn("object-cover h-full", getTipsCardClassName(i))} />

            ))}

        </div>

        <div className="relative w-full flex justify-center mt-16">
            <InlineSvg src="/art/fountain.svg" alt="Fountain" className="max-w-md" />
        </div>
    </main>;
}
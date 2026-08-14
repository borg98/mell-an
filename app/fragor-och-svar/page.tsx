import { InlineSvg } from "@/components/inline-svg";

export default function FragorOchSvarPage() {
    return (
        <main className="mx-auto max-w-6xl px-16 pt-8">
            <h1 className="text-[14vw] md:text-[70px] text-center text-heading">
                Frågor & Svar
            </h1>
            <div className="flex flex-col gap-4 mt-8">
                <div className="flex flex-col gap-2">
                    <h2 className="text-title-sm text-2xl">Ta sig dit</h2>
                    <p>Flyg till Malaga är absolut smidigast och en taxiresa från flygplatsen på 20-30 min</p>
                </div>
                <div className="flex flex-col gap-2">
                    <h2 className="text-title-sm text-2xl">Boende</h2>
                    <p>(Vi återkommer)</p>
                </div>
                <div className="flex flex-col gap-2">
                    <h2 className="text-title-sm text-2xl">Klädkod</h2>
                    <ul>
                        <li>Fredag: Sommarfin</li>
                        <li>Lördag: Kavaj</li>
                    </ul>
                </div>
                <div className="flex flex-col gap-2">
                    <h2 className="text-title-sm text-2xl">Gåvor</h2>
                    <p>Vi önskar oss inga presenter - att få fira den här dagen med er är den finaste gåvan vi kan tänka oss!</p>
                </div>
                <div className="flex flex-col gap-2">
                    <h2 className="text-title-sm text-2xl">Barn</h2>
                    <p>Vi älskar era barn och de får gärna följa med på fredagen men på bröllopsdagen älskar vi era barnvakter.</p>
                </div>
                <p className="text-center text-body-lg mt-16">Om det skulle vara några frågor om bröllopet är det självklart bara att höra av sig till oss. Puss & kram och hoppas vi ses i maj! </p>
            </div>
            <div className="relative w-full flex justify-center mt-16">
                <InlineSvg src="/art/car.svg" alt="Car" className="max-w-md" />
            </div>
        </main>
    )
}
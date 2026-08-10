import { InlineSvg } from "@/components/inline-svg";

export default function KorschemaPage() {
    return <main className="min-h-[calc(100dvh-64px)] flex flex-col items-center gap-8">
        <h1 className="text-[14vw] md:text-[70px] text-right text-heading">
            Körschema
        </h1>
        <div className="flex flex-col gap-4">
            <h2 className="text-title-sm text-2xl">Fredag 7 maj</h2>
            <p>För att få spendera så mycket tid som möjligt med våra nära och kära bjuder vi in till häng dagen innan för de som vill och kan. Tid och plats kommer att annonseras här.</p>
        </div>
        <div className="flex flex-col items-center gap-6 mb-16">
            <h2 className="text-title-sm text-2xl">Lördag 8 maj</h2>
            <InlineSvg src="/art/korschemaV2.svg" alt="Körschema" className="h-full max-w-md text-foreground" />
        </div>

    </main>;
}
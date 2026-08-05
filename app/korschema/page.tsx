import { InlineSvg } from "@/components/inline-svg";

export default function KorschemaPage() {
    return <main className="h-[calc(100svh-64px)] flex flex-col items-center gap-8">
        <h1 className="text-[20vw] md:text-[153px] text-right text-heading">
            Körschema
        </h1>
        <div className="flex flex-col gap-4">
            <h2 className="text-title-sm text-2xl">Fredag 7 maj</h2>
            <p>För att få spendera så mycket tid som möjligt med våra nära och kära bjuder vi in till häng dagen innan för de som vill och kan. Tid och plats kommer att annonseras här.</p>
        </div>
        <div className="flex flex-col gap-6">
            <h2 className="text-title-sm text-2xl">Lördag 8 maj</h2>
            <InlineSvg src="/art/korschema.svg" alt="Körschema" className="h-full max-w-md text-foreground" />
        </div>

    </main>;
}
import { InlineSvg } from "@/components/inline-svg";

export default function KorschemaPage() {
    return <main className="min-h-[calc(100dvh-64px)] flex flex-col items-center gap-8">
        <h1 className="text-[14vw] md:text-[70px] text-right text-heading">
            Körschema
        </h1>
        <div className="flex flex-col gap-4">
            <h2 className="text-title-sm text-2xl">Fredag 7 maj</h2>
            <p>För att få spendera så mycket tid som möjligt med våra nära och kära bjuder vi in till häng dagen innan bröllopet. För de som vill och kan ses vi på Hotel Benalma (i Torremuelle) från kl. 17.00. Om vädret tillåter uppehåller vi oss på deras takbar, Nix Rooftop Bar, och annars i deras restaurang, Bonita Restaurant. Vi bjuder på dryck (öl, vin & läsk) och tapas som serveras 19.00-20.00. </p>
        </div>
        <div className="flex flex-col items-center gap-6 mb-16">
            <h2 className="text-title-sm text-2xl">Lördag 8 maj</h2>
            <InlineSvg src="/art/korschemaV2.svg" alt="Körschema" className="h-full max-w-md text-foreground" />
        </div>

    </main>;
}
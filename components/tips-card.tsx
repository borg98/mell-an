import Image from "next/image";

export type TipsCardProps = {
    title: string;
    description: string;
    image?: string;
    className?: string;
}

export function TipsCard({ title, description, image, className = "" }: TipsCardProps) {
    if (!image) {
        return (

            <div className="flex flex-col gap-2 w-full">
                <h2 className="text-title-sm text-2xl">{title}</h2>
                <p>{description}</p>
            </div>
        )
    }
    return (
        <>
            <div className="grid grid-cols-2 gap-4 w-full items-center">
                <div className="flex flex-col gap-2">
                    <h2 className="text-title-sm text-2xl">{title}</h2>
                    <p>{description}</p>
                </div>
                <div className="relative aspect-3/4 lg:aspect-square w-full">
                    <Image src={image} alt={title} fill priority sizes="50vw" className={className} />
                </div>
            </div>
        </>
    )
}
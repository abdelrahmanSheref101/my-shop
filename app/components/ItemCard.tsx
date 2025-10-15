import { Product } from "@/lib/types";
import Image from "next/image";
import { NavButton } from "./Button";

type ItemCardProps = {
        item: Product;
        className: string;
};

function ItemCard({ item, className }: ItemCardProps) {
        const imgSrc =
                item.image !== undefined && item.image !== ""
                        ? item.image
                        : "/images/ph.webp";

        return (
                <div
                        className={`bg-card rounded-lg overflow-hidden transition-transform hover:-translate-y-2 flex flex-col ${className}`}
                >
                        <div className="relative aspect-[4/3] w-full">
                                <Image
                                        src={imgSrc}
                                        alt={`${item.name} image`}
                                        fill
                                        className="object-cover"
                                        priority
                                />
                        </div>
                        <div className="p-4 flex flex-col gap-3 text-left">
                                <h1 className="font-bold text-lg">{item.name}</h1>
                                <p className="text-muted text-sm">{item.description_short}</p>
                                <p className="text-sucess font-bold">${item.price}</p>
                                <NavButton
                                        href={`/products/${String(item.id)}`}
                                        content="View Product"
                                        styleType="primary"
                                        className="text-center"
                                />
                        </div>
                </div>
        );
}

export default ItemCard;

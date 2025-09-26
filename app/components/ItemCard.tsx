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
                <div className={`${className}`}>
                        <Image
                                src={imgSrc}
                                alt={`${item.name} image`}
                                width={200}
                                height={100}
                                className="w-auto h-auto"
                                priority
                        />
                        <h1>{item.name}</h1>
                        <p>{item.description_short}</p>
                        <p>{item.price}</p>

                        <NavButton
                                href={`/products/${String(item.id)}`}
                                content="View Product"
                                styleType="primary"
                        />
                </div>
        );
}

export default ItemCard;

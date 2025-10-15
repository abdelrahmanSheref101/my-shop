import { Product } from "@/lib/types";
import ItemCard from "./ItemCard";
type ListItemsProps = {
        items: Product[]; //the items will be displayed
        type: string; //how are we going to dispaly those items
        className?: string;
};

function ListItems({ items, type, className }: ListItemsProps) {
        if (type === "cards") {
                const baseClassName =
                        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-8xl mx-auto";

                return (
                        <ul className={`${baseClassName} ${className}`}>
                                {items.map((item) => (
                                        <li key={item.id}>
                                                <ItemCard item={item} className="w-md y-md" />
                                        </li>
                                ))}
                        </ul>
                );
        }
}

export default ListItems;

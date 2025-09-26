import { Product } from "@/lib/types";
import ItemCard from "./ItemCard";
type ListItemsProps = {
        items: Product[]; //the items will be displayed
        type: string; //how are we going to dispaly those items
};

function ListItems({ items, type }: ListItemsProps) {
        if (type === "cards")
                return (
                        <ul>
                                {items.map((item) => (
                                        <li key={item.id}>
                                                <ItemCard item={item} className="" />
                                        </li>
                                ))}
                        </ul>
                );
}

export default ListItems;

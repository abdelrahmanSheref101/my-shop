import ListItems from "./ListItems";
import PaginationBar from "./paginationBar";
import { Product } from "@/lib/types";
const ItemsPage = ({
        items,
        pagesNum,
        havePagination,
}: {
        items: Product[];
        pagesNum: number;
        havePagination?: boolean;
}) => {
        return (
                <div className="flex flex-col items-center gap-6">
                        <ListItems items={items} type="cards" />
                        {havePagination ? <PaginationBar pagesNum={pagesNum} /> : null}
                </div>
        );
};

export default ItemsPage;

import ItemsPage from "@/app/components/ItemsPage";
import ListItems from "@/app/components/ListItems";
import { getProductsByCategory } from "@/lib/productServices";
import { Product } from "@/lib/types";

const Page = async ({
        params,
}: {
        params: Promise<{ category: string; page: string }>;
}) => {
        const { category, page } = await params;
        console.log(" in categoryPage , page :: ", category, page);
        const { items, pagesNum } = await getProductsByCategory(
                category,
                parseInt(page, 10),
        );

        console.log("items :: pagesNum :: ", items, pagesNum);

        return <ItemsPage items={items} pagesNum={pagesNum} havePagination={true} />;
};

export default Page;

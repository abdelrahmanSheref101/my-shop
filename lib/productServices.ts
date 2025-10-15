import products from "../data/products.json";
export async function getProductsByCategory(category: string, page: number) {
        const limit = 10;

        let pageProds = products;

        // console.log("products :: ", products);
        // console.log("filters :: category , page :: ", category, page);
        //
        // console.log(
        //         "products :: start , end :: ",
        //         (page - 1) * limit,
        //         page * limit - 1,
        // );

        if (category !== "All")
                pageProds = products.filter((prod) => prod.category === category);

        return {
                items: pageProds.slice((page - 1) * limit, page * limit - 1),
                pagesNum: Math.floor(pageProds.length / limit) + 1,
        };
}

export async function getProduct({ id }: { id: number }) {
        return products.find((prod) => prod.id === id);
}

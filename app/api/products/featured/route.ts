import products from "@/data/products.json";
export async function GET() {
        //dummy implementation: returning first 3 items
        const featuredProducts = products.slice(0, 3);
        console.log(featuredProducts);
        return new Response(JSON.stringify(featuredProducts), {
                status: 200,
                headers: { "Content-Type": "application/json" },
        });
}

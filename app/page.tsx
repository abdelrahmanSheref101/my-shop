import axios from "axios";
import { NavButton } from "./components/Button";
import ListItems from "./components/ListItems";
import ItemsPage from "./components/ItemsPage";

export default async function Home() {
        const featuredProds = (
                await axios.get("http://localhost:3000/api/products/featured")
        ).data;

        return (
                <div className="container mx-auto px-4 sm:px-0 py-8 flex flex-col space-y-10">
                        <div id="hero" className="text-center space-y-6 mb-16">
                                <h1 className="text-5xl font-bold">Welcome to MyShop</h1>
                                <p className="text-muted text-xl">
                                        Find the best products at the best prices
                                </p>
                                <NavButton
                                        href="/categories/All/1"
                                        content="Shop Now"
                                        styleType="primary"
                                        className="px-8"
                                />
                        </div>
                        <div id="featured-products" className="text-center space-y-6">
                                <h1 className="text-3xl font-bold">Featured Products</h1>
                                <ItemsPage items={featuredProds} pagesNum={-1} />
                        </div>
                        <NavButton
                                href="/categories/All/1"
                                content="view all products"
                                styleType="secondary"
                                className="max-w-xs mx-auto px-8 text-xl py-8"
                        />
                </div>
        );
}

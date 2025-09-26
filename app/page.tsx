import axios from "axios";
import { NavButton } from "./components/Button";
import ListItems from "./components/ListItems";

export default async function Home() {
        const featuredProds = (
                await axios.get("http://localhost:3000/api/products/featured")
        ).data;

        return (
                <div>
                        <div id="hero">
                                <h1>Welcome to MyShop</h1>
                                <p>Find the best products at the best prices</p>
                                <NavButton href="/categories" content="Shop Now" styleType="primary" />
                        </div>
                        <div id="featured-products">
                                <h1>Featured Products</h1>
                                <ListItems items={featuredProds} type="cards" />
                                <NavButton
                                        href="/categories"
                                        content="view all products"
                                        styleType="secondary"
                                />
                        </div>
                </div>
        );
}

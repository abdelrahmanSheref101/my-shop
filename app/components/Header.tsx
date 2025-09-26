import Link from "next/link";
import SearchBar from "./SearchBar";

function Header() {
        return (
                <div className="flex space-between">
                        <Link href="/">
                                <div className="font-bold text-4xl">MyShop</div>
                        </Link>
                        <SearchBar />
                        <Link href="/cart">cart</Link>
                </div>
        );
}

export default Header;

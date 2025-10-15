import Link from "next/link";
import SearchBar from "./SearchBar";

function Header({ className }: { className: string }) {
        const cn = `${className} base-grid-layout sticky top-0 z-50  border-b border-default shadow-sm shadow-slate-900/10  py-4 px-10 bg-slate-900/65 backdrop-blur-md`;
        return (
                <header className={cn}>
                        <div className="base-child-layout w-full flex justify-between items-center">
                                <Link href="/">
                                        <div className="font-bold text-4xl hover:text-blue-400">MyShop</div>
                                </Link>
                                <SearchBar />
                                <Link href="/cart" className="btn-base text-foreground">
                                        cart
                                </Link>
                        </div>
                </header>
        );
}

export default Header;

import Link from "next/link";
import CtgrsSideBar from "./CtgrsSideBar";

const categories = ["All", "Electronics", "Clothing", "Home", "Accessories"];

export default function CategoryLayout({
        children,
}: {
        children: React.ReactNode;
}) {
        return (
                <div className="mt-4 flex flex-col space-y-8 ">
                        <aside>
                                <CtgrsSideBar categories={categories} />
                        </aside>
                        <main>{children}</main>
                </div>
        );
}

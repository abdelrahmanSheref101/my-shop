import Link from "next/link";

export default function CategoryLayout({
        children,
}: {
        children: React.ReactNode;
}) {
        return (
                <div>
                        <aside>some categories here lol</aside>
                        <main>{children}</main>
                </div>
        );
}

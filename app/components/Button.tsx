import Link from "next/link";

const styles: Record<string, string> = {
        primary: "btn-base btn-primary",
        secondary: "btn-base bg-card hover:bg-slate-700",
};

export function CtaButton({
        content,
        styleType,
        onClick,
        isActive,
}: {
        content: string;
        styleType: string;
        onClick?: () => void;
        isActive: boolean;
}) {
        const isClickable = isActive ? null : "cursor-not-allowed";
        return (
                <button className={`${styles[styleType]} ${isClickable}`} onClick={onClick}>
                        {content}
                </button>
        );
}

export function NavButton({
        content,
        styleType = "primary",
        href,
}: {
        content: string;
        styleType?: string;
        href: string;
}) {
        return (
                <Link href={href} className={styles[styleType]}>
                        {content}
                </Link>
        );
}

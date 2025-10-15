"use client";
import Link from "next/link";
import { useState } from "react";

const CtgrsSideBar = ({ categories }: { categories: string[] }) => {
        const [activeCtg, setActiveCtg] = useState("All");

        return (
                <ul className="flex rounded-full bg-card  overflow-hidden w-xl font-semibold border border-default">
                        {categories.map((category, i) => {
                                const href = `/categories/${category}/1`;
                                const border =
                                        i === categories.length - 1 ? "" : "border-r  border-default";
                                const bg =
                                        activeCtg === category
                                                ? "bg-blue-500 text-foreground"
                                                : "text-muted hover:bg-slate-600 hover:text-foreground";

                                return (
                                        <li
                                                key={category}
                                                className={`flex-1 transition-colors duration-200 ${border} text-left`}
                                        >
                                                <Link
                                                        href={href}
                                                        onClick={() => setActiveCtg(category)}
                                                        className={`block py-2 px-2  ${bg}`}
                                                >
                                                        {category}
                                                </Link>
                                        </li>
                                );
                        })}
                </ul>
        );
};

export default CtgrsSideBar;

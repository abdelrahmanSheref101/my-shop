//
"use client";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IoSearchSharp } from "react-icons/io5";

function SearchBar() {
        const [value, setValue] = useState("");
        const classNames = "border border-white";
        const router = useRouter();

        return (
                <form
                        className="w-full max-w-md mx-auto"
                        onSubmit={(e) => {
                                e.preventDefault();
                                console.log("ayo nigga u've sumbited a form");
                                addQuery(router, { query: value }, "/search");
                                setValue("");
                        }}
                >
                        <div className="relative flex items-center">
                                <IoSearchSharp className="absolute left-3 w-5 h-5 text-muted pointer-events-none" />

                                <input
                                        className="w-full bg-card text-foreground placeholder:text-muted border border-default rounded-full pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Search Products..."
                                        value={value}
                                        onChange={(e) => setValue(e.target.value)}
                                />
                        </div>
                </form>
        );
}
function addQuery(
        router: AppRouterInstance,
        queries: Record<string, string | number | undefined>,
        basePath: string = window.location.pathname,
) {
        const searchParams = new URLSearchParams(window.location.search);
        Object.entries(queries).forEach(([key, value]) => {
                if (value !== undefined) searchParams.set(key, String(value));
        });

        // console.log("the base url :: ", baseUrl);
        // console.log(`url with params ::: ${baseUrl}?${searchParams.toString()}`);
        router.push(`${basePath}?${searchParams.toString()}`);
}

export default SearchBar;

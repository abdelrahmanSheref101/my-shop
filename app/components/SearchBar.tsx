//
"use client";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { useRouter } from "next/navigation";
import { useState } from "react";

function SearchBar() {
        const [value, setValue] = useState("");
        const classNames = "border border-white";
        const router = useRouter();

        return (
                <form
                        onSubmit={(e) => {
                                e.preventDefault();
                                console.log("ayo nigga u've sumbited a form");
                                addQuery(router, { query: value }, "/search");
                                setValue("");
                        }}
                >
                        <input
                                className={classNames}
                                placeholder="Search Products..."
                                value={value}
                                onChange={(e) => setValue(e.target.value)}
                        />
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

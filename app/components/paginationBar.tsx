"use client";
import { MdNavigateNext, MdNavigateBefore } from "react-icons/md";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

const PaginationBar = ({ pagesNum }: { pagesNum: number }) => {
        const params = useParams();

        const curPage = parseInt(params.page as string, 10);
        // console.log("current page :: ", curPage);
        // console.log("params :: ", params);

        const pervPage = curPage > 1 ? curPage - 1 : null;
        const nextPage = curPage < pagesNum ? curPage + 1 : null;

        // console.log("pervPage , nextPage :: ", pervPage, nextPage, pagesNum - 1);

        return (
                <div className="flex items-center gap-2 border border-gray-300 rounded-full px-4 py-1 w-fit bg-card shadow-sm overflow-hidden text-2xl font-medium">
                        <Link
                                href={`/categories/${params.category}/${pervPage ?? params.page}`}
                                className="p-1 hover:bg-gray-100 hover:text-slate-800 transition border-r border-defualt"
                        >
                                <MdNavigateBefore />
                        </Link>
                        <div className="">
                                {curPage} / {pagesNum}
                        </div>
                        <Link
                                href={`/categories/${params.category}/${nextPage ?? params.page}`}
                                className="p-1  hover:bg-gray-100 hover:text-slate-800 transition border-l border-defualt"
                        >
                                <MdNavigateNext />
                        </Link>
                </div>
        );
};

export default PaginationBar;

import React from "react";

import {
    FiChevronLeft,
    FiChevronRight
} from "react-icons/fi";

const UserPagination = ({
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalRecords
}) => {

    const totalPages = Math.max(
        1,
        Math.ceil(totalRecords / pageSize)
    );

    const startRecord = totalRecords === 0
        ? 0
        : (currentPage - 1) * pageSize + 1;

    const endRecord = Math.min(
        currentPage * pageSize,
        totalRecords
    );

    const getPages = () => {

        const pages = [];

        let start = Math.max(1, currentPage - 1);
        let end = Math.min(totalPages, currentPage + 1);

        if (currentPage === 1) {
            end = Math.min(totalPages, 3);
        }

        if (currentPage === totalPages) {
            start = Math.max(1, totalPages - 2);
        }

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }

        return pages;
    };


    const changePage = (page) => {

        if (page < 1 || page > totalPages) return;

        setCurrentPage(page);
    };


    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100 pt-4">

            {/* RECORD INFO */}
            <div className="flex flex-wrap items-center gap-3">

                <p className="text-xs sm:text-sm text-slate-500">
                    Showing{" "}
                    <span className="font-semibold text-slate-800">
                        {startRecord}-{endRecord}
                    </span>
                    {" "}of{" "}
                    <span className="font-semibold text-slate-800">
                        {totalRecords}
                    </span>
                </p>

                <select
                    value={pageSize}
                    onChange={(e) => {
                        setPageSize(Number(e.target.value));
                        setCurrentPage(1);
                    }}
                    className="h-9 px-2 rounded-lg border border-slate-200 text-xs sm:text-sm text-slate-600 outline-none"
                >
                    <option value={10}>10 / page</option>
                    <option value={25}>25 / page</option>
                    <option value={50}>50 / page</option>
                    <option value={100}>100 / page</option>
                </select>

            </div>


            {/* PAGE BUTTONS */}
            <div className="flex items-center justify-between sm:justify-end gap-1">

                <button
                    type="button"
                    onClick={() => changePage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    <FiChevronLeft size={17} />
                </button>


                {getPages().map(page => (

                    <button
                        type="button"
                        key={page}
                        onClick={() => changePage(page)}
                        className={`min-w-9 h-9 px-2 rounded-lg text-sm font-semibold transition ${
                            currentPage === page
                                ? "bg-slate-900 text-white shadow-sm"
                                : "text-slate-600 hover:bg-slate-100"
                        }`}
                    >
                        {page}
                    </button>

                ))}


                <button
                    type="button"
                    onClick={() => changePage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    <FiChevronRight size={17} />
                </button>

            </div>

        </div>
    );
};

export default UserPagination;
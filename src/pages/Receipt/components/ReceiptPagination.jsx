import React from "react";

import {
    FiChevronLeft,
    FiChevronRight
} from "react-icons/fi";

const ReceiptPagination = ({
    currentPage,
    totalPages,
    totalRecords,
    pageSize,
    setCurrentPage,
    setPageSize
}) => {

    const startRecord = totalRecords === 0
        ? 0
        : (currentPage - 1) * pageSize + 1;

    const endRecord = Math.min(
        currentPage * pageSize,
        totalRecords
    );

    const getPages = () => {
        const pages = [];

        const start = Math.max(1, currentPage - 2);
        const end = Math.min(totalPages, currentPage + 2);

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }

        return pages;
    };

    if (totalRecords === 0) return null;

    return (
        <div className="bg-white border border-[#E7E0D5] rounded-xl px-5 py-4 mt-5 flex flex-col lg:flex-row items-center justify-between gap-4">

            {/* RECORD INFO */}

            <div className="text-sm text-gray-500">

                Showing{" "}
                <span className="font-semibold text-[#10253E]">
                    {startRecord}
                </span>
                {" - "}
                <span className="font-semibold text-[#10253E]">
                    {endRecord}
                </span>
                {" of "}
                <span className="font-semibold text-[#10253E]">
                    {totalRecords}
                </span>
                {" records"}

            </div>

            {/* PAGE SIZE */}

            <div className="flex items-center gap-2">

                <span className="text-sm text-gray-500">
                    Rows:
                </span>

                <select
                    value={pageSize}
                    onChange={(e) => {
                        setPageSize(Number(e.target.value));
                        setCurrentPage(1);
                    }}
                    className="border border-[#E7E0D5] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#C5A779]"
                >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                </select>

            </div>

            {/* PAGINATION */}

            <div className="flex items-center gap-1">

                <button
                    type="button"
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#E7E0D5] text-[#10253E] hover:bg-[#F2ECE1] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    <FiChevronLeft />
                </button>

                {getPages().map(page => (

                    <button
                        type="button"
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-9 h-9 rounded-lg text-sm font-semibold transition ${
                            currentPage === page
                                ? "bg-[#10253E] text-white"
                                : "border border-[#E7E0D5] text-[#10253E] hover:bg-[#F2ECE1]"
                        }`}
                    >
                        {page}
                    </button>

                ))}

                <button
                    type="button"
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#E7E0D5] text-[#10253E] hover:bg-[#F2ECE1] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    <FiChevronRight />
                </button>

            </div>

        </div>
    );
};

export default ReceiptPagination;
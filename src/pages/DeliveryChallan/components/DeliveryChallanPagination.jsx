
import React from "react";

import {
    FiChevronLeft,
    FiChevronRight,
    FiChevronsLeft,
    FiChevronsRight
} from "react-icons/fi";

const DeliveryChallanPagination = ({
    currentPage,
    totalPages,
    totalRecords,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage
}) => {

    const startRecord = totalRecords === 0
        ? 0
        : (currentPage - 1) * itemsPerPage + 1;

    const endRecord = Math.min(
        currentPage * itemsPerPage,
        totalRecords
    );


    const buttonClass = `
        w-9 h-9 rounded-lg
        flex items-center justify-center
        border border-[#E7E0D5]
        text-[#10253E]
        hover:bg-[#F2ECE1]
        transition-all
        disabled:opacity-40
        disabled:cursor-not-allowed
    `;


    const getPages = () => {

        const pages = [];

        for (let i = 1; i <= totalPages; i++) {

            if (
                i === 1 ||
                i === totalPages ||
                (i >= currentPage - 1 && i <= currentPage + 1)
            ) {
                pages.push(i);
            } else if (
                i === currentPage - 2 ||
                i === currentPage + 2
            ) {
                pages.push("...");
            }

        }

        return pages.filter((item, index) => (
            item !== "..." || pages[index - 1] !== "..."
        ));
    };


    if (totalRecords === 0) return null;


    return (
        <div className="mt-5 bg-[#FFFEFC] border border-[#E7E0D5] rounded-2xl px-5 py-4 shadow-sm">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

                {/* RECORD INFO */}

                <div className="flex flex-wrap items-center gap-3">

                    <p className="text-sm text-[#817665]">
                        Showing
                        <span className="font-bold text-[#10253E] mx-1">
                            {startRecord}-{endRecord}
                        </span>
                        of
                        <span className="font-bold text-[#10253E] mx-1">
                            {totalRecords}
                        </span>
                        records
                    </p>


                    <div className="flex items-center gap-2">

                        <span className="text-xs text-[#817665]">
                            Rows:
                        </span>

                        <select
                            value={itemsPerPage}
                            onChange={(e) => {
                                setItemsPerPage(Number(e.target.value));
                                setCurrentPage(1);
                            }}
                            className="h-9 px-3 rounded-lg border border-[#E7E0D5] bg-[#FFFEFC] text-sm font-semibold text-[#10253E] outline-none focus:border-[#C5A779]"
                        >
                            {[10, 25, 50, 100].map((size) => (
                                <option key={size} value={size}>
                                    {size}
                                </option>
                            ))}
                        </select>

                    </div>

                </div>


                {/* PAGE BUTTONS */}

                <div className="flex items-center gap-2 flex-wrap">

                    <button
                        type="button"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(1)}
                        className={buttonClass}
                        title="First Page"
                    >
                        <FiChevronsLeft size={17} />
                    </button>


                    <button
                        type="button"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((prev) => prev - 1)}
                        className={buttonClass}
                        title="Previous Page"
                    >
                        <FiChevronLeft size={17} />
                    </button>


                    {getPages().map((page, index) => (

                        page === "..." ? (

                            <span
                                key={`dots-${index}`}
                                className="px-1 text-[#968C7D]"
                            >
                                ...
                            </span>

                        ) : (

                            <button
                                key={page}
                                type="button"
                                onClick={() => setCurrentPage(page)}
                                className={`
                                    min-w-9 h-9 px-3 rounded-lg text-sm font-bold transition-all
                                    ${
                                        currentPage === page
                                            ? "bg-[#10253E] text-white shadow-md"
                                            : "border border-[#E7E0D5] text-[#10253E] hover:bg-[#F2ECE1]"
                                    }
                                `}
                            >
                                {page}
                            </button>

                        )

                    ))}


                    <button
                        type="button"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((prev) => prev + 1)}
                        className={buttonClass}
                        title="Next Page"
                    >
                        <FiChevronRight size={17} />
                    </button>


                    <button
                        type="button"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(totalPages)}
                        className={buttonClass}
                        title="Last Page"
                    >
                        <FiChevronsRight size={17} />
                    </button>

                </div>

            </div>

        </div>
    );
};

export default DeliveryChallanPagination;

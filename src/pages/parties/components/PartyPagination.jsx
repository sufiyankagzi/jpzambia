
import React from "react";
import {
    FiChevronLeft,
    FiChevronRight
} from "react-icons/fi";

const PartyPagination = ({
    currentPage,
    totalPages,
    onPageChange,
    totalRecords,
    pageSize
}) => {

    if (totalRecords === 0) return null;

    const startRecord = (currentPage - 1) * pageSize + 1;

    const endRecord = Math.min(
        currentPage * pageSize,
        totalRecords
    );

    return (
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#E7E0D5] bg-[#FFFEFC] px-5 py-4 sm:flex-row">

            {/* Record Information */}
            <p className="text-sm text-[#8A8070]">
                Showing{" "}
                <span className="font-semibold text-[#10253E]">
                    {startRecord}–{endRecord}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-[#10253E]">
                    {totalRecords}
                </span>{" "}
                parties
            </p>

            {/* Pagination Controls */}
            <div className="flex items-center gap-2">

                {/* Previous Button */}
                <button
                    type="button"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage <= 1}
                    className="
                        flex items-center gap-1.5
                        rounded-lg border border-[#E7E0D5]
                        bg-[#FFFEFC]
                        px-3.5 py-2
                        text-sm font-semibold text-[#43556A]
                        transition-all duration-200
                        hover:border-[#C5A779]
                        hover:bg-[#F2ECE1]
                        hover:text-[#10253E]
                        disabled:cursor-not-allowed
                        disabled:opacity-40
                        disabled:hover:border-[#E7E0D5]
                        disabled:hover:bg-[#FFFEFC]
                    "
                >
                    <FiChevronLeft size={16} />
                    Previous
                </button>

                {/* Current Page */}
                <span className="
                    flex items-center gap-2
                    rounded-lg border border-[#10253E]
                    bg-[#10253E]
                    px-4 py-2
                    text-sm font-semibold text-white
                    shadow-sm
                ">
                    <span>{currentPage}</span>
                    <span className="text-[#C5A779]">/</span>
                    <span className="text-[#E5D1A9]">{totalPages}</span>
                </span>

                {/* Next Button */}
                <button
                    type="button"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage >= totalPages}
                    className="
                        flex items-center gap-1.5
                        rounded-lg border border-[#E7E0D5]
                        bg-[#FFFEFC]
                        px-3.5 py-2
                        text-sm font-semibold text-[#43556A]
                        transition-all duration-200
                        hover:border-[#C5A779]
                        hover:bg-[#F2ECE1]
                        hover:text-[#10253E]
                        disabled:cursor-not-allowed
                        disabled:opacity-40
                        disabled:hover:border-[#E7E0D5]
                        disabled:hover:bg-[#FFFEFC]
                    "
                >
                    Next
                    <FiChevronRight size={16} />
                </button>

            </div>

        </div>
    );
};

export default PartyPagination;

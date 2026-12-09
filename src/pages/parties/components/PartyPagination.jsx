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
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 bg-white px-5 py-4 sm:flex-row">

            <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-slate-800">
                    {startRecord}–{endRecord}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-800">
                    {totalRecords}
                </span>{" "}
                parties
            </p>

            <div className="flex items-center gap-2">

                <button
                    type="button"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage <= 1}
                    className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <FiChevronLeft size={16} />
                    Previous
                </button>

                <span className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white">
                    {currentPage} / {totalPages}
                </span>

                <button
                    type="button"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage >= totalPages}
                    className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Next
                    <FiChevronRight size={16} />
                </button>

            </div>

        </div>
    );
};

export default PartyPagination;

import React from "react";
import { FiUsers } from "react-icons/fi";

import {
    PartyAvatar,
    StatusBadge,
    PartyActions
} from "./PartyComponents";

const PartyTable = ({
    parties = [],
    loading,
    currentPage,
    totalPages,
    pageSize,
    totalRecords,
    onView,
    onEdit,
    onDelete,
    onPageChange,
    onPageSizeChange
}) => {

    const startRecord =
        totalRecords === 0
            ? 0
            : (currentPage - 1) * pageSize + 1;

    const endRecord = Math.min(
        currentPage * pageSize,
        totalRecords
    );

    return (

        <div className="w-full">

            {/* TABLE HEADER */}

            <div className="p-4 sm:p-5 border-b border-[#E7E0D5] flex items-center justify-between">

                <div>

                    <h2 className="text-base font-bold text-[#10253E]">
                        All Parties
                    </h2>

                    <p className="text-xs text-[#8A8070] mt-1">
                        Manage and view all registered parties.
                    </p>

                </div>

                <div className="text-xs font-bold text-[#10253E] bg-[#F2ECE1] border border-[#E7DCC9] px-3 py-2 rounded-lg">

                    {totalRecords} Records

                </div>

            </div>


            {/* TABLE */}

            <div className="overflow-x-auto">

                <table className="w-full min-w-[1050px] text-left">

                    {/* TABLE HEADING */}

                    <thead className="bg-[#F5F1E9] border-b border-[#E7E0D5]">

                        <tr>

                            <th className="px-5 py-4 text-[10px] font-bold text-[#687789] uppercase tracking-[1px]">
                                #
                            </th>

                            <th className="px-5 py-4 text-[10px] font-bold text-[#687789] uppercase tracking-[1px]">
                                Party Code
                            </th>

                            <th className="px-5 py-4 text-[10px] font-bold text-[#687789] uppercase tracking-[1px]">
                                Party Name
                            </th>

                            <th className="px-5 py-4 text-[10px] font-bold text-[#687789] uppercase tracking-[1px]">
                                Contact Person
                            </th>

                            <th className="px-5 py-4 text-[10px] font-bold text-[#687789] uppercase tracking-[1px]">
                                Mobile
                            </th>

                            <th className="px-5 py-4 text-[10px] font-bold text-[#687789] uppercase tracking-[1px]">
                                Email
                            </th>

                            <th className="px-5 py-4 text-[10px] font-bold text-[#687789] uppercase tracking-[1px] text-center">
                                Status
                            </th>

                            <th className="px-5 py-4 text-[10px] font-bold text-[#687789] uppercase tracking-[1px] text-center">
                                Actions
                            </th>

                        </tr>

                    </thead>


                    {/* TABLE BODY */}

                    <tbody className="divide-y divide-[#EEE8DE]">

                        {/* LOADING */}

                        {loading ? (

                            <tr>

                                <td colSpan="8" className="py-16 text-center">

                                    <div className="flex flex-col items-center gap-3">

                                        <div className="w-10 h-10 border-[3px] border-[#E7DCC9] border-t-[#10253E] rounded-full animate-spin" />

                                        <p className="text-sm text-[#8A8070] font-medium">
                                            Loading parties...
                                        </p>

                                    </div>

                                </td>

                            </tr>

                        ) : parties.length === 0 ? (

                            /* EMPTY STATE */

                            <tr>

                                <td colSpan="8" className="py-16 text-center">

                                    <div className="flex flex-col items-center">

                                        <div className="w-16 h-16 rounded-2xl bg-[#F2ECE1] border border-[#E7DCC9] flex items-center justify-center text-[#A88D62] mb-4">

                                            <FiUsers size={28} />

                                        </div>

                                        <h3 className="text-sm font-bold text-[#10253E]">
                                            No Parties Found
                                        </h3>

                                        <p className="text-xs text-[#A29B90] mt-1">
                                            No party records available.
                                        </p>

                                    </div>

                                </td>

                            </tr>

                        ) : (

                            /* PARTY ROWS */

                            parties.map((party, index) => (

                                <tr
                                    key={party.id}
                                    className="group hover:bg-[#F9F6F0] transition-all duration-200"
                                >

                                    {/* SERIAL NUMBER */}

                                    <td className="px-5 py-4 text-sm text-[#A29B90] font-medium">

                                        {(currentPage - 1) * pageSize + index + 1}

                                    </td>


                                    {/* PARTY CODE */}

                                    <td className="px-5 py-4">

                                        <span className="inline-flex px-3 py-1.5 rounded-lg bg-[#F2ECE1] border border-[#E7DCC9] text-[#10253E] text-xs font-bold tracking-wide">

                                            {party.party_code || "-"}

                                        </span>

                                    </td>


                                    {/* PARTY NAME */}

                                    <td className="px-5 py-4">

                                        <div className="flex items-center gap-3">

                                            <PartyAvatar
                                                name={party.party_name}
                                                size="sm"
                                            />

                                            <div>

                                                <p className="text-sm font-semibold text-[#10253E] group-hover:text-[#A88D62] transition-colors">

                                                    {party.party_name || "-"}

                                                </p>

                                            </div>

                                        </div>

                                    </td>


                                    {/* CONTACT PERSON */}

                                    <td className="px-5 py-4">

                                        <p className="text-sm text-[#687789]">

                                            {party.contact_person || "-"}

                                        </p>

                                    </td>


                                    {/* MOBILE */}

                                    <td className="px-5 py-4">

                                        <p className="text-sm font-medium text-[#43556A]">

                                            {party.mobile || "-"}

                                        </p>

                                    </td>


                                    {/* EMAIL */}

                                    <td className="px-5 py-4">

                                        <p className="text-sm text-[#687789]">

                                            {party.email || "-"}

                                        </p>

                                    </td>


                                    {/* STATUS */}

                                    <td className="px-5 py-4 text-center">

                                        <StatusBadge status={party.status} />

                                    </td>


                                    {/* ACTIONS */}

                                    <td className="px-5 py-4">

                                        <div className="flex items-center justify-center">

                                            <PartyActions
                                                onView={() => onView(party)}
                                                onEdit={() => onEdit(party)}
                                                onDelete={() => onDelete(party)}
                                            />

                                        </div>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>


            {/* PAGINATION */}

            <div className="p-4 border-t border-[#E7E0D5] flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#FFFEFC]">

                {/* PAGE SIZE */}

                <div className="flex items-center gap-3">

                    <span className="text-xs text-[#8A8070] font-medium">
                        Rows per page
                    </span>

                    <select
                        value={pageSize}
                        onChange={(e) => onPageSizeChange(Number(e.target.value))}
                        className="h-9 px-3 rounded-lg border border-[#E7E0D5] bg-[#FAF8F4] text-sm text-[#10253E] outline-none focus:border-[#B39A72] focus:bg-white transition-all"
                    >

                        <option value="10">10</option>
                        <option value="25">25</option>
                        <option value="50">50</option>
                        <option value="100">100</option>

                    </select>

                </div>


                {/* PAGINATION INFO */}

                <div className="flex items-center gap-3">

                    <p className="text-xs text-[#8A8070]">

                        Showing{" "}

                        <span className="font-bold text-[#10253E]">
                            {startRecord}-{endRecord}
                        </span>{" "}

                        of{" "}

                        <span className="font-bold text-[#10253E]">
                            {totalRecords}
                        </span>

                    </p>


                    {/* PAGINATION BUTTONS */}

                    <div className="flex items-center gap-1">

                        {/* PREVIOUS */}

                        <button
                            type="button"
                            disabled={currentPage <= 1 || loading}
                            onClick={() => onPageChange(currentPage - 1)}
                            className="w-9 h-9 rounded-lg border border-[#E7E0D5] bg-white flex items-center justify-center text-[#43556A] hover:bg-[#F2ECE1] hover:border-[#C5A779] hover:text-[#10253E] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
                        >

                            <span className="sr-only">
                                Previous page
                            </span>

                            <svg
                                viewBox="0 0 24 24"
                                width="18"
                                height="18"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="m15 18-6-6 6-6" />
                            </svg>

                        </button>


                        {/* CURRENT PAGE */}

                        <span className="px-3 text-sm font-bold text-[#10253E]">

                            {currentPage} / {Math.max(totalPages, 1)}

                        </span>


                        {/* NEXT */}

                        <button
                            type="button"
                            disabled={currentPage >= totalPages || loading}
                            onClick={() => onPageChange(currentPage + 1)}
                            className="w-9 h-9 rounded-lg border border-[#E7E0D5] bg-white flex items-center justify-center text-[#43556A] hover:bg-[#F2ECE1] hover:border-[#C5A779] hover:text-[#10253E] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
                        >

                            <span className="sr-only">
                                Next page
                            </span>

                            <svg
                                viewBox="0 0 24 24"
                                width="18"
                                height="18"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="m9 18 6-6-6-6" />
                            </svg>

                        </button>

                    </div>

                </div>

            </div>


            {/* BOTTOM GOLD ACCENT */}

            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C5A779] to-transparent" />

        </div>

    );

};

export default PartyTable;

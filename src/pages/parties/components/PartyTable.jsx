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
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">

                <div>
                    <h2 className="text-base font-bold text-slate-800">
                        All Parties
                    </h2>

                    <p className="text-xs text-slate-500 mt-1">
                        Manage and view all registered parties.
                    </p>
                </div>

                <div className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-2 rounded-lg">
                    {totalRecords} Records
                </div>

            </div>

            {/* TABLE */}
            <div className="overflow-x-auto">

                <table className="w-full min-w-[1050px] text-left">

                    <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase">
                                #
                            </th>

                            <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase">
                                Party Code
                            </th>

                            <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase">
                                Party Name
                            </th>

                            <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase">
                                Contact Person
                            </th>

                            <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase">
                                Mobile
                            </th>

                            <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase">
                                Email
                            </th>

                            <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase text-center">
                                Status
                            </th>

                            <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase text-center">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">

                        {/* LOADING */}
                        {loading ? (

                            <tr>
                                <td colSpan="8" className="py-16 text-center">

                                    <div className="flex flex-col items-center gap-3">

                                        <div className="w-9 h-9 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin" />

                                        <p className="text-sm text-slate-500 font-medium">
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

                                        <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
                                            <FiUsers size={26} />
                                        </div>

                                        <h3 className="text-sm font-bold text-slate-700">
                                            No Parties Found
                                        </h3>

                                        <p className="text-xs text-slate-400 mt-1">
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
                                    className="hover:bg-slate-50/80 transition duration-200"
                                >

                                    <td className="px-5 py-4 text-sm text-slate-500">
                                        {(currentPage - 1) * pageSize + index + 1}
                                    </td>

                                    {/* PARTY CODE */}
                                    <td className="px-5 py-4">
                                        <span className="inline-flex px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">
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
                                                <p className="text-sm font-semibold text-slate-800">
                                                    {party.party_name || "-"}
                                                </p>
                                            </div>

                                        </div>

                                    </td>

                                    {/* CONTACT PERSON */}
                                    <td className="px-5 py-4">
                                        <p className="text-sm text-slate-600">
                                            {party.contact_person || "-"}
                                        </p>
                                    </td>

                                    {/* MOBILE */}
                                    <td className="px-5 py-4">
                                        <p className="text-sm font-medium text-slate-700">
                                            {party.mobile || "-"}
                                        </p>
                                    </td>

                                    {/* EMAIL */}
                                    <td className="px-5 py-4">
                                        <p className="text-sm text-slate-600">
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
            <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">

                <div className="flex items-center gap-3">

                    <span className="text-xs text-slate-500 font-medium">
                        Rows per page
                    </span>

                    <select
                        value={pageSize}
                        onChange={(e) => onPageSizeChange(Number(e.target.value))}
                        className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 outline-none focus:border-slate-400"
                    >
                        <option value="10">10</option>
                        <option value="25">25</option>
                        <option value="50">50</option>
                        <option value="100">100</option>
                    </select>

                </div>

                <div className="flex items-center gap-3">

                    <p className="text-xs text-slate-500">
                        Showing{" "}
                        <span className="font-semibold text-slate-700">
                            {startRecord}-{endRecord}
                        </span>{" "}
                        of{" "}
                        <span className="font-semibold text-slate-700">
                            {totalRecords}
                        </span>
                    </p>

                    <div className="flex items-center gap-1">

                        <button
                            type="button"
                            disabled={currentPage <= 1 || loading}
                            onClick={() => onPageChange(currentPage - 1)}
                            className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
                        >
                            <span className="sr-only">Previous page</span>
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="m15 18-6-6 6-6" />
                            </svg>
                        </button>

                        <span className="px-3 text-sm font-semibold text-slate-700">
                            {currentPage} / {Math.max(totalPages, 1)}
                        </span>

                        <button
                            type="button"
                            disabled={currentPage >= totalPages || loading}
                            onClick={() => onPageChange(currentPage + 1)}
                            className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
                        >
                            <span className="sr-only">Next page</span>
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="m9 18 6-6-6-6" />
                            </svg>
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default PartyTable;
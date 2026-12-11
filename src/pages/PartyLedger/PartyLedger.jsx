import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FiSearch,
    FiRefreshCw,
    FiEye,
    FiBookOpen
} from "react-icons/fi";

import { getPartyLedgerList } from "../../services/partyLedgerServices";

const formatAmount = (value) => {
    return Number(value || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
};

const PartyLedger = () => {
    const navigate = useNavigate();

    const [parties, setParties] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    const [pagination, setPagination] = useState({
        total: 0,
        totalPages: 0
    });

    // =====================================
    // LOAD PARTY LEDGER
    // =====================================

    const loadLedger = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getPartyLedgerList({
                search,
                status,
                page: currentPage,
                limit: pageSize
            });

            if (response.success) {
                setParties(response.data || []);

                setPagination({
                    total: Number(response.pagination?.total || 0),
                    totalPages: Number(
                        response.pagination?.totalPages || 0
                    )
                });
            } else {
                setError(response.message || "Unable to load party ledger");
            }

        } catch (err) {
            console.error("Party Ledger Error:", err);

            setError(
                err.response?.data?.message ||
                "Failed to load party ledger"
            );

            setParties([]);

        } finally {
            setLoading(false);
        }
    }, [search, status, currentPage, pageSize]);

    useEffect(() => {
        loadLedger();
    }, [loadLedger]);

    // =====================================
    // FORMAT CLOSING BALANCE
    // =====================================

    const getClosingBalance = (party) => {
        const balance = Number(party.closing_balance || 0);

        return {
            amount: Math.abs(balance),
            type: balance < 0 ? "Credit" : "Debit"
        };
    };

    // =====================================
    // FILTER CHANGE
    // =====================================

    const handleSearch = (value) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleStatus = (value) => {
        setStatus(value);
        setCurrentPage(1);
    };

    // =====================================
    // PAGINATION
    // =====================================

    const totalPages = pagination.totalPages;

    const startRecord = pagination.total === 0
        ? 0
        : (currentPage - 1) * pageSize + 1;

    const endRecord = Math.min(
        currentPage * pageSize,
        pagination.total
    );

    // =====================================
    // RENDER
    // =====================================

    return (
        <div className="min-h-full bg-[#F0ECE3] p-3 sm:p-5">

            {/* HEADER */}

            <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                    <div className="flex items-center gap-3">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10253E] text-[#C5A779]">
                            <FiBookOpen size={22} />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold text-[#10253E] sm:text-2xl">
                                Party Ledger
                            </h1>

                            <p className="text-sm text-gray-500">
                                View party accounts and outstanding balances
                            </p>
                        </div>

                    </div>
                </div>

                <button
                    onClick={loadLedger}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 rounded-lg bg-[#10253E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1c3858] disabled:opacity-60"
                >
                    <FiRefreshCw className={loading ? "animate-spin" : ""} />
                    Refresh
                </button>

            </div>

            {/* SUMMARY */}

            <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

                <div className="rounded-xl border border-[#E5D1A9] bg-white p-4 shadow-sm">
                    <p className="text-sm text-gray-500">
                        Total Parties
                    </p>

                    <h2 className="mt-1 text-2xl font-bold text-[#10253E]">
                        {pagination.total}
                    </h2>
                </div>

                <div className="rounded-xl border border-[#E5D1A9] bg-white p-4 shadow-sm">
                    <p className="text-sm text-gray-500">
                        Showing Parties
                    </p>

                    <h2 className="mt-1 text-2xl font-bold text-[#10253E]">
                        {parties.length}
                    </h2>
                </div>

            </div>

            {/* FILTERS */}

            <div className="mb-4 rounded-xl border border-[#E5D1A9] bg-white p-4 shadow-sm">

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

                    {/* SEARCH */}

                    <div className="relative">

                        <FiSearch
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            size={18}
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => handleSearch(e.target.value)}
                            placeholder="Search party name,  mobile..."
                            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#C5A779] focus:ring-2 focus:ring-[#C5A779]/20"
                        />

                    </div>

                    {/* STATUS */}

                    <select
                        value={status}
                        onChange={(e) => handleStatus(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-[#C5A779]"
                    >
                        <option value="">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                </div>

            </div>

            {/* ERROR */}

            {error && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            {/* TABLE */}

            <div className="overflow-hidden rounded-xl border border-[#E5D1A9] bg-white shadow-sm">

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[1100px] text-left text-sm">

                        <thead className="bg-[#10253E] text-white">

                            <tr>
                                <th className="px-4 py-4">#</th>
                                <th className="px-4 py-4">Party Name</th>
                                <th className="px-4 py-4">Mobile</th>
                                <th className="px-4 py-4 text-right">Opening</th>
                                <th className="px-4 py-4 text-right">Debit</th>
                                <th className="px-4 py-4 text-right">Credit</th>
                                <th className="px-4 py-4 text-right">Closing</th>
                                <th className="px-4 py-4 text-center">Status</th>
                                <th className="px-4 py-4 text-center">Action</th>
                            </tr>

                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {loading ? (

                                <tr>
                                    <td colSpan="10" className="py-12 text-center text-gray-500">
                                        Loading party ledger...
                                    </td>
                                </tr>

                            ) : parties.length === 0 ? (

                                <tr>
                                    <td colSpan="10" className="py-12 text-center text-gray-500">
                                        No party records found.
                                    </td>
                                </tr>

                            ) : (

                                parties.map((party, index) => {

                                    const closing = getClosingBalance(party);

                                    return (
                                        <tr
                                            key={party.id}
                                            className="transition hover:bg-[#F8F6F1]"
                                        >

                                            <td className="px-4 py-4 text-gray-500">
                                                {(currentPage - 1) * pageSize + index + 1}
                                            </td>

                                            

                                            <td className="px-4 py-4">
                                                <div className="font-semibold text-gray-800">
                                                    {party.party_name}
                                                </div>

                                                {party.city && (
                                                    <div className="mt-1 text-xs text-gray-500">
                                                        {party.city}
                                                    </div>
                                                )}
                                            </td>

                                            <td className="px-4 py-4 text-gray-600">
                                                {party.mobile || "-"}
                                            </td>

                                            <td className="px-4 py-4 text-right font-medium text-gray-700">
    <div className="flex items-center justify-end gap-2">
        <span>{formatAmount(party.opening_balance)}</span>

        <span className={`text-xs font-bold ${
            party.opening_balance_type === "Credit"
                ? "text-blue-700"
                : "text-green-700"
        }`}>
            {party.opening_balance_type === "Credit" ? "Cr" : "Dr"}
        </span>
    </div>
</td>

                                            <td className="px-4 py-4 text-right font-medium text-green-700">
                                                {formatAmount(party.total_debit)}
                                            </td>

                                            <td className="px-4 py-4 text-right font-medium text-red-700">
                                                {formatAmount(party.total_credit)}
                                            </td>

                                            <td className="px-4 py-4 text-right">
    <div className="flex items-center justify-end gap-2">
        <span className="font-bold text-[#10253E]">
            {formatAmount(closing.amount)}
        </span>

        <span className={`text-xs font-bold ${
            closing.type === "Debit"
                ? "text-green-700"
                : "text-blue-700"
        }`}>
            {closing.type === "Debit" ? "Dr" : "Cr"}
        </span>
    </div>
</td>

                                            <td className="px-4 py-4 text-center">
                                                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                    party.status === "Active"
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-red-100 text-red-700"
                                                }`}>
                                                    {party.status}
                                                </span>
                                            </td>

                                            <td className="px-4 py-4 text-center">

                                                <button
                                                    onClick={() => navigate(`/party-ledger/${party.id}`)}
                                                    className="inline-flex items-center gap-2 rounded-lg bg-[#10253E] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#C5A779] hover:text-[#10253E]"
                                                    title="View Ledger"
                                                >
                                                    <FiEye size={15} />
                                                    View
                                                </button>

                                            </td>

                                        </tr>
                                    );
                                })

                            )}

                        </tbody>

                    </table>

                </div>

                {/* PAGINATION */}

                <div className="flex flex-col justify-between gap-3 border-t border-gray-100 px-4 py-4 sm:flex-row sm:items-center">

                    <div className="flex items-center gap-2 text-sm text-gray-500">

                        <span>Rows per page:</span>

                        <select
                            value={pageSize}
                            onChange={(e) => {
                                setPageSize(Number(e.target.value));
                                setCurrentPage(1);
                            }}
                            className="rounded-lg border border-gray-200 px-2 py-1.5 outline-none"
                        >
                            {[10, 25, 50, 100].map((size) => (
                                <option key={size} value={size}>
                                    {size}
                                </option>
                            ))}
                        </select>

                        <span className="ml-2">
                            {startRecord}-{endRecord} of {pagination.total}
                        </span>

                    </div>

                    <div className="flex items-center gap-2">

                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                            disabled={currentPage <= 1 || loading}
                            className="rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>

                        <span className="px-2 text-sm font-semibold text-[#10253E]">
                            {currentPage} / {Math.max(totalPages, 1)}
                        </span>

                        <button
                            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                            disabled={currentPage >= totalPages || loading || totalPages === 0}
                            className="rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default PartyLedger;
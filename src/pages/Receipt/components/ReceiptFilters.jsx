import React from "react";

import {
    FiSearch,
    FiCalendar,
    FiX
} from "react-icons/fi";

const ReceiptFilters = ({
    filters,
    setFilters,
    parties = []
}) => {

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFilters(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const clearFilters = () => {
        setFilters({
            search: "",
            partyid: "",
            paymentmode: "",
            fromdate: "",
            todate: ""
        });
    };

    const hasFilters = Object.values(filters).some(value => value !== "");

    return (
        <div className="bg-white border border-[#E7E0D5] rounded-xl p-5 shadow-sm mb-5">

            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">

                <h3 className="text-base font-semibold text-[#10253E]">
                    Filter Receipts
                </h3>

                {hasFilters && (
                    <button
                        type="button"
                        onClick={clearFilters}
                        className="flex items-center gap-2 text-sm font-medium text-red-500 hover:text-red-700"
                    >
                        <FiX />
                        Clear Filters
                    </button>
                )}

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">

                {/* SEARCH */}

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                        Search
                    </label>

                    <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                        <input
                            type="text"
                            name="search"
                            value={filters.search}
                            onChange={handleChange}
                            placeholder="Receipt No. / Party"
                            className="w-full border border-[#E7E0D5] rounded-lg pl-10 pr-3 py-2.5 text-sm outline-none focus:border-[#C5A779]"
                        />
                    </div>
                </div>

                {/* PARTY */}

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                        Party
                    </label>

                    <select
                        name="partyid"
                        value={filters.partyid}
                        onChange={handleChange}
                        className="w-full border border-[#E7E0D5] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#C5A779]"
                    >
                        <option value="">All Parties</option>

                        {parties.map(party => (
                            <option key={party.id} value={party.id}>
                                {party.party_name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* PAYMENT MODE */}

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                        Payment Mode
                    </label>

                    <select
                        name="paymentmode"
                        value={filters.paymentmode}
                        onChange={handleChange}
                        className="w-full border border-[#E7E0D5] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#C5A779]"
                    >
                        <option value="">All Modes</option>
                        <option value="Cash">Cash</option>
                        <option value="Bank">Bank</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                {/* FROM DATE */}

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                        From Date
                    </label>

                    <div className="relative">
                        <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                        <input
                            type="date"
                            name="fromdate"
                            value={filters.fromdate}
                            onChange={handleChange}
                            className="w-full border border-[#E7E0D5] rounded-lg pl-10 pr-3 py-2.5 text-sm outline-none focus:border-[#C5A779]"
                        />
                    </div>
                </div>

                {/* TO DATE */}

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                        To Date
                    </label>

                    <div className="relative">
                        <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                        <input
                            type="date"
                            name="todate"
                            value={filters.todate}
                            onChange={handleChange}
                            className="w-full border border-[#E7E0D5] rounded-lg pl-10 pr-3 py-2.5 text-sm outline-none focus:border-[#C5A779]"
                        />
                    </div>
                </div>

            </div>

        </div>
    );
};

export default ReceiptFilters;
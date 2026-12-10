
import React from "react";

import {
    FiSearch,
    FiCalendar,
    FiRefreshCw,
    FiFilter,
    FiX
} from "react-icons/fi";

const DeliveryChallanFilters = ({
    search,
    setSearch,
    partyFilter,
    setPartyFilter,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    parties = [],
    onReset,
    onRefresh,
    loading
}) => {

    const inputClass = `
        w-full h-11
        pl-10 pr-3
        bg-[#FFFEFC]
        border border-[#E7E0D5]
        rounded-xl
        text-sm text-[#10253E]
        outline-none
        focus:border-[#C5A779]
        focus:ring-2 focus:ring-[#C5A779]/20
        transition-all
    `;

    const labelClass = `
        block text-xs font-semibold
        text-[#817665] mb-2
    `;


    return (
        <div className="bg-[#FFFEFC] border border-[#E7E0D5] rounded-2xl p-5 shadow-sm mb-5">

            {/* HEADER */}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">

                <div className="flex items-center gap-2">

                    <div className="w-9 h-9 rounded-lg bg-[#F2ECE1] flex items-center justify-center">
                        <FiFilter className="text-[#A88D62]" size={18} />
                    </div>

                    <div>
                        <h3 className="text-base font-bold text-[#10253E]">
                            Filter Challans
                        </h3>

                        <p className="text-xs text-[#968C7D]">
                            Search and filter delivery challans
                        </p>
                    </div>

                </div>


                <div className="flex items-center gap-2">

                    <button
                        type="button"
                        onClick={onReset}
                        className="h-10 px-4 flex items-center gap-2 rounded-xl border border-[#E7E0D5] text-[#6F675C] hover:bg-[#F2ECE1] text-sm font-semibold transition"
                    >
                        <FiX size={15} />
                        Reset
                    </button>

                    <button
                        type="button"
                        onClick={onRefresh}
                        disabled={loading}
                        className="h-10 px-4 flex items-center gap-2 rounded-xl bg-[#10253E] hover:bg-[#1B3858] text-white text-sm font-semibold transition disabled:opacity-50"
                    >
                        <FiRefreshCw
                            size={15}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>

                </div>

            </div>


            {/* FILTER FIELDS */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                {/* SEARCH */}

                <div>

                    <label className={labelClass}>
                        Search Challan
                    </label>

                    <div className="relative">

                        <FiSearch
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A88D62]"
                            size={17}
                        />

                        <input
                            type="text"
                            placeholder="Challan no, party, mobile..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className={inputClass}
                        />

                    </div>

                </div>


                {/* PARTY */}

                <div>

                    <label className={labelClass}>
                        Select Party
                    </label>

                    <div className="relative">

                        <FiFilter
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A88D62]"
                            size={16}
                        />

                        <select
                            value={partyFilter}
                            onChange={(e) => setPartyFilter(e.target.value)}
                            className={`${inputClass} appearance-none cursor-pointer`}
                        >
                            <option value="">
                                All Parties
                            </option>

                            {parties.map((party) => (
                                <option
                                    key={party.id}
                                    value={party.id}
                                >
                                    {party.party_name}
                                </option>
                            ))}

                        </select>

                    </div>

                </div>


                {/* DATE FROM */}

                <div>

                    <label className={labelClass}>
                        From Date
                    </label>

                    <div className="relative">

                        <FiCalendar
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A88D62]"
                            size={16}
                        />

                        <input
                            type="date"
                            value={dateFrom}
                            onChange={(e) => setDateFrom(e.target.value)}
                            className={inputClass}
                        />

                    </div>

                </div>


                {/* DATE TO */}

                <div>

                    <label className={labelClass}>
                        To Date
                    </label>

                    <div className="relative">

                        <FiCalendar
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A88D62]"
                            size={16}
                        />

                        <input
                            type="date"
                            value={dateTo}
                            onChange={(e) => setDateTo(e.target.value)}
                            className={inputClass}
                        />

                    </div>

                </div>

            </div>


            {/* ACTIVE FILTER INFO */}

            {(search || partyFilter || dateFrom || dateTo) && (

                <div className="mt-4 pt-4 border-t border-[#E7E0D5] flex flex-wrap items-center gap-2">

                    <span className="text-xs font-semibold text-[#817665]">
                        Active Filters:
                    </span>

                    {search && (
                        <span className="px-3 py-1 rounded-full bg-[#F2ECE1] text-[#10253E] text-xs font-medium">
                            Search: {search}
                        </span>
                    )}

                    {partyFilter && (
                        <span className="px-3 py-1 rounded-full bg-[#F2ECE1] text-[#10253E] text-xs font-medium">
                            Party: {
                                parties.find(
                                    p => String(p.id) === String(partyFilter)
                                )?.party_name || "Selected"
                            }
                        </span>
                    )}

                    {dateFrom && (
                        <span className="px-3 py-1 rounded-full bg-[#F2ECE1] text-[#10253E] text-xs font-medium">
                            From: {dateFrom}
                        </span>
                    )}

                    {dateTo && (
                        <span className="px-3 py-1 rounded-full bg-[#F2ECE1] text-[#10253E] text-xs font-medium">
                            To: {dateTo}
                        </span>
                    )}

                </div>

            )}

        </div>
    );
};

export default DeliveryChallanFilters;

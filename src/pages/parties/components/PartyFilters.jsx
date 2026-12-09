import React from "react";

import {
    FiSearch,
    FiFilter,
    FiX
} from "react-icons/fi";

const PartyFilters = ({
    search,
    setSearch,
    statusFilter,
    setStatusFilter
}) => {

    const handleClear = () => {
        setSearch("");
        setStatusFilter("All");
    };

    const hasFilters =
        search !== "" ||
        statusFilter !== "All";

    return (

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">

            <div className="flex flex-col lg:flex-row gap-3">

                {/* SEARCH */}

                <div className="relative flex-1">

                    <FiSearch
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search party code, name, mobile or email..."
                        className="w-full h-11 pl-11 pr-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition"
                    />

                </div>


                {/* STATUS FILTER */}

                <div className="relative min-w-full lg:min-w-[190px]">

                    <FiFilter
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    />

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition appearance-none cursor-pointer"
                    >

                        <option value="All">
                            All Status
                        </option>

                        <option value="1">
                            Active
                        </option>

                        <option value="0">
                            Inactive
                        </option>

                    </select>

                </div>


                {/* CLEAR FILTER */}

                {hasFilters && (

                    <button
                        type="button"
                        onClick={handleClear}
                        className="h-11 px-4 rounded-xl border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center gap-2 text-sm font-semibold transition"
                    >

                        <FiX size={16} />

                        Clear

                    </button>

                )}

            </div>

        </div>

    );

};

export default PartyFilters;
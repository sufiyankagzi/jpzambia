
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

        <div className="
            bg-[#FFFEFC]
            border border-[#E7E0D5]
            rounded-2xl p-4
            shadow-sm
            relative overflow-hidden
        ">

            {/* TOP GOLD ACCENT */}

            <div className="
                absolute top-0 left-0
                w-full h-[3px]
                bg-gradient-to-r
                from-[#A88D62]
                via-[#E5D1A9]
                to-[#A88D62]
            " />

            <div className="flex flex-col lg:flex-row gap-3">

                {/* SEARCH */}

                <div className="relative flex-1">

                    <FiSearch
                        size={18}
                        className="
                            absolute left-4 top-1/2
                            -translate-y-1/2
                            text-[#A88D62]
                        "
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search party code, name, mobile or email..."
                        className="
                            w-full h-11
                            pl-11 pr-4
                            rounded-xl
                            border border-[#E7E0D5]
                            bg-[#FAF8F4]
                            text-sm text-[#10253E]
                            placeholder:text-[#AAA092]
                            outline-none
                            focus:border-[#C5A779]
                            focus:ring-2 focus:ring-[#C5A779]/20
                            focus:bg-white
                            transition-all duration-200
                        "
                    />

                </div>


                {/* STATUS FILTER */}

                <div className="relative min-w-full lg:min-w-[190px]">

                    <FiFilter
                        size={16}
                        className="
                            absolute left-4 top-1/2
                            -translate-y-1/2
                            text-[#A88D62]
                            pointer-events-none
                        "
                    />

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="
                            w-full h-11
                            pl-10 pr-4
                            rounded-xl
                            border border-[#E7E0D5]
                            bg-[#FAF8F4]
                            text-sm text-[#10253E]
                            outline-none
                            focus:border-[#C5A779]
                            focus:ring-2 focus:ring-[#C5A779]/20
                            focus:bg-white
                            transition-all duration-200
                            appearance-none cursor-pointer
                        "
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
                        className="
                            h-11 px-4
                            rounded-xl
                            border border-[#E7D5D0]
                            bg-[#FBF3F1]
                            text-[#B45345]
                            hover:bg-[#F8E7E3]
                            hover:border-[#D9A69C]
                            flex items-center justify-center gap-2
                            text-sm font-semibold
                            transition-all duration-200
                        "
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

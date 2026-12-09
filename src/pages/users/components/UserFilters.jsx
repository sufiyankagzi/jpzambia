import React from "react";

import {
    FiSearch,
    FiFilter,
    FiX
} from "react-icons/fi";

const UserFilters = ({
    search,
    setSearch,
    roleFilter,
    setRoleFilter,
    statusFilter,
    setStatusFilter
}) => {

    const clearFilters = () => {
        setSearch("");
        setRoleFilter("All");
        setStatusFilter("All");
    };

    const hasFilters =
        search !== "" ||
        roleFilter !== "All" ||
        statusFilter !== "All";

    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">

            <div className="flex flex-col lg:flex-row lg:items-center gap-3">

                {/* SEARCH */}
                <div className="relative flex-1">

                    <FiSearch
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={18}
                    />

                    <input
                        type="text"
                        placeholder="Search name, username, email or mobile..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full h-11 pl-11 pr-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 outline-none focus:border-slate-500 focus:bg-white transition"
                    />

                </div>


                {/* FILTERS */}
                <div className="grid grid-cols-2 sm:flex gap-3">

                    {/* ROLE */}
                    <div className="relative">

                        <FiFilter
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                            size={15}
                        />

                        <select
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value)}
                            className="w-full sm:w-36 h-11 pl-9 pr-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 outline-none focus:border-slate-500"
                        >
                            <option value="All">All Roles</option>
                            <option value="Admin">Admin</option>
                            <option value="User">User</option>
                            <option value="Viewer">Viewer</option>
                        </select>

                    </div>


                    {/* STATUS */}
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full sm:w-36 h-11 px-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 outline-none focus:border-slate-500"
                    >
                        <option value="All">All Status</option>
                        <option value="1">Active</option>
                        <option value="0">Inactive</option>
                    </select>

                </div>


                {/* CLEAR */}
                {hasFilters && (
                    <button
                        type="button"
                        onClick={clearFilters}
                        className="h-11 px-4 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition"
                    >
                        <FiX size={16} />
                        Clear
                    </button>
                )}

            </div>

        </div>
    );
};

export default UserFilters;
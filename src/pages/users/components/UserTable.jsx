import React from "react";

import {
    FiUsers,
    FiMail,
    FiPhone,
    FiEye,
    FiEdit2,
    FiTrash2,
    FiChevronLeft,
    FiChevronRight,
    FiCalendar
} from "react-icons/fi";

// AVATAR
const Avatar = ({ name }) => {

    const initials = (name || "U")
        .trim()
        .split(" ")
        .filter(Boolean)
        .map(word => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF0F8] text-sm font-bold text-[#24436B]">
            {initials}
        </div>
    );
};

// ROLE BADGE
const RoleBadge = ({ role }) => {

    const styles = {
        Admin: "bg-violet-50 text-violet-700 border-violet-100",
        User: "bg-blue-50 text-blue-700 border-blue-100",
        Viewer: "bg-amber-50 text-amber-700 border-amber-100"
    };

    return (
        <span className={`inline-flex rounded-lg border px-3 py-1.5 text-xs font-semibold ${styles[role] || styles.User}`}>
            {role}
        </span>
    );
};

// STATUS BADGE
const StatusBadge = ({ status }) => {

    const active = Number(status) === 1;

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
            active
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-600"
        }`}>
            <span className={`h-1.5 w-1.5 rounded-full ${
                active ? "bg-emerald-500" : "bg-red-500"
            }`} />

            {active ? "Active" : "Inactive"}
        </span>
    );
};

// ACTION BUTTON
const ActionButton = ({ icon, title, onClick, danger = false }) => (

    <button
        type="button"
        onClick={onClick}
        title={title}
        className={`rounded-lg p-2 transition ${
            danger
                ? "text-red-400 hover:bg-red-50 hover:text-red-600"
                : "text-slate-400 hover:bg-blue-50 hover:text-blue-700"
        }`}
    >
        {icon}
    </button>
);

// MAIN COMPONENT
const UserTable = ({
    users = [],
    loading = false,
    currentPage = 1,
    totalPages = 1,
    pageSize = 10,
    totalRecords = 0,
    onView,
    onEdit,
    onDelete,
    onPageChange,
    onPageSizeChange
}) => {

    const formatDate = (date) => {

        if (!date) return "-";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "-";

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const startRecord = totalRecords === 0
        ? 0
        : (currentPage - 1) * pageSize + 1;

    const endRecord = Math.min(
        currentPage * pageSize,
        totalRecords
    );

    return (

        <div className="w-full min-w-0 overflow-hidden">

            {/* DESKTOP TABLE */}

            <div className="hidden w-full overflow-x-auto md:block">

                <table className="w-full min-w-[850px] text-left">

                    <thead className="bg-slate-50">

                        <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-500">

                            <th className="px-5 py-4">User Information</th>

                            <th className="px-5 py-4">Contact Details</th>

                            <th className="px-5 py-4">Role</th>

                            <th className="px-5 py-4">Status</th>

                            <th className="px-5 py-4">Created Date</th>

                            <th className="px-5 py-4 text-right">Actions</th>

                        </tr>

                    </thead>

                    <tbody className="divide-y divide-slate-100">

                        {loading ? (

                            <tr>
                                <td colSpan="6" className="py-16 text-center text-sm text-slate-400">
                                    Loading users...
                                </td>
                            </tr>

                        ) : users.length === 0 ? (

                            <tr>
                                <td colSpan="6" className="py-16 text-center">

                                    <FiUsers className="mx-auto mb-3 text-3xl text-slate-300" />

                                    <p className="font-semibold text-slate-600">
                                        No users found
                                    </p>

                                    <p className="mt-1 text-sm text-slate-400">
                                        Try changing your search or filters.
                                    </p>

                                </td>
                            </tr>

                        ) : (

                            users.map(user => (

                                <tr
                                    key={user.id}
                                    className="transition hover:bg-slate-50/80"
                                >

                                    <td className="px-5 py-4">

                                        <div className="flex items-center gap-3">

                                            <Avatar name={user.full_name} />

                                            <div className="min-w-0">

                                                <p className="font-semibold text-slate-800">
                                                    {user.full_name}
                                                </p>

                                                <p className="text-xs text-slate-400">
                                                    @{user.username}
                                                </p>

                                            </div>

                                        </div>

                                    </td>

                                    <td className="px-5 py-4">

                                        <p className="flex items-center gap-2 text-sm text-slate-600">
                                            <FiMail className="shrink-0 text-slate-400" />
                                            {user.email || "-"}
                                        </p>

                                        <p className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                                            <FiPhone className="shrink-0" />
                                            {user.mobile || "-"}
                                        </p>

                                    </td>

                                    <td className="px-5 py-4">
                                        <RoleBadge role={user.role} />
                                    </td>

                                    <td className="px-5 py-4">
                                        <StatusBadge status={user.status} />
                                    </td>

                                    <td className="px-5 py-4 text-sm text-slate-500">
                                        {formatDate(user.created_at)}
                                    </td>

                                    <td className="px-5 py-4">

                                        <div className="flex items-center justify-end gap-1">

                                            <ActionButton
                                                icon={<FiEye size={16} />}
                                                title="View User"
                                                onClick={() => onView?.(user)}
                                            />

                                            <ActionButton
                                                icon={<FiEdit2 size={16} />}
                                                title="Edit User"
                                                onClick={() => onEdit?.(user)}
                                            />

                                            <ActionButton
                                                icon={<FiTrash2 size={16} />}
                                                title="Delete User"
                                                danger
                                                onClick={() => onDelete?.(user)}
                                            />

                                        </div>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>


            {/* MOBILE CARDS */}

            <div className="space-y-3 p-3 md:hidden">

                {loading ? (

                    <div className="py-12 text-center text-sm text-slate-400">
                        Loading users...
                    </div>

                ) : users.length === 0 ? (

                    <div className="py-12 text-center">

                        <FiUsers className="mx-auto mb-3 text-3xl text-slate-300" />

                        <p className="font-semibold text-slate-600">
                            No users found
                        </p>

                        <p className="mt-1 text-sm text-slate-400">
                            Try changing your search or filters.
                        </p>

                    </div>

                ) : (

                    users.map(user => (

                        <div
                            key={user.id}
                            className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-slate-300"
                        >

                            {/* USER HEADER */}

                            <div className="flex items-center justify-between gap-3">

                                <div className="flex min-w-0 items-center gap-3">

                                    <Avatar name={user.full_name} />

                                    <div className="min-w-0">

                                        <h3 className="truncate font-semibold text-slate-800">
                                            {user.full_name}
                                        </h3>

                                        <p className="truncate text-xs text-slate-400">
                                            @{user.username}
                                        </p>

                                    </div>

                                </div>

                                <StatusBadge status={user.status} />

                            </div>


                            {/* CONTACT DETAILS */}

                            <div className="mt-4 space-y-2 border-t border-slate-100 pt-3">

                                <p className="flex min-w-0 items-center gap-2 text-sm text-slate-600">

                                    <FiMail className="shrink-0 text-slate-400" />

                                    <span className="truncate">
                                        {user.email || "-"}
                                    </span>

                                </p>

                                <p className="flex items-center gap-2 text-sm text-slate-600">

                                    <FiPhone className="shrink-0 text-slate-400" />

                                    {user.mobile || "-"}

                                </p>

                                <p className="flex items-center gap-2 text-xs text-slate-400">

                                    <FiCalendar className="shrink-0" />

                                    {formatDate(user.created_at)}

                                </p>

                            </div>


                            {/* ROLE AND ACTIONS */}

                            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">

                                <RoleBadge role={user.role} />

                                <div className="flex items-center gap-1">

                                    <ActionButton
                                        icon={<FiEye size={16} />}
                                        title="View"
                                        onClick={() => onView?.(user)}
                                    />

                                    <ActionButton
                                        icon={<FiEdit2 size={16} />}
                                        title="Edit"
                                        onClick={() => onEdit?.(user)}
                                    />

                                    <ActionButton
                                        icon={<FiTrash2 size={16} />}
                                        title="Delete"
                                        danger
                                        onClick={() => onDelete?.(user)}
                                    />

                                </div>

                            </div>

                        </div>

                    ))

                )}

            </div>


            {/* PAGINATION */}

            <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">

                    <span>Rows per page</span>

                    <select
                        value={pageSize}
                        onChange={(e) => onPageSizeChange?.(Number(e.target.value))}
                        className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 outline-none focus:border-[#36577F]"
                    >

                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={25}>25</option>
                        <option value={50}>50</option>

                    </select>

                    <span>
                        Showing {startRecord} - {endRecord} of {totalRecords}
                    </span>

                </div>


                <div className="flex items-center justify-between gap-3 sm:justify-end">

                    <button
                        type="button"
                        disabled={currentPage <= 1 || loading}
                        onClick={() => onPageChange?.(currentPage - 1)}
                        className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                        <FiChevronLeft />
                    </button>

                    <span className="text-xs font-semibold text-slate-600">
                        Page {currentPage} of {totalPages}
                    </span>

                    <button
                        type="button"
                        disabled={currentPage >= totalPages || loading}
                        onClick={() => onPageChange?.(currentPage + 1)}
                        className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                        <FiChevronRight />
                    </button>

                </div>

            </div>

        </div>

    );

};

export default UserTable;
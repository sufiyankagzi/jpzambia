import React from "react";
import {
    FiX,
    FiUser,
    FiMail,
    FiPhone,
    FiShield,
    FiCalendar,
    FiClock,
    FiActivity,
    FiHash
} from "react-icons/fi";

const UserView = ({ isOpen, user, onClose }) => {
    if (!isOpen || !user) return null;

    const getInitials = (name = "") =>
        name
            .split(" ")
            .filter(Boolean)
            .map((word) => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

    const formatDate = (date) => {
        if (!date) return "Not available";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "Not available";

        return parsedDate.toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    const isActive =
        String(user.status).toLowerCase() === "active" ||
        String(user.status) === "1";

    const details = [
        {
            label: "User ID",
            value: user.id || "—",
            icon: FiHash
        },
        {
            label: "Username",
            value: user.username || "—",
            icon: FiUser
        },
        {
            label: "Email Address",
            value: user.email || "Not provided",
            icon: FiMail
        },
        {
            label: "Mobile Number",
            value: user.mobile || "Not provided",
            icon: FiPhone
        },
        {
            label: "User Role",
            value: user.role || "User",
            icon: FiShield
        }
    ];

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-5"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

                {/* Header */}
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
                    <div>
                        <h2 className="text-lg font-semibold text-slate-800">
                            User Details
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Account information and activity
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                    >
                        <FiX size={20} />
                    </button>
                </div>

                <div className="p-5 sm:p-7">

                    {/* Profile Card */}
                    <div className="flex flex-col items-center rounded-2xl border border-slate-100 bg-slate-50/70 px-4 py-6 text-center sm:flex-row sm:gap-5 sm:text-left">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-bold text-white shadow-lg shadow-indigo-600/20">
                            {getInitials(user.full_name)}
                        </div>

                        <div className="mt-3 min-w-0 flex-1 sm:mt-0">
                            <h3 className="break-words text-lg font-semibold text-slate-800">
                                {user.full_name || "Unnamed User"}
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                                @{user.username || "unknown"}
                            </p>

                            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                                <span className="rounded-lg bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                                    {user.role || "User"}
                                </span>

                                <span
                                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold ${
                                        isActive
                                            ? "bg-emerald-50 text-emerald-700"
                                            : "bg-red-50 text-red-600"
                                    }`}
                                >
                                    <span
                                        className={`h-1.5 w-1.5 rounded-full ${
                                            isActive ? "bg-emerald-500" : "bg-red-500"
                                        }`}
                                    />
                                    {isActive ? "Active" : "Inactive"}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Account Information */}
                    <div className="mt-7">
                        <h4 className="mb-4 text-sm font-semibold text-slate-800">
                            Account Information
                        </h4>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {details.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.label}
                                        className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 p-3.5"
                                    >
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                                            <Icon size={17} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-xs text-slate-400">
                                                {item.label}
                                            </p>

                                            <p className="mt-1 break-all text-sm font-medium text-slate-700">
                                                {item.value}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Activity Information */}
                    <div className="mt-7">
                        <h4 className="mb-4 text-sm font-semibold text-slate-800">
                            Activity Information
                        </h4>

                        <div className="space-y-3">

                            <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-3.5">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                    <FiCalendar size={17} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs text-slate-400">
                                        Account Created
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-slate-700">
                                        {formatDate(user.created_at)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-3.5">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                                    <FiClock size={17} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs text-slate-400">
                                        Last Updated
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-slate-700">
                                        {formatDate(user.updated_at)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-3.5">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                                    <FiActivity size={17} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs text-slate-400">
                                        Last Login
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-slate-700">
                                        {formatDate(user.last_login)}
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-7 border-t border-slate-100 pt-5">
                        <button
                            type="button"
                            onClick={onClose}
                            className="h-11 w-full rounded-xl bg-slate-900 text-sm font-semibold text-white transition hover:bg-slate-800"
                        >
                            Close
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default UserView;
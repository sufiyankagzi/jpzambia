import React from "react";
import {
    FiUser,
    FiShield,
    FiCheckCircle,
    FiXCircle,
    FiEdit2,
    FiTrash2,
    FiEye
} from "react-icons/fi";

// USER AVATAR
export const UserAvatar = ({ name, size = "md" }) => {

    const initials = (name || "User")
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word.charAt(0).toUpperCase())
        .join("");

    const sizes = {
        sm: "w-9 h-9 text-xs",
        md: "w-11 h-11 text-sm",
        lg: "w-14 h-14 text-lg"
    };

    return (
        <div className={`${sizes[size] || sizes.md} rounded-xl bg-gradient-to-br from-slate-800 to-slate-600 text-white flex items-center justify-center font-bold shrink-0 shadow-sm`}>
            {initials || <FiUser />}
        </div>
    );
};


// STATUS BADGE
export const StatusBadge = ({ status }) => {

    const active = Number(status) === 1;

    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
            active
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-600"
        }`}>
            {active ? <FiCheckCircle size={13} /> : <FiXCircle size={13} />}
            {active ? "Active" : "Inactive"}
        </span>
    );
};


// ROLE BADGE
export const RoleBadge = ({ role }) => {

    const styles = {
        Admin: "bg-purple-50 text-purple-700",
        User: "bg-blue-50 text-blue-700",
        Viewer: "bg-amber-50 text-amber-700"
    };

    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${styles[role] || "bg-slate-100 text-slate-600"}`}>
            <FiShield size={12} />
            {role || "User"}
        </span>
    );
};


// ACTION BUTTON
export const ActionButton = ({
    icon,
    title,
    onClick,
    danger = false,
    disabled = false
}) => {

    return (
        <button
            type="button"
            title={title}
            onClick={onClick}
            disabled={disabled}
            className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                danger
                    ? "text-red-500 hover:bg-red-50"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            }`}
        >
            {icon}
        </button>
    );
};


// USER ACTIONS
export const UserActions = ({
    onView,
    onEdit,
    onDelete
}) => {

    return (
        <div className="flex items-center gap-1">

            <ActionButton
                icon={<FiEye size={16} />}
                title="View User"
                onClick={onView}
            />

            <ActionButton
                icon={<FiEdit2 size={16} />}
                title="Edit User"
                onClick={onEdit}
            />

            <ActionButton
                icon={<FiTrash2 size={16} />}
                title="Delete User"
                danger
                onClick={onDelete}
            />

        </div>
    );
};
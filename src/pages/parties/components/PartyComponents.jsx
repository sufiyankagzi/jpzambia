
import React from "react";

import {
    FiBriefcase,
    FiCheckCircle,
    FiXCircle,
    FiEdit2,
    FiTrash2,
    FiEye
} from "react-icons/fi";


// PARTY AVATAR
export const PartyAvatar = ({ name, size = "md" }) => {

    const initials = (name || "Party")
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
        <div className={`
            ${sizes[size] || sizes.md}
            rounded-xl
            bg-gradient-to-br from-[#10253E] to-[#1B3858]
            border border-[#C5A779]/40
            text-[#E5D1A9]
            flex items-center justify-center
            font-bold shrink-0
            shadow-sm shadow-[#10253E]/15
        `}>
            {initials || <FiBriefcase />}
        </div>
    );
};


// STATUS BADGE
export const StatusBadge = ({ status }) => {

    const active = ["1", "active"].includes(
    String(status).trim().toLowerCase()
);

    return (
        <span className={`
            inline-flex items-center gap-1.5
            px-3 py-1.5
            rounded-full
            text-xs font-semibold
            border
            ${
                active
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-[#FBF3F1] text-[#B45345] border-[#E7D5D0]"
            }
        `}>

            {active
                ? <FiCheckCircle size={13} />
                : <FiXCircle size={13} />
            }

            {active ? "Active" : "Inactive"}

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
            className={`
                w-9 h-9
                flex items-center justify-center
                rounded-lg
                border border-transparent
                transition-all duration-200
                disabled:opacity-40
                disabled:cursor-not-allowed
                ${
                    danger
                        ? `
                            text-[#B45345]
                            hover:bg-[#FBF3F1]
                            hover:border-[#E7D5D0]
                        `
                        : `
                            text-[#687789]
                            hover:bg-[#F2ECE1]
                            hover:text-[#10253E]
                            hover:border-[#E7DCC9]
                        `
                }
            `}
        >
            {icon}
        </button>
    );
};


// PARTY ACTIONS
export const PartyActions = ({
    onView,
    onEdit,
    onDelete
}) => {

    return (
        <div className="flex items-center gap-1">

            {/* VIEW */}

            <ActionButton
                icon={<FiEye size={16} />}
                title="View Party"
                onClick={onView}
            />

            {/* EDIT */}

            <ActionButton
                icon={<FiEdit2 size={16} />}
                title="Edit Party"
                onClick={onEdit}
            />

            {/* DELETE */}

            <ActionButton
                icon={<FiTrash2 size={16} />}
                title="Delete Party"
                danger
                onClick={onDelete}
            />

        </div>
    );
};


import React from "react";

import {
    FiX,
    FiUser,
    FiPhone,
    FiMail,
    FiMapPin,
    FiGlobe,
    FiDollarSign,
    FiUserCheck,
    FiCheckCircle,
    FiShield,
    FiSave
} from "react-icons/fi";

const PartyView = ({
    isOpen,
    party,
    onClose
}) => {

    if (!isOpen || !party) return null;

    const isActive = ["1", "active"].includes(
        String(party.status).trim().toLowerCase()
    );

    const formatAmount = (amount) => {
        return Number(amount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    // SAME LABEL STYLE AS PARTY FORM

    const labelClass = `
        block text-[11px] font-bold
        uppercase tracking-wide
        text-[#43556A] mb-1.5
    `;

    // SAME INPUT STYLE AS PARTY FORM

    const detailClass = `
        w-full min-h-10 px-3.5 py-2.5 rounded-lg border
        border-[#E7E0D5] bg-[#FAF8F4]
        text-[13px] text-[#10253E]
        font-medium
        break-words
        [overflow-wrap:anywhere]
    `;

    // SECTION HEADING

    const SectionHeading = ({ icon: Icon, title, subtitle }) => (

        <div className="flex items-center gap-3 mb-4">

            <div className="
                w-9 h-9 rounded-xl
                bg-[#F2ECE1]
                border border-[#E7DCC9]
                flex items-center justify-center
                text-[#A88D62] shrink-0
            ">
                <Icon size={17} />
            </div>

            <div>
                <h3 className="text-sm font-bold text-[#10253E]">
                    {title}
                </h3>

                <p className="text-[10px] text-[#8A8070] mt-0.5">
                    {subtitle}
                </p>
            </div>

        </div>
    );

    // DETAIL FIELD

    const DetailField = ({ label, icon: Icon, value }) => (

        <div className="min-w-0">

            <label className={labelClass}>
                {label}
            </label>

            <div className="relative">

                {Icon && (
                    <Icon className="
                        absolute left-3 top-1/2
                        -translate-y-1/2
                        text-[#A88D62]
                    " size={15} />
                )}

                <div className={`
                    ${detailClass}
                    ${Icon ? "pl-9" : ""}
                `}>
                    {value !== null && value !== undefined && String(value).trim() !== ""
                        ? value
                        : "—"}
                </div>

            </div>

        </div>
    );

    return (

        <div className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            p-3 sm:p-5
        ">

            {/* BACKDROP */}

            <div
                className="
                    absolute inset-0
                    bg-[#10253E]/75
                    backdrop-blur-sm
                "
                onClick={onClose}
            />

            {/* MODAL */}

            <div className="
                relative w-full max-w-4xl
                max-h-[96vh]
                bg-[#FFFEFC]
                rounded-2xl
                shadow-2xl
                overflow-hidden
                flex flex-col
                border border-[#E7E0D5]
            ">

                {/* GOLD TOP LINE */}

                <div className="
                    h-1 w-full shrink-0
                    bg-gradient-to-r
                    from-[#A88D62]
                    via-[#E5D1A9]
                    to-[#A88D62]
                " />

                {/* HEADER - SAME AS PARTY FORM */}

                <div className="
                    px-5 sm:px-7 py-4
                    bg-[#10253E]
                    flex items-center justify-between
                    shrink-0
                ">

                    <div className="flex items-center gap-3">

                        <div className="
                            w-11 h-11 rounded-xl
                            bg-[#C5A779]/15
                            border border-[#C5A779]/30
                            flex items-center justify-center
                            text-[#E5D1A9]
                        ">
                            <FiUser size={21} />
                        </div>

                        <div>

                            <h2 className="
                                text-lg sm:text-xl
                                font-bold text-white
                                tracking-wide
                            ">
                                Party Details
                            </h2>

                            <p className="
                                text-[11px]
                                text-[#C8D1DC]
                                mt-1
                            ">
                                View party details.
                            </p>

                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="
                            w-9 h-9 rounded-lg
                            border border-white/10
                            text-white/80
                            hover:bg-white/10
                            hover:text-[#E5D1A9]
                            flex items-center justify-center
                            transition-all
                        "
                    >
                        <FiX size={20} />
                    </button>

                </div>

                {/* CONTENT */}

                <div className="
                    flex-1 min-h-0
                    overflow-y-auto
                    p-4 sm:p-5
                ">

                    <div className="
                        grid grid-cols-1
                        md:grid-cols-12
                        gap-5
                    ">

                        {/* LEFT COLUMN */}

                        <div className="
                            md:col-span-7
                            bg-white
                            border border-[#E7E0D5]
                            rounded-xl
                            p-4 sm:p-5
                        ">

                            <SectionHeading
                                icon={FiUserCheck}
                                title="Party Information"
                                subtitle="Basic party and contact details"
                            />

                            <div className="space-y-3.5">

                                {/* PARTY NAME */}

                                <DetailField
                                    label="Party Name"
                                    icon={FiUser}
                                    value={party.party_name}
                                />

                                {/* CONTACT + MOBILE */}

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                                    <DetailField
                                        label="Contact Person"
                                        value={party.contact_person}
                                    />

                                    <DetailField
                                        label="Mobile Number"
                                        icon={FiPhone}
                                        value={party.mobile}
                                    />

                                </div>

                                {/* EMAIL */}

                                <DetailField
                                    label="Email Address"
                                    icon={FiMail}
                                    value={party.email}
                                />

                                {/* ADDRESS */}

                                <div>

                                    <label className={labelClass}>
                                        Address
                                    </label>

                                    <div className="relative">

                                        <FiMapPin className="
                                            absolute left-3 top-3
                                            text-[#A88D62]
                                        " />

                                        <div className="
                                            w-full min-h-[75px]
                                            p-3 pl-9
                                            rounded-lg
                                            border border-[#E7E0D5]
                                            bg-[#FAF8F4]
                                            text-[13px] text-[#10253E]
                                            font-medium leading-6
                                            whitespace-pre-wrap
                                            break-words
                                            [overflow-wrap:anywhere]
                                        ">
                                            {party.address?.trim() || "Address not available"}
                                        </div>

                                    </div>

                                </div>

                                {/* CITY + COUNTRY */}

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                                    <DetailField
                                        label="City"
                                        icon={FiGlobe}
                                        value={party.city}
                                    />

                                    <DetailField
                                        label="Country"
                                        icon={FiGlobe}
                                        value={party.country}
                                    />

                                </div>

                            </div>

                        </div>

                        {/* RIGHT COLUMN */}

                        <div className="
                            md:col-span-5
                            flex flex-col gap-5
                        ">

                            {/* FINANCIAL INFORMATION */}

                            <div className="
                                bg-white
                                border border-[#E7E0D5]
                                rounded-xl
                                p-4 sm:p-5
                            ">

                                <SectionHeading
                                    icon={FiDollarSign}
                                    title="Financial Information"
                                    subtitle="Opening balance configuration"
                                />

                                <div className="space-y-4">

                                    {/* OPENING BALANCE */}

                                    <div>

                                        <label className={labelClass}>
                                            Opening Balance
                                        </label>

                                        <div className="relative">

                                            <span className="
                                                absolute left-3 top-1/2
                                                -translate-y-1/2
                                                text-[#A88D62]
                                                font-bold text-sm
                                            ">
                                                $
                                            </span>

                                            <div className={`
                                                ${detailClass} pl-8
                                                flex items-center
                                            `}>
                                                {formatAmount(party.opening_balance)}
                                            </div>

                                        </div>

                                    </div>

                                    {/* BALANCE TYPE */}

                                    <div>

                                        <label className={labelClass}>
                                            Balance Type
                                        </label>

                                        <div className="grid grid-cols-2 gap-2">

                                            {["Debit", "Credit"].map(type => {

                                                const selected =
                                                    String(party.opening_balance_type).toLowerCase() === type.toLowerCase();

                                                return (

                                                    <div
                                                        key={type}
                                                        className={`
                                                            h-10 rounded-lg
                                                            text-xs font-bold
                                                            border
                                                            flex items-center justify-center
                                                            ${
                                                                selected
                                                                    ? type === "Debit"
                                                                        ? "bg-[#10253E] border-[#10253E] text-white shadow-sm"
                                                                        : "bg-[#A88D62] border-[#A88D62] text-white shadow-sm"
                                                                    : "bg-[#FAF8F4] border-[#E7E0D5] text-[#8A8070]"
                                                            }
                                                        `}
                                                    >
                                                        {type}
                                                    </div>

                                                );

                                            })}

                                        </div>

                                    </div>

                                </div>

                            </div>

                            {/* PARTY STATUS */}

                            <div className="
                                bg-white
                                border border-[#E7E0D5]
                                rounded-xl
                                p-4 sm:p-5
                            ">

                                <SectionHeading
                                    icon={FiShield}
                                    title="Party Status"
                                    subtitle="Control party account availability"
                                />

                                <div className="space-y-2">

                                    {["Active", "Inactive"].map(status => {

                                        const selected =
                                            (status === "Active" && isActive) ||
                                            (status === "Inactive" && !isActive);

                                        return (

                                            <div
                                                key={status}
                                                className={`
                                                    w-full flex items-center
                                                    justify-between
                                                    px-3.5 py-3
                                                    rounded-lg border
                                                    ${
                                                        selected
                                                            ? status === "Active"
                                                                ? "bg-emerald-50 border-emerald-300"
                                                                : "bg-rose-50 border-rose-300"
                                                            : "bg-[#FAF8F4] border-[#E7E0D5]"
                                                    }
                                                `}
                                            >

                                                <div className="flex items-center gap-3">

                                                    <span className={`
                                                        w-2.5 h-2.5 rounded-full
                                                        ${status === "Active"
                                                            ? "bg-emerald-500"
                                                            : "bg-rose-500"}
                                                    `} />

                                                    <span className={`
                                                        text-xs font-bold
                                                        ${status === "Active"
                                                            ? "text-emerald-700"
                                                            : "text-rose-700"}
                                                    `}>
                                                        {status}
                                                    </span>

                                                </div>

                                                {selected && (
                                                    <FiCheckCircle
                                                        size={17}
                                                        className={
                                                            status === "Active"
                                                                ? "text-emerald-600"
                                                                : "text-rose-600"
                                                        }
                                                    />
                                                )}

                                            </div>

                                        );

                                    })}

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* FOOTER - SAME AS PARTY FORM */}

                <div className="
                    shrink-0
                    px-4 sm:px-6 py-3
                    bg-[#FAF8F4]
                    border-t border-[#E7E0D5]
                    flex items-center justify-between
                    gap-3
                ">

                    <p className="
                        hidden sm:block
                        text-[10px] text-[#8A8070]
                    ">
                        Party Master / View Details
                    </p>

                    <div className="flex items-center gap-2 ml-auto">

                        <button
                            type="button"
                            onClick={onClose}
                            className="
                                h-10 px-5 rounded-lg
                                border border-[#10253E]
                                bg-[#10253E]
                                hover:bg-[#1B3858]
                                text-[#ffff]
                                text-xs font-bold
                                hover:border-[#C5A779]
                                transition-all
                            "
                        >
                            Close
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default PartyView;

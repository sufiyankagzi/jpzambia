import React from "react";
import {
    FiX,
    FiUser,
    FiPhone,
    FiMail,
    FiMapPin,
    FiGlobe,
    FiCreditCard,
    FiHash,
    FiUserCheck,
    FiCalendar
} from "react-icons/fi";

const PartyView = ({ isOpen, party, onClose }) => {

    if (!isOpen || !party) return null;

    const details = [
        {
            label: "Party Code",
            value: party.party_code || "-",
            icon: <FiHash />
        },
        {
            label: "Party Name",
            value: party.party_name || "-",
            icon: <FiUser />
        },
        {
            label: "Contact Person",
            value: party.contact_person || "-",
            icon: <FiUserCheck />
        },
        {
            label: "Mobile Number",
            value: party.mobile || "-",
            icon: <FiPhone />
        },
        {
            label: "Email Address",
            value: party.email || "-",
            icon: <FiMail />
        },
        {
            label: "City",
            value: party.city || "-",
            icon: <FiMapPin />
        },
        {
            label: "Country",
            value: party.country || "-",
            icon: <FiGlobe />
        },
        {
            label: "Opening Balance",
            value: `${party.opening_balance_type || "Debit"} ${Number(party.opening_balance || 0).toLocaleString("en-IN")}`,
            icon: <FiCreditCard />
        }
    ];

    const isActive =
        party.status === 1 ||
        party.status === "1" ||
        String(party.status).toLowerCase() === "active";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">

            <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">

                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-5">

                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Party Details
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Complete information about this party
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-200 hover:text-slate-800"
                    >
                        <FiX size={21} />
                    </button>

                </div>

                {/* Party Summary */}
                <div className="border-b border-slate-200 px-6 py-5">

                    <div className="flex items-center gap-4">

                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-800 text-2xl font-bold text-white">
                            {party.party_name?.charAt(0)?.toUpperCase() || "P"}
                        </div>

                        <div className="min-w-0 flex-1">

                            <h3 className="truncate text-lg font-bold text-slate-800">
                                {party.party_name || "-"}
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                                {party.party_code || "Party"}
                            </p>

                        </div>

                        <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                isActive
                                    ? "bg-emerald-100 text-emerald-700"
                                    : "bg-red-100 text-red-700"
                            }`}
                        >
                            {isActive ? "Active" : "Inactive"}
                        </span>

                    </div>

                </div>

                {/* Details */}
                <div className="grid grid-cols-1 gap-4 px-6 py-6 sm:grid-cols-2">

                    {details.map((item, index) => (
                        <div
                            key={index}
                            className="rounded-xl border border-slate-200 bg-white p-4"
                        >

                            <div className="mb-2 flex items-center gap-2 text-slate-400">

                                <span className="text-base">
                                    {item.icon}
                                </span>

                                <span className="text-xs font-semibold uppercase tracking-wide">
                                    {item.label}
                                </span>

                            </div>

                            <p className="break-words text-sm font-semibold text-slate-800">
                                {item.value}
                            </p>

                        </div>
                    ))}

                    {/* Address */}
                    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:col-span-2">

                        <div className="mb-2 flex items-center gap-2 text-slate-400">

                            <FiMapPin />

                            <span className="text-xs font-semibold uppercase tracking-wide">
                                Full Address
                            </span>

                        </div>

                        <p className="whitespace-pre-wrap text-sm font-semibold text-slate-800">
                            {party.address || "-"}
                        </p>

                    </div>

                </div>

                {/* Footer */}
                <div className="flex justify-end border-t border-slate-200 bg-slate-50 px-6 py-4">

                    <button
                        onClick={onClose}
                        className="rounded-lg bg-slate-800 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
                    >
                        Close
                    </button>

                </div>

            </div>

        </div>
    );
};

export default PartyView;
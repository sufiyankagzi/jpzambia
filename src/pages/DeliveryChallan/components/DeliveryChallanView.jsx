
import React from "react";

import {
    FiX,
    FiFileText,
    FiCalendar,
    FiUser,
    FiPhone,
    FiMapPin,
    FiDollarSign,
    FiPaperclip,
    FiDownload,
    FiMessageSquare
} from "react-icons/fi";

import { getAttachmentUrl } from "../../../services/deliveryChallanService";

const DeliveryChallanView = ({
    isOpen,
    onClose,
    challan
}) => {

    if (!isOpen || !challan) return null;


    const formatDate = (date) => {

        if (!date) return "-";

        const value = String(date).slice(0, 10);
        const parts = value.split("-");

        if (parts.length !== 3) return value;

        return `${parts[2]}-${parts[1]}-${parts[0]}`;

    };


    const formatAmount = (amount) => {

        return Number(amount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    };


    const detailCard = `
        bg-[#FCFAF6]
        border border-[#E7E0D5]
        rounded-xl p-4
    `;


    const labelClass = "text-xs font-semibold text-[#968C7D] mb-1.5";

    const valueClass = "text-sm font-bold text-[#10253E] break-words";


    return (

        <div className="fixed inset-0 z-[100] bg-[#10253E]/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">

            <div className="w-full max-w-3xl max-h-[95vh] overflow-y-auto bg-[#FFFEFC] rounded-2xl shadow-2xl">

                {/* HEADER */}

                <div className="sticky top-0 z-10 bg-[#10253E] px-5 py-4 flex items-center justify-between">

                    <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                            <FiFileText className="text-[#E5D1A9]" size={20} />
                        </div>

                        <div>

                            <h2 className="text-lg font-bold text-white">
                                Delivery Challan Details
                            </h2>

                            <p className="text-xs text-[#E5D1A9]">
                                Challan No. {challan.challanno}
                            </p>

                        </div>

                    </div>


                    <button
                        type="button"
                        onClick={onClose}
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-white hover:bg-white/10 transition"
                    >
                        <FiX size={20} />
                    </button>

                </div>


                <div className="p-5 sm:p-6 space-y-6">

                    {/* CHALLAN SUMMARY */}

                    <div>

                        <h3 className="text-sm font-bold text-[#10253E] mb-3">
                            Challan Information
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <div className={detailCard}>

                                <p className={labelClass}>
                                    Challan Number
                                </p>

                                <div className="flex items-center gap-2">
                                    <FiFileText className="text-[#A88D62]" size={17} />

                                    <p className={valueClass}>
                                        {challan.challanno || "-"}
                                    </p>
                                </div>

                            </div>


                            <div className={detailCard}>

                                <p className={labelClass}>
                                    Challan Date
                                </p>

                                <div className="flex items-center gap-2">
                                    <FiCalendar className="text-[#A88D62]" size={17} />

                                    <p className={valueClass}>
                                        {formatDate(challan.challandate)}
                                    </p>
                                </div>

                            </div>


                            <div className={`${detailCard} sm:col-span-2`}>

                                <p className={labelClass}>
                                    Challan Amount
                                </p>

                                <div className="flex items-center gap-2">

                                    <FiDollarSign className="text-[#A88D62]" size={20} />

                                    <p className="text-2xl font-bold text-[#10253E]">
                                        {formatAmount(challan.amount)}
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* PARTY DETAILS */}

                    <div>

                        <h3 className="text-sm font-bold text-[#10253E] mb-3">
                            Party Information
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <div className={detailCard}>

                                <p className={labelClass}>
                                    Party Name
                                </p>

                                <div className="flex items-center gap-2">

                                    <FiUser className="text-[#A88D62]" size={17} />

                                    <p className={valueClass}>
                                        {challan.party_name || "-"}
                                    </p>

                                </div>

                            </div>


                            <div className={detailCard}>

                                <p className={labelClass}>
                                    Mobile Number
                                </p>

                                <div className="flex items-center gap-2">

                                    <FiPhone className="text-[#A88D62]" size={17} />

                                    <p className={valueClass}>
                                        {challan.mobile || "-"}
                                    </p>

                                </div>

                            </div>


                            <div className={`${detailCard} sm:col-span-2`}>

                                <p className={labelClass}>
                                    Party Address
                                </p>

                                <div className="flex items-start gap-2">

                                    <FiMapPin className="text-[#A88D62] mt-0.5 shrink-0" size={17} />

                                    <p className={valueClass}>
                                        {[
                                            challan.address,
                                            challan.city,
                                            challan.country
                                        ].filter(Boolean).join(", ") || "-"}
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* REMARKS */}

                    <div>

                        <h3 className="text-sm font-bold text-[#10253E] mb-3">
                            Remarks
                        </h3>

                        <div className={detailCard}>

                            <div className="flex items-start gap-2">

                                <FiMessageSquare className="text-[#A88D62] mt-0.5 shrink-0" size={17} />

                                <p className="text-sm text-[#5F584E] leading-6 whitespace-pre-wrap">
                                    {challan.remarks || "No remarks available."}
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* ATTACHMENTS */}

                    <div>

                        <div className="flex items-center justify-between mb-3">

                            <h3 className="text-sm font-bold text-[#10253E]">
                                Attachments
                            </h3>

                            <span className="px-3 py-1 rounded-lg bg-[#F2ECE1] text-[#806B49] text-xs font-bold">
                                {challan.attachments?.length || 0} Files
                            </span>

                        </div>


                        {challan.attachments?.length > 0 ? (

                            <div className="space-y-3">

                                {challan.attachments.map((attachment) => (

                                    <div
                                        key={attachment.id}
                                        className="flex items-center justify-between gap-3 p-4 rounded-xl border border-[#E7E0D5] bg-[#FCFAF6]"
                                    >

                                        <div className="flex items-center gap-3 min-w-0">

                                            <div className="w-10 h-10 rounded-lg bg-[#F2ECE1] flex items-center justify-center shrink-0">

                                                <FiPaperclip
                                                    className="text-[#A88D62]"
                                                    size={18}
                                                />

                                            </div>

                                            <div className="min-w-0">

                                                <p className="text-sm font-semibold text-[#10253E] break-all">
                                                    {attachment.filename}
                                                </p>

                                                <p className="text-xs text-[#968C7D] mt-1">
                                                    {(
                                                        Number(attachment.filesize || 0) / 1024
                                                    ).toFixed(1)} KB
                                                </p>

                                            </div>

                                        </div>


                                        <a
                                            href={getAttachmentUrl(attachment.filepath)}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="h-9 px-3 rounded-lg bg-[#10253E] hover:bg-[#1B3858] text-white text-xs font-semibold flex items-center gap-2 shrink-0 transition"
                                        >

                                            <FiDownload size={14} />

                                            Open

                                        </a>

                                    </div>

                                ))}

                            </div>

                        ) : (

                            <div className="p-7 rounded-xl border border-dashed border-[#DCCBAA] bg-[#FAF7F1] text-center">

                                <FiPaperclip
                                    size={24}
                                    className="mx-auto text-[#A88D62] mb-2"
                                />

                                <p className="text-sm font-semibold text-[#10253E]">
                                    No Attachments
                                </p>

                                <p className="text-xs text-[#968C7D] mt-1">
                                    No files have been uploaded for this challan.
                                </p>

                            </div>

                        )}

                    </div>


                    {/* FOOTER */}

                    <div className="pt-4 border-t border-[#E7E0D5] flex justify-end">

                        <button
                            type="button"
                            onClick={onClose}
                            className="h-11 px-6 rounded-xl bg-[#10253E] hover:bg-[#1B3858] text-white text-sm font-semibold transition"
                        >
                            Close
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default DeliveryChallanView;

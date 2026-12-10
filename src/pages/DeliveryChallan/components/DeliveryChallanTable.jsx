import React, { useState } from "react";

import {
    FiEye,
    FiEdit2,
    FiTrash2,
    FiFileText,
    FiPaperclip,
    FiCalendar,
    FiInbox,
    FiX,
    FiDownload,
    FiImage,
    FiExternalLink
} from "react-icons/fi";

import {
    getDeliveryChallanById,
    getAttachmentUrl
} from "../../../services/deliveryChallanService";


const DeliveryChallanTable = ({
    challans = [],
    loading,
    onView,
    onEdit,
    onDelete
}) => {

    const [showAttachments, setShowAttachments] = useState(false);

    const [selectedAttachments, setSelectedAttachments] = useState([]);

    const [activeAttachment, setActiveAttachment] = useState(null);

    const [attachmentLoading, setAttachmentLoading] = useState(false);

    const [attachmentError, setAttachmentError] = useState("");


    // FORMAT DATE
    const formatDate = (date) => {

        if (!date) return "-";

        const value = String(date).slice(0, 10);

        const parts = value.split("-");

        if (parts.length !== 3) return value;

        return `${parts[2]}-${parts[1]}-${parts[0]}`;
    };


    // FORMAT AMOUNT
    const formatAmount = (amount) => {

        return Number(amount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };


    // OPEN ATTACHMENTS
    const openAttachments = async (challan) => {

        try {

            setShowAttachments(true);

            setAttachmentLoading(true);

            setAttachmentError("");

            setSelectedAttachments([]);

            setActiveAttachment(null);

            const result = await getDeliveryChallanById(challan.id);

            const attachments =
                result?.data?.attachments ||
                result?.attachments ||
                result?.data?.data?.attachments ||
                [];

            setSelectedAttachments(attachments);

            if (attachments.length > 0) {
                setActiveAttachment(attachments[0]);
            }

        } catch (error) {

            console.error("Attachment Error:", error);

            setAttachmentError(
                "Unable to load attachments. Please try again."
            );

        } finally {

            setAttachmentLoading(false);

        }
    };


    // CLOSE ATTACHMENT MODAL
    const closeAttachments = () => {

        setShowAttachments(false);

        setSelectedAttachments([]);

        setActiveAttachment(null);

        setAttachmentError("");

    };


    // GET FILE URL
    const getFileUrl = (file) => {

        return getAttachmentUrl(file?.filepath);

    };


    // CHECK IMAGE
    const isImage = (file) => {

        const type = String(file?.filetype || "").toLowerCase();

        return type.startsWith("image/");

    };


    // CHECK PDF
    const isPDF = (file) => {

        const type = String(file?.filetype || "").toLowerCase();

        return (
            type === "application/pdf" ||
            String(file?.filename || "").toLowerCase().endsWith(".pdf")
        );

    };


    // ACTION BUTTON
    const actionButton = `
        flex h-9 w-9 items-center justify-center
        rounded-lg transition-all duration-200
    `;


    return (

        <>

            {/* MAIN TABLE */}

            <div className="overflow-hidden rounded-2xl border border-[#E7E0D5] bg-[#FFFEFC] shadow-sm">

                {/* TABLE HEADER */}

                <div className="flex items-center justify-between border-b border-[#E7E0D5] px-5 py-4">

                    <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2ECE1]">

                            <FiFileText
                                size={19}
                                className="text-[#A88D62]"
                            />

                        </div>

                        <div>

                            <h3 className="text-base font-bold text-[#10253E]">
                                Delivery Challan List
                            </h3>

                            <p className="text-xs text-[#968C7D]">
                                Manage all delivery challans
                            </p>

                        </div>

                    </div>


                    <span className="rounded-lg bg-[#F2ECE1] px-3 py-1.5 text-xs font-bold text-[#10253E]">

                        {challans.length} Records

                    </span>

                </div>


                {/* TABLE */}

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[950px] text-sm">

                        <thead>

                            <tr className="bg-[#F7F3EC] text-[#817665]">

                                <th className="px-5 py-4 text-left font-bold">
                                    #
                                </th>

                                <th className="px-5 py-4 text-left font-bold">
                                    Challan Details
                                </th>

                                <th className="px-5 py-4 text-left font-bold">
                                    Party Details
                                </th>

                                <th className="px-5 py-4 text-right font-bold">
                                    Amount
                                </th>

                                <th className="px-5 py-4 text-center font-bold">
                                    Attachments
                                </th>

                                <th className="px-5 py-4 text-center font-bold">
                                    Actions
                                </th>

                            </tr>

                        </thead>


                        <tbody className="divide-y divide-[#EEE8DE]">

                            {loading ? (

                                <tr>

                                    <td
                                        colSpan="6"
                                        className="py-16 text-center"
                                    >

                                        <div className="flex flex-col items-center gap-3">

                                            <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#E5D1A9] border-t-[#10253E]" />

                                            <span className="text-sm text-[#8A8070]">
                                                Loading challans...
                                            </span>

                                        </div>

                                    </td>

                                </tr>

                            ) : challans.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="6"
                                        className="py-16 text-center"
                                    >

                                        <div className="flex flex-col items-center gap-3">

                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F2ECE1]">

                                                <FiInbox
                                                    size={25}
                                                    className="text-[#A88D62]"
                                                />

                                            </div>

                                            <div>

                                                <p className="font-bold text-[#10253E]">
                                                    No Challans Found
                                                </p>

                                                <p className="mt-1 text-xs text-[#968C7D]">
                                                    Delivery challans will appear here.
                                                </p>

                                            </div>

                                        </div>

                                    </td>

                                </tr>

                            ) : (

                                challans.map((challan, index) => (

                                    <tr
                                        key={challan.id}
                                        className="transition-colors hover:bg-[#FCFAF6]"
                                    >

                                        {/* SERIAL NUMBER */}

                                        <td className="px-5 py-4 font-medium text-[#8A8070]">
                                            {index + 1}
                                        </td>


                                        {/* CHALLAN DETAILS */}

                                        <td className="px-5 py-4">

                                            <div className="font-bold text-[#10253E]">
                                                {challan.challanno}
                                            </div>

                                            <div className="mt-1 flex items-center gap-1.5 text-xs text-[#968C7D]">

                                                <FiCalendar size={12} />

                                                {formatDate(challan.challandate)}

                                            </div>

                                        </td>


                                        {/* PARTY DETAILS */}

                                        <td className="px-5 py-4">

                                            <div className="font-semibold text-[#10253E]">
                                                {challan.party_name || "-"}
                                            </div>

                                            <div className="mt-1 text-xs text-[#968C7D]">
                                                {challan.mobile || "-"}
                                            </div>

                                        </td>


                                        {/* AMOUNT */}

                                        <td className="px-5 py-4 text-right">

                                            <span className="font-bold text-[#10253E]">
                                                {formatAmount(challan.amount)}
                                            </span>

                                        </td>


                                        {/* ATTACHMENTS */}

                                        <td className="px-5 py-4 text-center">

                                            <button
                                                type="button"
                                                onClick={() => openAttachments(challan)}
                                                title="View Attachments"
                                                className="inline-flex items-center gap-2 rounded-lg border border-[#E7E0D5] bg-[#F2ECE1] px-3 py-2 text-xs font-bold text-[#806B49] transition hover:border-[#C5A779] hover:bg-[#E5D1A9]"
                                            >

                                                <FiPaperclip size={14} />

                                                {Number(challan.attachmentcount || 0)}

                                                <FiEye size={13} />

                                            </button>

                                        </td>


                                        {/* ACTIONS */}

                                        <td className="px-5 py-4">

                                            <div className="flex items-center justify-center gap-2">

                                                <button
                                                    type="button"
                                                    title="View Challan"
                                                    onClick={() => onView(challan)}
                                                    className={`${actionButton} bg-[#EEF3F8] text-[#315777] hover:bg-[#DCE8F2]`}
                                                >
                                                    <FiEye size={16} />
                                                </button>


                                                <button
                                                    type="button"
                                                    title="Edit Challan"
                                                    onClick={() => onEdit(challan)}
                                                    className={`${actionButton} bg-[#F7F0E3] text-[#A88D62] hover:bg-[#EFE2CA]`}
                                                >
                                                    <FiEdit2 size={15} />
                                                </button>


                                                <button
                                                    type="button"
                                                    title="Delete Challan"
                                                    onClick={() => onDelete(challan)}
                                                    className={`${actionButton} bg-[#FCEEEE] text-[#C45D5D] hover:bg-[#F8DDDD]`}
                                                >
                                                    <FiTrash2 size={15} />
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>


                {/* TABLE FOOTER */}

                {!loading && challans.length > 0 && (

                    <div className="flex flex-col justify-between gap-2 border-t border-[#E7E0D5] bg-[#FCFAF6] px-5 py-3 sm:flex-row sm:items-center">

                        <span className="text-xs text-[#8A8070]">
                            Showing {challans.length} records
                        </span>

                        <span className="text-xs font-semibold text-[#A88D62]">
                            Delivery Challan Management
                        </span>

                    </div>

                )}

            </div>


            {/* ATTACHMENT PREVIEW MODAL */}

            {showAttachments && (

                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10253E]/70 p-4 backdrop-blur-sm"
                    onClick={closeAttachments}
                >

                    <div
                        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#E7E0D5] bg-[#FFFEFC] shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* MODAL HEADER */}

                        <div className="flex items-center justify-between border-b border-[#E7E0D5] bg-[#10253E] px-5 py-4">

                            <div className="flex items-center gap-3">

                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#E5D1A9]">

                                    <FiPaperclip size={19} />

                                </div>

                                <div>

                                    <h3 className="font-bold text-white">
                                        Challan Attachments
                                    </h3>

                                    <p className="text-xs text-[#E5D1A9]">
                                        {selectedAttachments.length} Attachments
                                    </p>

                                </div>

                            </div>


                            <button
                                type="button"
                                onClick={closeAttachments}
                                className="flex h-9 w-9 items-center justify-center rounded-lg text-white transition hover:bg-white/10"
                            >

                                <FiX size={20} />

                            </button>

                        </div>


                        {/* MODAL BODY */}

                        <div className="grid min-h-[400px] flex-1 grid-cols-1 overflow-y-auto md:grid-cols-3">

                            {/* ATTACHMENT LIST */}

                            <div className="border-b border-[#E7E0D5] bg-[#FAF8F3] p-4 md:border-b-0 md:border-r">

                                <h4 className="mb-4 text-sm font-bold text-[#10253E]">
                                    Available Files
                                </h4>


                                {attachmentLoading ? (

                                    <div className="flex flex-col items-center py-12">

                                        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#E5D1A9] border-t-[#10253E]" />

                                        <p className="mt-3 text-xs text-[#8A8070]">
                                            Loading attachments...
                                        </p>

                                    </div>

                                ) : attachmentError ? (

                                    <p className="py-10 text-center text-sm text-red-600">
                                        {attachmentError}
                                    </p>

                                ) : selectedAttachments.length === 0 ? (

                                    <div className="py-10 text-center">

                                        <FiInbox
                                            size={30}
                                            className="mx-auto mb-3 text-[#A88D62]"
                                        />

                                        <p className="text-sm font-semibold text-[#10253E]">
                                            No Attachments Found
                                        </p>

                                    </div>

                                ) : (

                                    <div className="space-y-2">

                                        {selectedAttachments.map((file, index) => (

                                            <button
                                                key={file.id || index}
                                                type="button"
                                                onClick={() => setActiveAttachment(file)}
                                                className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                                                    activeAttachment?.id === file.id
                                                        ? "border-[#C5A779] bg-[#F2ECE1]"
                                                        : "border-[#E7E0D5] bg-white hover:bg-[#F7F3EC]"
                                                }`}
                                            >

                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#10253E] text-[#E5D1A9]">

                                                    {isImage(file) ? (
                                                        <FiImage size={18} />
                                                    ) : (
                                                        <FiFileText size={18} />
                                                    )}

                                                </div>


                                                <div className="min-w-0 flex-1">

                                                    <p className="truncate text-xs font-bold text-[#10253E]">
                                                        {file.filename}
                                                    </p>

                                                    <p className="mt-1 text-[10px] text-[#968C7D]">

                                                        {(
                                                            Number(file.filesize || 0) / 1024
                                                        ).toFixed(1)} KB

                                                    </p>

                                                </div>

                                            </button>

                                        ))}

                                    </div>

                                )}

                            </div>


                            {/* FILE PREVIEW */}

                            <div className="flex flex-col bg-[#F7F5F0] p-4 md:col-span-2">

                                <div className="mb-4 flex items-center justify-between gap-3">

                                    <p className="truncate text-sm font-bold text-[#10253E]">

                                        {activeAttachment?.filename || "File Preview"}

                                    </p>


                                    {activeAttachment && (

                                        <a
                                            href={getFileUrl(activeAttachment)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex shrink-0 items-center gap-2 rounded-lg bg-[#10253E] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1B3858]"
                                        >

                                            <FiExternalLink size={14} />

                                            Open / Download

                                        </a>

                                    )}

                                </div>


                                <div className="flex min-h-[350px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-[#E7E0D5] bg-white">

                                    {activeAttachment ? (

                                        isImage(activeAttachment) ? (

                                            <img
                                                src={getFileUrl(activeAttachment)}
                                                alt={activeAttachment.filename}
                                                className="max-h-[65vh] max-w-full object-contain"
                                            />

                                        ) : isPDF(activeAttachment) ? (

                                            <iframe
                                                src={getFileUrl(activeAttachment)}
                                                title={activeAttachment.filename}
                                                className="h-[65vh] w-full"
                                            />

                                        ) : (

                                            <div className="p-6 text-center">

                                                <FiFileText
                                                    size={45}
                                                    className="mx-auto mb-4 text-[#A88D62]"
                                                />

                                                <p className="text-sm font-semibold text-[#10253E]">
                                                    Preview not available
                                                </p>

                                                <p className="mt-2 text-xs text-[#8A8070]">
                                                    Please open or download this file.
                                                </p>

                                            </div>

                                        )

                                    ) : (

                                        <div className="text-center text-sm text-[#968C7D]">

                                            <FiFileText
                                                size={35}
                                                className="mx-auto mb-3"
                                            />

                                            Select an attachment to preview.

                                        </div>

                                    )}

                                </div>

                            </div>

                        </div>


                        {/* MODAL FOOTER */}

                        <div className="flex justify-end border-t border-[#E7E0D5] bg-[#FAF8F3] px-5 py-3">

                            <button
                                type="button"
                                onClick={closeAttachments}
                                className="rounded-lg bg-[#10253E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1B3858]"
                            >
                                Close
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </>

    );

};

export default DeliveryChallanTable;

import React, { useEffect, useState } from "react";

import {
    FiX,
    FiSave,
    FiFileText,
    FiCalendar,
    FiUser,
    FiDollarSign,
    FiPaperclip,
    FiTrash2,
    FiUploadCloud
} from "react-icons/fi";

import { getAttachmentUrl } from "../../../services/deliveryChallanService";

const DeliveryChallanForm = ({
    isOpen,
    onClose,
    onSave,
    parties = [],
    saving = false,
    challan = null
}) => {

    const [formData, setFormData] = useState({
        challanno: "",
        challandate: "",
        partyid: "",
        amount: "",
        remarks: ""
    });

    const [files, setFiles] = useState([]);
    const [error, setError] = useState("");


    useEffect(() => {

        if (!isOpen) return;

        if (challan) {

            setFormData({
                challanno: challan.challanno || "",
                challandate: challan.challandate
                    ? String(challan.challandate).slice(0, 10)
                    : "",
                partyid: challan.partyid || "",
                amount: challan.amount || "",
                remarks: challan.remarks || ""
            });

        } else {

            setFormData({
                challanno: "",
                challandate: new Date().toLocaleDateString("en-CA"),
                partyid: "",
                amount: "",
                remarks: ""
            });

        }

        setFiles([]);
        setError("");

    }, [isOpen, challan]);


    if (!isOpen) return null;


    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setError("");

    };


    const handleFileChange = (e) => {

        const selectedFiles = Array.from(e.target.files || []);

        const allowedTypes = [
            "application/pdf",
            "image/jpeg",
            "image/png",
            "image/bmp"
        ];

        const validFiles = [];

        for (const file of selectedFiles) {

            if (!allowedTypes.includes(file.type)) {
                setError(`${file.name}: Only PDF, JPG, PNG and BMP files are allowed.`);
                continue;
            }

            if (file.size > 10 * 1024 * 1024) {
                setError(`${file.name}: Maximum file size is 10 MB.`);
                continue;
            }

            validFiles.push(file);

        }

        setFiles((prev) => [...prev, ...validFiles]);

        e.target.value = "";

    };


    const removeFile = (index) => {

        setFiles((prev) => prev.filter((_, i) => i !== index));

    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!formData.challanno.trim()) {
            setError("Please enter challan number.");
            return;
        }

        if (!formData.challandate) {
            setError("Please select challan date.");
            return;
        }

        if (!formData.partyid) {
            setError("Please select party.");
            return;
        }

        if (formData.amount === "" || Number(formData.amount) < 0) {
            setError("Please enter a valid amount.");
            return;
        }

        setError("");

        await onSave(formData, files);

    };


    const inputClass = `
        w-full h-11 px-4
        bg-[#FFFEFC]
        border border-[#E7E0D5]
        rounded-xl
        text-sm text-[#10253E]
        outline-none
        focus:border-[#C5A779]
        focus:ring-2 focus:ring-[#C5A779]/20
        transition-all
    `;

    const labelClass = `
        block text-xs font-bold
        text-[#817665] mb-2
    `;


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
                                {challan ? "Update Delivery Challan" : "New Delivery Challan"}
                            </h2>

                            <p className="text-xs text-[#E5D1A9]">
                                Enter delivery challan details
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-white hover:bg-white/10 transition"
                    >
                        <FiX size={20} />
                    </button>

                </div>


                {/* FORM */}

                <form onSubmit={handleSubmit} className="p-5 sm:p-6">

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                        {/* CHALLAN NUMBER */}

                        <div>

                            <label className={labelClass}>
                                Challan Number *
                            </label>

                            <div className="relative">

                                <FiFileText className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A88D62]" />

                                <input
                                    type="text"
                                    name="challanno"
                                    value={formData.challanno}
                                    onChange={handleChange}
                                    placeholder="Enter challan number"
                                    className={`${inputClass} pl-10`}
                                    required
                                />

                            </div>

                        </div>


                        {/* DATE */}

                        <div>

                            <label className={labelClass}>
                                Challan Date *
                            </label>

                            <div className="relative">

                                <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A88D62]" />

                                <input
                                    type="date"
                                    name="challandate"
                                    value={formData.challandate}
                                    onChange={handleChange}
                                    className={`${inputClass} pl-10`}
                                    required
                                />

                            </div>

                        </div>


                        {/* PARTY */}

                        <div>

                            <label className={labelClass}>
                                Select Party *
                            </label>

                            <div className="relative">

                                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A88D62]" />

                                <select
                                    name="partyid"
                                    value={formData.partyid}
                                    onChange={handleChange}
                                    className={`${inputClass} pl-10`}
                                    required
                                >

                                    <option value="">
                                        Select Party
                                    </option>

                                    {parties.map((party) => (

                                        <option
                                            key={party.id}
                                            value={party.id}
                                        >
                                            {party.party_name}
                                        </option>

                                    ))}

                                </select>

                            </div>

                        </div>


                        {/* AMOUNT */}

                        <div>

                            <label className={labelClass}>
                                Amount *
                            </label>

                            <div className="relative">

                                <FiDollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A88D62]" />

                                <input
                                    type="number"
                                    name="amount"
                                    value={formData.amount}
                                    onChange={handleChange}
                                    placeholder="Enter amount"
                                    min="0"
                                    step="0.01"
                                    className={`${inputClass} pl-10`}
                                    required
                                />

                            </div>

                        </div>


                        {/* REMARKS */}

                        <div className="sm:col-span-2">

                            <label className={labelClass}>
                                Remarks
                            </label>

                            <textarea
                                name="remarks"
                                value={formData.remarks}
                                onChange={handleChange}
                                placeholder="Enter remarks..."
                                rows="3"
                                className="w-full p-4 bg-[#FFFEFC] border border-[#E7E0D5] rounded-xl text-sm text-[#10253E] outline-none focus:border-[#C5A779] focus:ring-2 focus:ring-[#C5A779]/20 resize-none"
                            />

                        </div>


                        {/* ATTACHMENTS */}

                        <div className="sm:col-span-2">

                            <label className={labelClass}>
                                Attachments
                            </label>

                            <label className="flex flex-col items-center justify-center gap-2 p-7 border-2 border-dashed border-[#DCCBAA] rounded-xl bg-[#FAF7F1] hover:bg-[#F5EFE4] cursor-pointer transition">

                                <div className="w-12 h-12 rounded-xl bg-[#F2ECE1] flex items-center justify-center">
                                    <FiUploadCloud size={23} className="text-[#A88D62]" />
                                </div>

                                <span className="text-sm font-bold text-[#10253E]">
                                    Click to upload attachments
                                </span>

                                <span className="text-xs text-[#968C7D]">
                                    PDF, JPG, PNG, BMP | Maximum 10 MB per file
                                </span>

                                <input
                                    type="file"
                                    multiple
                                    accept=".pdf,.jpg,.jpeg,.png,.bmp"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />

                            </label>


                            {/* EXISTING ATTACHMENTS */}

                            {challan?.attachments?.length > 0 && (

                                <div className="mt-4">

                                    <p className="text-xs font-bold text-[#817665] mb-2">
                                        Existing Attachments
                                    </p>

                                    <div className="space-y-2">

                                        {challan.attachments.map((attachment) => (

                                            <a
                                                key={attachment.id}
                                                href={getAttachmentUrl(attachment.filepath)}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="flex items-center gap-3 p-3 rounded-xl border border-[#E7E0D5] bg-[#FCFAF6] hover:bg-[#F2ECE1] transition"
                                            >

                                                <FiPaperclip className="text-[#A88D62]" />

                                                <span className="text-sm text-[#10253E] font-medium break-all">
                                                    {attachment.filename}
                                                </span>

                                            </a>

                                        ))}

                                    </div>

                                </div>

                            )}


                            {/* NEW FILES */}

                            {files.length > 0 && (

                                <div className="mt-4">

                                    <p className="text-xs font-bold text-[#817665] mb-2">
                                        Selected Files ({files.length})
                                    </p>

                                    <div className="space-y-2">

                                        {files.map((file, index) => (

                                            <div
                                                key={`${file.name}-${index}`}
                                                className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[#E7E0D5] bg-[#FCFAF6]"
                                            >

                                                <div className="flex items-center gap-2 min-w-0">

                                                    <FiPaperclip className="text-[#A88D62] shrink-0" />

                                                    <span className="text-sm text-[#10253E] truncate">
                                                        {file.name}
                                                    </span>

                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() => removeFile(index)}
                                                    className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-[#C45D5D] hover:bg-[#FCEEEE]"
                                                >
                                                    <FiTrash2 size={15} />
                                                </button>

                                            </div>

                                        ))}

                                    </div>

                                </div>

                            )}

                        </div>

                    </div>


                    {/* ERROR */}

                    {error && (

                        <div className="mt-5 p-3 rounded-xl bg-[#FCEEEE] border border-[#F2D1D1] text-sm text-[#B94A4A]">
                            {error}
                        </div>

                    )}


                    {/* FOOTER */}

                    <div className="mt-7 pt-5 border-t border-[#E7E0D5] flex flex-col-reverse sm:flex-row sm:justify-end gap-3">

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={saving}
                            className="h-11 px-5 rounded-xl border border-[#E7E0D5] text-[#6F675C] font-semibold text-sm hover:bg-[#F2ECE1] transition disabled:opacity-50"
                        >
                            Cancel
                        </button>


                        <button
                            type="submit"
                            disabled={saving}
                            className="h-11 px-6 rounded-xl bg-[#10253E] hover:bg-[#1B3858] text-white font-semibold text-sm flex items-center justify-center gap-2 transition disabled:opacity-50"
                        >

                            <FiSave size={16} />

                            {saving
                                ? "Saving..."
                                : challan
                                    ? "Update Challan"
                                    : "Save Challan"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default DeliveryChallanForm;

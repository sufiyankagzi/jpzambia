import React, { useEffect, useState } from "react";

import {
    FiX,
    FiSave,
    FiFileText,
    FiAlertCircle
} from "react-icons/fi";

import { getPartyOutstanding } from "../../../services/receiptService";

const initialForm = {
    receiptdate: new Date().toISOString().split("T")[0],
    partyid: "",
    amount: "",
    paymentmode: "Cash",
    transactionreference: "",
    remarks: ""
};

const ReceiptForm = ({
    isOpen,
    onClose,
    onSubmit,
    editingReceipt,
    parties = [],
    loading = false
}) => {

    const [formData, setFormData] = useState(initialForm);

    const [outstandingData, setOutstandingData] = useState(null);
    const [loadingOutstanding, setLoadingOutstanding] = useState(false);
    const [outstandingError, setOutstandingError] = useState("");

    // =====================================
    // INITIAL FORM
    // =====================================

    useEffect(() => {

        if (editingReceipt) {

            setFormData({
                receiptdate: editingReceipt.receiptdate
                    ? new Date(editingReceipt.receiptdate)
                        .toISOString()
                        .split("T")[0]
                    : "",
                partyid: editingReceipt.partyid || "",
                amount: editingReceipt.amount || "",
                paymentmode: editingReceipt.paymentmode || "Cash",
                transactionreference:
                    editingReceipt.transactionreference || "",
                remarks: editingReceipt.remarks || ""
            });

        } else {

            setFormData({
                ...initialForm,
                receiptdate: new Date().toISOString().split("T")[0]
            });

        }

    }, [editingReceipt, isOpen]);


    // =====================================
    // FETCH OUTSTANDING
    // =====================================

    useEffect(() => {

        if (!isOpen || !formData.partyid) {
            setOutstandingData(null);
            setOutstandingError("");
            return;
        }

        let isMounted = true;

        const fetchOutstanding = async () => {

            try {

                setLoadingOutstanding(true);
                setOutstandingError("");
                setOutstandingData(null);

                const result = await getPartyOutstanding(
                    formData.partyid,
                    editingReceipt?.id || null
                );

                if (isMounted) {
                    setOutstandingData(result.data);
                }

            } catch (error) {

                if (isMounted) {
                    setOutstandingError(
                        error.message || "Unable to fetch outstanding"
                    );
                }

            } finally {

                if (isMounted) {
                    setLoadingOutstanding(false);
                }

            }
        };

        fetchOutstanding();

        return () => {
            isMounted = false;
        };

    }, [formData.partyid, isOpen, editingReceipt]);


    if (!isOpen) return null;


    // =====================================
    // HANDLE CHANGE
    // =====================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

    };


    // =====================================
    // FORMAT CURRENCY
    // =====================================

    const formatAmount = (amount) => {

        return Number(amount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    };


    // =====================================
    // REMAINING BALANCE
    // =====================================

    const currentBalance = outstandingData
        ? (
            outstandingData.balanceType === "Credit"
                ? -Number(outstandingData.outstanding)
                : Number(outstandingData.outstanding)
        )
        : 0;

    const remainingBalance =
        currentBalance - Number(formData.amount || 0);

    const remainingType =
        remainingBalance < 0 ? "Credit" : "Debit";


    // =====================================
    // SUBMIT
    // =====================================

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!formData.receiptdate || !formData.partyid) {
            return;
        }

        if (!formData.amount || Number(formData.amount) <= 0) {
            return;
        }

        onSubmit({
            ...formData,
            amount: Number(formData.amount)
        });

    };


    const inputClass =
        "w-full border border-[#E7E0D5] rounded-lg px-4 py-2.5 text-sm text-[#10253E] outline-none focus:border-[#C5A779] focus:ring-2 focus:ring-[#C5A779]/20 transition";

    const labelClass =
        "block text-sm font-medium text-gray-600 mb-2";


    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">

                {/* HEADER */}

                <div className="bg-[#10253E] px-6 py-5 flex items-center justify-between">

                    <div className="flex items-center gap-3">

                        <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                            <FiFileText className="text-[#E5D1A9] text-xl" />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-white">
                                {editingReceipt
                                    ? "Edit Receipt"
                                    : "Create New Receipt"}
                            </h2>

                            <p className="text-xs text-gray-300 mt-1">
                                Enter payment receipt details
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="text-white hover:text-[#E5D1A9] transition"
                    >
                        <FiX size={23} />
                    </button>

                </div>


                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="p-6 overflow-y-auto"
                >

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {/* RECEIPT DATE */}

                        <div>
                            <label className={labelClass}>
                                Receipt Date <span className="text-red-500">*</span>
                            </label>

                            <input
                                type="date"
                                name="receiptdate"
                                value={formData.receiptdate}
                                onChange={handleChange}
                                required
                                className={inputClass}
                            />
                        </div>


                        {/* PARTY */}

                        <div>
                            <label className={labelClass}>
                                Party Name <span className="text-red-500">*</span>
                            </label>

                            <select
                                name="partyid"
                                value={formData.partyid}
                                onChange={handleChange}
                                required
                                className={inputClass}
                            >
                                <option value="">
                                    Select Party
                                </option>

                                {parties.map(party => (
                                    <option
                                        key={party.id}
                                        value={party.id}
                                    >
                                        {party.party_name}
                                    </option>
                                ))}

                            </select>
                        </div>


                        {/* OUTSTANDING DETAILS */}

                        {formData.partyid && (

                            <div className="md:col-span-2">

                                <div className="rounded-xl border border-[#E7E0D5] bg-[#F8F6F2] p-4">

                                    <div className="flex items-center justify-between gap-3">

                                        <div>
                                            <p className="text-xs text-gray-500 font-medium">
                                                Current Party Outstanding
                                            </p>

                                            {loadingOutstanding ? (

                                                <p className="text-sm text-gray-500 mt-2">
                                                    Loading outstanding...
                                                </p>

                                            ) : outstandingError ? (

                                                <p className="text-sm text-red-600 mt-2">
                                                    {outstandingError}
                                                </p>

                                            ) : outstandingData ? (

                                                <p className="text-2xl font-bold text-[#10253E] mt-1">
                                                    {outstandingData.balanceType} ₹
                                                    {formatAmount(outstandingData.outstanding)}
                                                </p>

                                            ) : null}

                                        </div>

                                        <FiAlertCircle className="text-[#C5A779] text-2xl" />

                                    </div>


                                    {outstandingData && !loadingOutstanding && (

                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4 pt-4 border-t border-[#E7E0D5]">

                                            <div>
                                                <p className="text-xs text-gray-500">
                                                    Opening Balance
                                                </p>

                                                <p className="font-semibold text-[#10253E]">
                                                    ₹{formatAmount(outstandingData.openingbalance)}
                                                </p>

                                                <p className="text-xs text-gray-500">
                                                    {outstandingData.openingbalancetype}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-500">
                                                    Delivery Challans
                                                </p>

                                                <p className="font-semibold text-[#10253E]">
                                                    ₹{formatAmount(outstandingData.challanamount)}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-500">
                                                    Previous Receipts
                                                </p>

                                                <p className="font-semibold text-[#10253E]">
                                                    ₹{formatAmount(outstandingData.receiptamount)}
                                                </p>
                                            </div>

                                        </div>

                                    )}

                                </div>

                            </div>

                        )}


                        {/* AMOUNT */}

                        <div>
                            <label className={labelClass}>
                                Amount Received <span className="text-red-500">*</span>
                            </label>

                            <input
                                type="number"
                                name="amount"
                                value={formData.amount}
                                onChange={handleChange}
                                placeholder="Enter amount"
                                min="0.01"
                                step="0.01"
                                required
                                className={inputClass}
                            />
                        </div>


                        {/* PAYMENT MODE */}

                        <div>
                            <label className={labelClass}>
                                Payment Mode <span className="text-red-500">*</span>
                            </label>

                            <select
                                name="paymentmode"
                                value={formData.paymentmode}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="Cash">Cash</option>
                                <option value="Bank">Bank</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>


                        {/* REMAINING OUTSTANDING */}

                        {outstandingData && !loadingOutstanding && formData.amount && Number(formData.amount) > 0 && (

                            <div className="md:col-span-2 rounded-lg bg-[#10253E] p-4">

                                <p className="text-xs text-gray-300">
                                    Estimated Balance After This Receipt
                                </p>

                                <p className="text-xl font-bold text-[#E5D1A9] mt-1">
                                    {remainingType} ₹{formatAmount(Math.abs(remainingBalance))}
                                </p>

                            </div>

                        )}


                        {/* TRANSACTION REFERENCE */}

                        <div className="md:col-span-2">

                            <label className={labelClass}>
                                Transaction Reference
                            </label>

                            <input
                                type="text"
                                name="transactionreference"
                                value={formData.transactionreference}
                                onChange={handleChange}
                                placeholder="Enter transaction / cheque reference"
                                className={inputClass}
                            />

                        </div>


                        {/* REMARKS */}

                        <div className="md:col-span-2">

                            <label className={labelClass}>
                                Remarks
                            </label>

                            <textarea
                                name="remarks"
                                value={formData.remarks}
                                onChange={handleChange}
                                rows="3"
                                placeholder="Enter remarks..."
                                className={inputClass}
                            />

                        </div>

                    </div>


                    {/* FOOTER */}

                    <div className="flex justify-end gap-3 mt-7 pt-5 border-t border-[#E7E0D5]">

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="px-5 py-2.5 rounded-lg border border-[#E7E0D5] text-gray-600 font-medium hover:bg-gray-50 transition"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading || loadingOutstanding || !!outstandingError}
                            className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#10253E] text-white font-semibold hover:bg-[#1B3858] disabled:opacity-60 transition"
                        >
                            <FiSave />

                            {loading
                                ? "Saving..."
                                : editingReceipt
                                    ? "Update Receipt"
                                    : "Save Receipt"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default ReceiptForm;
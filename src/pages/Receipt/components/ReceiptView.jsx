import React from "react";

import {
    FiX,
    FiPrinter,
    FiFileText,
    FiCalendar,
    FiUser,
    FiCreditCard,
    FiHash
} from "react-icons/fi";

const ReceiptView = ({ isOpen, onClose, receipt }) => {

    if (!isOpen || !receipt) return null;

    const formatDate = (date) => {
        if (!date) return "-";

        const d = new Date(date);

        if (isNaN(d.getTime())) return "-";

        return d.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric",
            timeZone: "UTC"
        });
    };

    const formatAmount = (amount) => {
        return new Intl.NumberFormat("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(Number(amount || 0));
    };

    const handlePrint = () => {
        window.print();
    };

    const DetailItem = ({ icon: Icon, label, value }) => (
        <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#F2ECE1] flex items-center justify-center shrink-0">
                <Icon className="text-[#C5A779] text-lg" />
            </div>

            <div>
                <p className="text-xs text-gray-500 mb-1">
                    {label}
                </p>

                <p className="text-sm font-semibold text-[#10253E]">
                    {value || "-"}
                </p>
            </div>
        </div>
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">

                {/* HEADER */}

                <div className="bg-[#10253E] px-6 py-5 flex items-center justify-between print:hidden">

                    <div className="flex items-center gap-3">

                        <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                            <FiFileText className="text-[#E5D1A9] text-xl" />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-white">
                                Receipt Details
                            </h2>

                            <p className="text-xs text-gray-300 mt-1">
                                Complete payment information
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="text-white hover:text-[#E5D1A9]"
                    >
                        <FiX size={23} />
                    </button>

                </div>

                {/* CONTENT */}

                <div id="receiptPrintArea" className="p-6 overflow-y-auto">

                    {/* RECEIPT TITLE */}

                    <div className="text-center border-b border-[#E7E0D5] pb-5 mb-6">

                        <h2 className="text-2xl font-bold text-[#10253E]">
                            PAYMENT RECEIPT
                        </h2>

                        <p className="text-sm text-gray-500 mt-2">
                            Receipt No: {receipt.receiptno}
                        </p>

                    </div>

                    {/* AMOUNT */}

                    <div className="bg-[#F2ECE1] border border-[#E7E0D5] rounded-xl p-5 text-center mb-7">

                        <p className="text-sm text-gray-600">
                            Amount Received
                        </p>

                        <h2 className="text-3xl font-bold text-[#10253E] mt-2">
                            ₹ {formatAmount(receipt.amount)}
                        </h2>

                        <span className="inline-block mt-3 px-4 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                            Payment Received
                        </span>

                    </div>

                    {/* DETAILS */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                        <DetailItem
                            icon={FiHash}
                            label="Receipt Number"
                            value={receipt.receiptno}
                        />

                        <DetailItem
                            icon={FiCalendar}
                            label="Receipt Date"
                            value={formatDate(receipt.receiptdate)}
                        />

                        <DetailItem
                            icon={FiUser}
                            label="Party Name"
                            value={receipt.party_name}
                        />

                        <DetailItem
                            icon={FiCreditCard}
                            label="Payment Mode"
                            value={receipt.paymentmode}
                        />

                        <DetailItem
                            icon={FiHash}
                            label="Transaction Reference"
                            value={receipt.transactionreference}
                        />

                        <DetailItem
                            icon={FiCreditCard}
                            label="Mobile Number"
                            value={receipt.mobile}
                        />

                    </div>

                    {/* ADDRESS */}

                    {(receipt.address || receipt.city || receipt.country) && (

                        <div className="mt-7 pt-5 border-t border-[#E7E0D5]">

                            <p className="text-xs text-gray-500 mb-2">
                                Party Address
                            </p>

                            <p className="text-sm font-medium text-[#10253E]">
                                {[receipt.address, receipt.city, receipt.country]
                                    .filter(Boolean)
                                    .join(", ")}
                            </p>

                        </div>

                    )}

                    {/* REMARKS */}

                    {receipt.remarks && (

                        <div className="mt-6 pt-5 border-t border-[#E7E0D5]">

                            <p className="text-xs text-gray-500 mb-2">
                                Remarks
                            </p>

                            <p className="text-sm text-[#10253E]">
                                {receipt.remarks}
                            </p>

                        </div>

                    )}

                    {/* FOOTER */}

                    <div className="mt-10 pt-5 border-t border-dashed border-[#C5A779] text-center">

                        <p className="text-sm font-semibold text-[#10253E]">
                            Thank You!
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                            This is a computer generated receipt.
                        </p>

                    </div>

                </div>

                {/* ACTIONS */}

                <div className="px-6 py-4 border-t border-[#E7E0D5] flex justify-end gap-3 print:hidden">

                    <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-lg border border-[#E7E0D5] text-gray-600 font-medium hover:bg-gray-50"
                    >
                        Close
                    </button>

                    <button
                        type="button"
                        onClick={handlePrint}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#10253E] text-white font-semibold hover:bg-[#1B3858]"
                    >
                        <FiPrinter />
                        Print Receipt
                    </button>

                </div>

            </div>

            <style>{`
                @media print {
                    body * {
                        visibility: hidden;
                    }

                    #receiptPrintArea,
                    #receiptPrintArea * {
                        visibility: visible;
                    }

                    #receiptPrintArea {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        padding: 25px;
                    }

                    @page {
                        size: A4;
                        margin: 10mm;
                    }
                }
            `}</style>

        </div>
    );
};

export default ReceiptView;
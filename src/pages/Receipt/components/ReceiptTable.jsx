import React from "react";

import {
    FiEye,
    FiEdit2,
    FiTrash2,
    FiFileText,
    FiInbox
} from "react-icons/fi";

const ReceiptTable = ({
    receipts = [],
    loading,
    onView,
    onEdit,
    onDelete
}) => {

    const formatDate = (date) => {
        if (!date) return "-";

        const d = new Date(date);

        if (isNaN(d.getTime())) return "-";

        return d.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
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

    const getPaymentStyle = (mode) => {
        switch (mode) {
            case "Cash":
                return "bg-green-50 text-green-700 border-green-200";

            case "Bank":
                return "bg-blue-50 text-blue-700 border-blue-200";

            default:
                return "bg-amber-50 text-amber-700 border-amber-200";
        }
    };

    return (
        <div className="bg-white border border-[#E7E0D5] rounded-xl shadow-sm overflow-hidden">

            {/* HEADER */}

            <div className="px-5 py-4 border-b border-[#E7E0D5] flex items-center justify-between">

                <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-lg bg-[#F2ECE1] flex items-center justify-center">
                        <FiFileText className="text-[#C5A779] text-xl" />
                    </div>

                    <div>
                        <h3 className="text-base font-bold text-[#10253E]">
                            Receipt Records
                        </h3>

                        <p className="text-xs text-gray-500">
                            Manage all payment receipts
                        </p>
                    </div>

                </div>

                <span className="text-sm font-semibold text-[#10253E] bg-[#F2ECE1] px-3 py-1.5 rounded-lg">
                    {receipts.length} Records
                </span>

            </div>

            {/* TABLE */}

            <div className="overflow-x-auto">

                <table className="w-full min-w-[1000px] text-sm">

                    <thead className="bg-[#10253E] text-white">

                        <tr>
                            <th className="px-5 py-4 text-left font-semibold">
                                #
                            </th>

                            <th className="px-5 py-4 text-left font-semibold">
                                Receipt No.
                            </th>

                            <th className="px-5 py-4 text-left font-semibold">
                                Receipt Date
                            </th>

                            <th className="px-5 py-4 text-left font-semibold">
                                Party Name
                            </th>

                            <th className="px-5 py-4 text-left font-semibold">
                                Mobile
                            </th>

                            <th className="px-5 py-4 text-left font-semibold">
                                Payment Mode
                            </th>

                            <th className="px-5 py-4 text-right font-semibold">
                                Amount
                            </th>

                            <th className="px-5 py-4 text-center font-semibold">
                                Actions
                            </th>
                        </tr>

                    </thead>

                    <tbody className="divide-y divide-[#E7E0D5]">

                        {loading ? (

                            <tr>
                                <td colSpan="8" className="text-center py-12 text-gray-500">
                                    Loading receipts...
                                </td>
                            </tr>

                        ) : receipts.length === 0 ? (

                            <tr>
                                <td colSpan="8" className="py-14 text-center">

                                    <div className="flex flex-col items-center">

                                        <FiInbox className="text-4xl text-gray-300 mb-3" />

                                        <p className="font-semibold text-gray-600">
                                            No Receipts Found
                                        </p>

                                        <p className="text-xs text-gray-400 mt-1">
                                            Receipt records will appear here.
                                        </p>

                                    </div>

                                </td>
                            </tr>

                        ) : (

                            receipts.map((receipt, index) => (

                                <tr
                                    key={receipt.id}
                                    className="hover:bg-[#FAF8F4] transition-colors"
                                >

                                    <td className="px-5 py-4 text-gray-500">
                                        {index + 1}
                                    </td>

                                    <td className="px-5 py-4">

                                        <span className="font-semibold text-[#10253E]">
                                            {receipt.receiptno}
                                        </span>

                                    </td>

                                    <td className="px-5 py-4 text-gray-600">
                                        {formatDate(receipt.receiptdate)}
                                    </td>

                                    <td className="px-5 py-4">

                                        <div className="font-medium text-[#10253E]">
                                            {receipt.party_name || "-"}
                                        </div>

                                    </td>

                                    <td className="px-5 py-4 text-gray-600">
                                        {receipt.mobile || "-"}
                                    </td>

                                    <td className="px-5 py-4">

                                        <span
                                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${getPaymentStyle(receipt.paymentmode)}`}
                                        >
                                            {receipt.paymentmode || "Cash"}
                                        </span>

                                    </td>

                                    <td className="px-5 py-4 text-right">

                                        <span className="font-bold text-[#10253E]">
                                            ₹ {formatAmount(receipt.amount)}
                                        </span>

                                    </td>

                                    <td className="px-5 py-4">

                                        <div className="flex items-center justify-center gap-2">

                                            {/* VIEW */}

                                            <button
                                                type="button"
                                                onClick={() => onView(receipt)}
                                                title="View Receipt"
                                                className="w-9 h-9 flex items-center justify-center rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                                            >
                                                <FiEye size={16} />
                                            </button>

                                            {/* EDIT */}

                                            <button
                                                type="button"
                                                onClick={() => onEdit(receipt)}
                                                title="Edit Receipt"
                                                className="w-9 h-9 flex items-center justify-center rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100 transition"
                                            >
                                                <FiEdit2 size={16} />
                                            </button>

                                            {/* DELETE */}

                                            <button
                                                type="button"
                                                onClick={() => onDelete(receipt)}
                                                title="Delete Receipt"
                                                className="w-9 h-9 flex items-center justify-center rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                                            >
                                                <FiTrash2 size={16} />
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                    {!loading && receipts.length > 0 && (

                        <tfoot className="bg-[#F2ECE1] border-t border-[#E7E0D5]">

                            <tr>

                                <td
                                    colSpan="6"
                                    className="px-5 py-4 text-right font-bold text-[#10253E]"
                                >
                                    Total Received:
                                </td>

                                <td className="px-5 py-4 text-right font-bold text-[#10253E]">
                                    ₹ {formatAmount(
                                        receipts.reduce(
                                            (sum, item) =>
                                                sum + Number(item.amount || 0),
                                            0
                                        )
                                    )}
                                </td>

                                <td></td>

                            </tr>

                        </tfoot>

                    )}

                </table>

            </div>

        </div>
    );
};

export default ReceiptTable;
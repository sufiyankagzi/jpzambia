import React, { useMemo } from "react";

import {
    FiFileText,
    FiDollarSign,
    FiCalendar,
    FiTrendingUp
} from "react-icons/fi";

const ReceiptStats = ({ receipts = [] }) => {

    const stats = useMemo(() => {

        const totalReceipts = receipts.length;

        const totalAmount = receipts.reduce(
            (sum, receipt) => sum + Number(receipt.amount || 0),
            0
        );

        const today = new Date().toISOString().split("T")[0];

        const todayReceipts = receipts.filter(receipt => {
            const date = new Date(receipt.receiptdate)
                .toISOString()
                .split("T")[0];

            return date === today;
        });

        const todayAmount = todayReceipts.reduce(
            (sum, receipt) => sum + Number(receipt.amount || 0),
            0
        );

        return {
            totalReceipts,
            totalAmount,
            todayReceipts: todayReceipts.length,
            todayAmount
        };

    }, [receipts]);

    const cards = [
        {
            title: "Total Receipts",
            value: stats.totalReceipts,
            icon: FiFileText,
            type: "number"
        },
        {
            title: "Total Received",
            value: stats.totalAmount,
            icon: FiDollarSign,
            type: "amount"
        },
        {
            title: "Today's Receipts",
            value: stats.todayReceipts,
            icon: FiCalendar,
            type: "number"
        },
        {
            title: "Today's Collection",
            value: stats.todayAmount,
            icon: FiTrendingUp,
            type: "amount"
        }
    ];

    const formatAmount = (amount) => {
        return new Intl.NumberFormat("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">

            {cards.map((card, index) => {

                const Icon = card.icon;

                return (
                    <div
                        key={index}
                        className="bg-white border border-[#E7E0D5] rounded-xl p-5 shadow-sm hover:shadow-md transition-all"
                    >

                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    {card.title}
                                </p>

                                <h3 className="text-xl font-bold text-[#10253E] mt-2">
                                    {card.type === "amount"
                                        ? `₹ ${formatAmount(card.value)}`
                                        : card.value
                                    }
                                </h3>
                            </div>

                            <div className="w-12 h-12 rounded-xl bg-[#F2ECE1] flex items-center justify-center">
                                <Icon className="text-[#C5A779] text-2xl" />
                            </div>

                        </div>

                    </div>
                );
            })}

        </div>
    );
};

export default ReceiptStats;
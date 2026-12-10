
import React, { useMemo } from "react";

import {
    FiFileText,
    FiDollarSign,
    FiUsers,
    FiPaperclip
} from "react-icons/fi";

const DeliveryChallanStats = ({ challans = [], totalAmount = 0 }) => {

    const stats = useMemo(() => {

        const total = challans.length;

        const totalParties = new Set(
            challans.map(item => item.partyid)
        ).size;

        const totalAttachments = challans.reduce(
            (sum, item) => sum + Number(item.attachmentcount || 0),
            0
        );

        return [
            {
                title: "Total Challans",
                value: total.toLocaleString("en-IN"),
                icon: FiFileText,
                subtitle: "All delivery challans"
            },
            {
                title: "Total Amount",
                value: Number(totalAmount).toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }),
                icon: FiDollarSign,
                subtitle: "Total challan value"
            },
            {
                title: "Total Parties",
                value: totalParties.toLocaleString("en-IN"),
                icon: FiUsers,
                subtitle: "Parties involved"
            },
            {
                title: "Total Attachments",
                value: totalAttachments.toLocaleString("en-IN"),
                icon: FiPaperclip,
                subtitle: "Uploaded documents"
            }
        ];

    }, [challans, totalAmount]);


    return (
        <div className="mb-6">

            {/* SECTION TITLE */}

            <div className="flex items-center gap-2 mb-4">

                <span className="w-1 h-5 rounded-full bg-[#C5A779]"></span>

                <h2 className="text-sm font-bold tracking-wide text-[#10253E]">
                    CHALLAN OVERVIEW
                </h2>

            </div>


            {/* STATS GRID */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                {stats.map((item, index) => {

                    const Icon = item.icon;

                    return (

                        <div
                            key={index}
                            className="group relative overflow-hidden bg-[#FFFEFC] border border-[#E7E0D5] rounded-2xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                        >

                            {/* GOLD TOP ACCENT */}

                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#A88D62] via-[#E5D1A9] to-[#C5A779]"></div>


                            <div className="flex items-center justify-between">

                                <div>

                                    <p className="text-sm font-medium text-[#8A8070]">
                                        {item.title}
                                    </p>

                                    <h3 className="text-2xl font-bold text-[#10253E] mt-2 break-all">
                                        {item.value}
                                    </h3>

                                    <p className="text-xs text-[#A39A8C] mt-2">
                                        {item.subtitle}
                                    </p>

                                </div>


                                {/* ICON */}

                                <div className="w-12 h-12 rounded-xl bg-[#F2ECE1] border border-[#E7DCC9] flex items-center justify-center group-hover:bg-[#10253E] transition-all duration-300">

                                    <Icon
                                        size={23}
                                        className="text-[#A88D62] group-hover:text-[#E5D1A9] transition-all duration-300"
                                    />

                                </div>

                            </div>

                        </div>

                    );

                })}

            </div>

        </div>
    );
};

export default DeliveryChallanStats;

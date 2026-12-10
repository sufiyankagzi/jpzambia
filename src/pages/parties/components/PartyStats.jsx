
import React, { useMemo } from "react";

import {
    FiUsers,
    FiUserCheck,
    FiUserX,
    FiActivity
} from "react-icons/fi";

const PartyStats = ({ parties = [] }) => {

    const stats = useMemo(() => {

        const total = parties.length;

        // Supports both string and numeric status
        const active = parties.filter(party => {

            const status = String(party.status).trim().toLowerCase();

            return status === "active" || status === "1";

        }).length;

        const inactive = total - active;

        return [
            {
                title: "Total Parties",
                value: total,
                icon: FiUsers
            },
            {
                title: "Active Parties",
                value: active,
                icon: FiUserCheck
            },
            {
                title: "Inactive Parties",
                value: inactive,
                icon: FiUserX
            },
            {
                title: "Total Records",
                value: total,
                icon: FiActivity
            }
        ];

    }, [parties]);


    return (

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

            {stats.map((item, index) => {

                const Icon = item.icon;

                return (

                    <div
                        key={index}
                        className="group relative overflow-hidden bg-[#FFFEFC] border border-[#E7E0D5] rounded-2xl p-5 shadow-[0_5px_20px_rgba(16,37,62,0.04)] hover:shadow-[0_12px_30px_rgba(16,37,62,0.10)] hover:-translate-y-1 transition-all duration-300"
                    >

                        {/* TOP GOLD ACCENT */}

                        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#A88D62] via-[#E5D1A9] to-[#A88D62] opacity-70 group-hover:opacity-100 transition-opacity" />

                        {/* CARD CONTENT */}

                        <div className="flex items-center justify-between gap-3">

                            <div className="min-w-0">

                                <p className="text-xs sm:text-sm font-semibold text-[#8A8070]">
                                    {item.title}
                                </p>

                                <h3 className="text-2xl sm:text-3xl font-bold text-[#10253E] mt-2 tracking-tight">
                                    {item.value.toLocaleString("en-IN")}
                                </h3>

                                <div className="flex items-center gap-1.5 mt-2">

                                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A779]" />

                                    <span className="text-[9px] font-bold tracking-[1px] text-[#A88D62] uppercase">
                                        Party Overview
                                    </span>

                                </div>

                            </div>

                            {/* ICON */}

                            <div className="relative shrink-0 w-14 h-14 rounded-2xl bg-[#F2ECE1] border border-[#E7DCC9] flex items-center justify-center group-hover:bg-[#10253E] group-hover:border-[#10253E] transition-all duration-300">

                                <Icon
                                    size={25}
                                    className="text-[#A88D62] group-hover:text-[#E5D1A9] transition-colors duration-300"
                                />

                            </div>

                        </div>

                        {/* BOTTOM DECORATION */}

                        <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full border border-[#C5A779]/10 pointer-events-none" />

                    </div>

                );

            })}

        </div>

    );

};

export default PartyStats;

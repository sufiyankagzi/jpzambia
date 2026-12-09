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

        const active = parties.filter(
            party => Number(party.status) === 1
        ).length;

        const inactive = total - active;

        return [
            {
                title: "Total Parties",
                value: total,
                icon: FiUsers,
                color: "bg-blue-50 text-blue-600",
                iconBg: "bg-blue-100"
            },
            {
                title: "Active Parties",
                value: active,
                icon: FiUserCheck,
                color: "bg-emerald-50 text-emerald-600",
                iconBg: "bg-emerald-100"
            },
            {
                title: "Inactive Parties",
                value: inactive,
                icon: FiUserX,
                color: "bg-rose-50 text-rose-600",
                iconBg: "bg-rose-100"
            },
            {
                title: "Total Records",
                value: total,
                icon: FiActivity,
                color: "bg-violet-50 text-violet-600",
                iconBg: "bg-violet-100"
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
                        className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition duration-300"
                    >

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-sm font-medium text-slate-500">
                                    {item.title}
                                </p>

                                <h3 className="text-2xl font-bold text-slate-900 mt-2">
                                    {item.value.toLocaleString()}
                                </h3>

                            </div>

                            <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center`}>
                                <Icon size={23} />
                            </div>

                        </div>

                    </div>

                );

            })}

        </div>

    );

};

export default PartyStats;
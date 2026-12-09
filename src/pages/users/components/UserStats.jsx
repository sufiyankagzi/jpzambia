import React from "react";

import {
    FiUsers,
    FiUserCheck,
    FiUserX,
    FiShield
} from "react-icons/fi";


const UserStats = ({ users = [] }) => {

    const totalUsers = users.length;

    const activeUsers = users.filter(
        user => Number(user.status) === 1
    ).length;

    const inactiveUsers = users.filter(
        user => Number(user.status) === 0
    ).length;

    const adminUsers = users.filter(
        user => user.role === "Admin"
    ).length;


    const stats = [
        {
            title: "Total Users",
            value: totalUsers,
            icon: FiUsers,
            iconBg: "bg-blue-50",
            iconColor: "text-blue-600",
            border: "border-blue-100"
        },
        {
            title: "Active Users",
            value: activeUsers,
            icon: FiUserCheck,
            iconBg: "bg-emerald-50",
            iconColor: "text-emerald-600",
            border: "border-emerald-100"
        },
        {
            title: "Inactive Users",
            value: inactiveUsers,
            icon: FiUserX,
            iconBg: "bg-red-50",
            iconColor: "text-red-600",
            border: "border-red-100"
        },
        {
            title: "Administrators",
            value: adminUsers,
            icon: FiShield,
            iconBg: "bg-purple-50",
            iconColor: "text-purple-600",
            border: "border-purple-100"
        }
    ];


    return (
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">

            {stats.map((item, index) => {

                const Icon = item.icon;

                return (
                    <div
                        key={index}
                        className={`bg-white border ${item.border} rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all duration-300`}
                    >

                        <div className="flex items-center justify-between gap-2">

                            <div className="min-w-0">

                                <p className="text-xs sm:text-sm text-slate-500 font-medium truncate">
                                    {item.title}
                                </p>

                                <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-2">
                                    {item.value}
                                </h3>

                            </div>

                            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0`}>
                                <Icon size={21} />
                            </div>

                        </div>

                    </div>
                );
            })}

        </div>
    );
};

export default UserStats;
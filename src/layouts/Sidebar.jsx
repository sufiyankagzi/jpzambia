
import React from "react";
import { NavLink } from "react-router-dom";

import {
    FiGrid,
    FiUsers,
    FiTruck,
    FiDollarSign,
    FiAlertCircle,
    FiPercent,
    FiBookOpen,
    FiX,
    FiChevronRight,
    FiActivity,FiDatabase
} from "react-icons/fi";

const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: FiGrid },
    { name: "User Master", path: "/user-master", icon: FiUsers },
    { name: "Party Master", path: "/party-master", icon: FiUsers },
    { name: "Delivery Challan", path: "/delivery-challan", icon: FiTruck },
    { name: "Receipt", path: "/receipt", icon: FiDollarSign },
    { name: "Damage", path: "/damage", icon: FiAlertCircle },
    { name: "Discount", path: "/discount", icon: FiPercent },
    { name: "Party Ledger", path: "/party-ledger", icon: FiBookOpen },
    { name: "Backup Management", path: "/backup-management", icon: FiDatabase, adminOnly: true }
];

const Sidebar = ({ isOpen, onClose, isCollapsed }) => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");

const isAdmin = user.role?.toLowerCase() === "admin";

const visibleMenuItems = menuItems.filter(
    (item) => !item.adminOnly || isAdmin
);
    return (
        <>
            {/* MOBILE OVERLAY */}

            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 bg-[#10253E]/65 backdrop-blur-sm z-40 lg:hidden"
                />
            )}

            {/* SIDEBAR */}

            <aside
                className={`
                    fixed inset-y-0 left-0 z-50
                    h-screen h-dvh
                    bg-[#10253E]
                    text-white
                    flex flex-col
                    overflow-hidden
                    transition-all duration-300 ease-in-out

                    ${isOpen
                        ? "translate-x-0"
                        : "-translate-x-full lg:translate-x-0"
                    }

                    ${isCollapsed
                        ? "lg:w-[80px]"
                        : "lg:w-[265px]"
                    }

                    w-[265px]
                `}
            >

                {/* BRAND */}

                <div className={`
                    h-[82px] min-h-[82px]
                    flex items-center
                    border-b border-white/[0.08]
                    shrink-0
                    ${isCollapsed
                        ? "lg:justify-center px-3"
                        : "justify-between px-6"
                    }
                `}>

                    <div className="flex items-center gap-3">

                        <div className="w-11 h-11 min-w-[44px] rounded-xl bg-gradient-to-br from-[#E5D1A9] to-[#A88D62] flex items-center justify-center shadow-lg shadow-black/20">

                            <span className="text-[#10253E] text-xl font-extrabold">
                                JP
                            </span>

                        </div>

                        <div className={isCollapsed ? "lg:hidden" : ""}>

                            <h2 className="text-[17px] font-extrabold tracking-[2px] text-white">
                                JP ZAMBIA
                            </h2>

                            <p className="text-[9px] text-[#E5D1A9] tracking-[3px] mt-0.5">
                                BUSINESS ERP
                            </p>

                        </div>

                    </div>

                    <button
                        onClick={onClose}
                        className="lg:hidden text-[#C8D1DC] hover:text-[#E5D1A9] transition-colors"
                    >
                        <FiX size={21} />
                    </button>

                </div>


                {/* NAVIGATION */}

                <nav className={`
    flex-1 min-h-0
    pt-7
    overflow-y-auto overflow-x-hidden scrollbar-hide
    ${isCollapsed ? "px-3" : "px-4"}
`}>

                    {!isCollapsed && (

                        <div className="flex items-center justify-between px-3 mb-5">

                            <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#A9A18F]">
                                Workspace
                            </p>

                            <span className="text-[9px] text-[#8A8070]">
                                MAIN
                            </span>

                        </div>

                    )}

                    <div className="space-y-2">

                        {visibleMenuItems.map((item) => {

                            const Icon = item.icon;

                            return (

                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.path === "/"}
                                    onClick={onClose}
                                    title={isCollapsed ? item.name : ""}
                                    className={({ isActive }) => `
                                        relative flex items-center
                                        rounded-xl
                                        transition-all duration-300
                                        group

                                        ${isCollapsed
                                            ? "justify-center px-0 py-[13px]"
                                            : "gap-3 px-4 py-[13px]"
                                        }

                                        ${isActive
                                            ? "bg-gradient-to-r from-[#C5A779] to-[#E5D1A9] text-[#10253E] shadow-lg shadow-black/20"
                                            : "text-[#C8D1DC] hover:text-white hover:bg-white/[0.07]"
                                        }
                                    `}
                                >

                                    {({ isActive }) => (

                                        <>

                                            <Icon
                                                size={20}
                                                strokeWidth={isActive ? 2.3 : 1.8}
                                                className="shrink-0"
                                            />

                                            <span className={`
                                                text-[13px] font-medium tracking-wide whitespace-nowrap
                                                ${isCollapsed ? "lg:hidden" : ""}
                                            `}>
                                                {item.name}
                                            </span>

                                            {isActive && !isCollapsed && (

                                                <FiChevronRight
                                                    size={16}
                                                    className="ml-auto"
                                                />

                                            )}

                                            {/* TOOLTIP */}

                                            {isCollapsed && (

                                                <span className="hidden lg:block absolute left-[68px] z-[60] whitespace-nowrap rounded-lg bg-[#1B3858] border border-[#C5A779]/30 px-3 py-2 text-xs text-[#E5D1A9] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all shadow-xl pointer-events-none">
                                                    {item.name}
                                                </span>

                                            )}

                                        </>

                                    )}

                                </NavLink>

                            );

                        })}

                    </div>

                </nav>


                {/* BOTTOM STATUS */}

                <div className="p-3 shrink-0 border-t border-white/[0.08]">

                    <div className={`
                        rounded-2xl
                        border border-[#C5A779]/20
                        bg-gradient-to-br from-[#1B3858] to-[#142B45]
                        p-3
                        ${isCollapsed ? "lg:flex lg:justify-center" : ""}
                    `}>

                        <div className={`
                            flex items-center gap-2
                            ${isCollapsed ? "lg:justify-center" : ""}
                        `}>

                            <div className="w-9 h-9 min-w-[36px] rounded-lg bg-[#C5A779]/15 flex items-center justify-center text-[#E5D1A9]">

                                <FiActivity size={18} />

                            </div>

                            <div className={isCollapsed ? "lg:hidden" : ""}>

                                <p className="text-xs font-semibold text-white">
                                    System Status
                                </p>

                                <p className="text-[9px] text-emerald-400 mt-1">
                                    ● Interface Active
                                </p>

                            </div>

                        </div>

                    </div>

                    <p className={`
                        text-center text-[9px] tracking-wider
                        text-[#8A8070] mt-4
                        ${isCollapsed ? "lg:hidden" : ""}
                    `}>
                        © 2026 JP ZAMBIA ERP
                    </p>

                </div>

            </aside>

        </>
    );

};

export default Sidebar;

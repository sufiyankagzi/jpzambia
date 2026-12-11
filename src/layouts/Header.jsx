import React from "react";
import { useNavigate } from "react-router-dom";

import {
    FiMenu,
    FiBell,
    FiSearch,
    FiLogOut,
    FiUser
} from "react-icons/fi";

const Header = ({ onMenuClick, onToggleSidebar }) => {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user") || "{}"
    );

    const handleMenu = () => {
        if (window.innerWidth >= 1024) {
            onToggleSidebar();
        } else {
            onMenuClick();
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");

        navigate("/login", { replace: true });
    };

    return (

        <header className="h-[72px] min-h-[72px] shrink-0 bg-[#10253E] border-b border-[#C5A779]/30 flex items-center justify-between px-4 md:px-7 sticky top-0 z-40 shadow-lg relative">

            {/* GOLD TOP ACCENT */}

            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C5A779] to-transparent" />

            {/* LEFT */}

            <div className="flex items-center gap-4">

                <button
                    onClick={handleMenu}
                    className="w-10 h-10 flex items-center justify-center rounded-xl text-[#E5D1A9] hover:bg-[#1B3858] hover:text-white transition-all duration-300"
                    title="Toggle Sidebar"
                >
                    <FiMenu size={23} />
                </button>

                <div>
                    <h2 className="text-lg font-bold text-white tracking-wide">
                        Welcome! JP
                    </h2>

                    <p className="text-xs text-[#C8D1DC] hidden sm:block">
                        Manage your business operations
                    </p>
                </div>

            </div>


            {/* RIGHT */}

            <div className="flex items-center gap-2 md:gap-5">

                {/* SEARCH */}

                <button
                    className="w-10 h-10 flex items-center justify-center rounded-xl text-[#C8D1DC] hover:bg-[#1B3858] hover:text-[#E5D1A9] transition-all duration-300"
                    title="Search"
                >
                    <FiSearch size={19} />
                </button>


                {/* NOTIFICATION */}

                <button
                    className="relative w-10 h-10 flex items-center justify-center rounded-xl text-[#C8D1DC] hover:bg-[#1B3858] hover:text-[#E5D1A9] transition-all duration-300"
                    title="Notifications"
                >
                    <FiBell size={19} />

                    <span className="absolute top-2 right-2 w-2 h-2 bg-[#C5A779] rounded-full border-2 border-[#10253E]" />
                </button>


                <div className="hidden sm:block h-9 w-px bg-[#C5A779]/30" />


                {/* USER PROFILE */}

                <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-xl bg-[#F2ECE1] text-[#10253E] border border-[#C5A779]/50 flex items-center justify-center shadow-sm">
                        <FiUser size={20} />
                    </div>

                    <div className="hidden md:block">
                        <p className="text-sm font-semibold text-white">
                            {user.username || "Admin"}
                        </p>

                        <p className="text-[11px] text-[#C5A779]">
                            Administrator
                        </p>
                    </div>

                </div>


                {/* LOGOUT */}

                <button
                    onClick={handleLogout}
                    title="Logout"
                    className="w-10 h-10 flex items-center justify-center rounded-xl text-[#E5D1A9] hover:bg-red-500/15 hover:text-red-400 transition-all duration-300 ml-1"
                >
                    <FiLogOut size={19} />
                </button>

            </div>

        </header>
    );
};

export default Header;
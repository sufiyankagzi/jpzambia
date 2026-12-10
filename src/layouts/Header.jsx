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

    // Clear user data
    localStorage.removeItem("user");

    // Clear authentication token
    localStorage.removeItem("token");

    // Redirect to login
    navigate("/login", { replace: true });
};

    return (

        <header className="h-[72px] bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-7 sticky top-0 z-30 shadow-sm">

            {/* LEFT */}

            <div className="flex items-center gap-4">

                <button
                    onClick={handleMenu}
                    className="w-10 h-10 flex items-center justify-center rounded-xl text-gray-600 hover:bg-gray-100 transition"
                    title="Toggle Sidebar"
                >
                    <FiMenu size={23} />
                </button>

                <div>
                    <h2 className="text-lg font-bold text-[#142B4A]">
                        Welcome ! JP 
                    </h2>

                    <p className="text-xs text-gray-400 hidden sm:block">
                        Manage your business operations
                    </p>
                </div>

            </div>


            {/* RIGHT */}

            <div className="flex items-center gap-2 md:gap-5">

                <button className="w-10 h-10 flex items-center justify-center rounded-xl text-gray-500 hover:bg-gray-100 transition">
                    <FiSearch size={19} />
                </button>

                <button className="relative w-10 h-10 flex items-center justify-center rounded-xl text-gray-500 hover:bg-gray-100 transition">
                    <FiBell size={19} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                </button>

                <div className="hidden sm:block h-9 w-px bg-gray-200" />

                <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#246BCE] flex items-center justify-center">
                        <FiUser size={20} />
                    </div>

                    <div className="hidden md:block">
                        <p className="text-sm font-semibold text-gray-800">
                            {user.username || "Admin"}
                        </p>

                        <p className="text-[11px] text-gray-400">
                            Administrator
                        </p>
                    </div>

                </div>

                <button
                    onClick={handleLogout}
                    title="Logout"
                    className="w-10 h-10 flex items-center justify-center rounded-xl text-red-500 hover:bg-red-50 transition"
                >
                    <FiLogOut size={19} />
                </button>

            </div>

        </header>
    );
};

export default Header;
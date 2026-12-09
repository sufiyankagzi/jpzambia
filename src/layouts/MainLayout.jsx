import React, { useState } from "react";
import { Outlet } from "react-router-dom";

import Header from "./Header";
import Sidebar from "./Sidebar";

const MainLayout = () => {

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    const toggleSidebar = () => {
        setSidebarCollapsed((prev) => !prev);
    };

    return (
        <div className="flex min-h-screen w-full min-w-0 overflow-x-hidden bg-[#F4F7FC]">

            {/* SIDEBAR */}
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                isCollapsed={sidebarCollapsed}
            />

            {/* MAIN AREA */}
            <div
                className={`
                    flex min-h-screen min-w-0 w-full flex-1 flex-col
                    overflow-x-hidden
                    transition-[margin] duration-300 ease-in-out
                    ${sidebarCollapsed
                        ? "lg:ml-[80px]"
                        : "lg:ml-[265px]"
                    }
                `}
            >

                {/* HEADER */}
                <Header
                    onMenuClick={() => setSidebarOpen(true)}
                    onToggleSidebar={toggleSidebar}
                />

                {/* PAGE CONTENT */}
                <main className="
                    min-h-0
                    min-w-0
                    w-full
                    flex-1
                    overflow-x-hidden
                    p-3
                    sm:p-4
                    md:p-6
                    lg:p-7
                ">
                    <Outlet />
                </main>

            </div>

        </div>
    );
};

export default MainLayout;
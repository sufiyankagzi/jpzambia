
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FiUser,
    FiLock,
    FiEye,
    FiEyeOff,
    FiArrowRight,
    FiShield,
    FiCheckCircle,
    FiGlobe,
    FiLayers,
    FiTrendingUp,
    FiActivity,
    FiCommand
} from "react-icons/fi";

import api from "../../api/axios";

const Login = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setError("");
    };

   const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username.trim() || !formData.password) {
        setError("Please enter username and password.");
        return;
    }

    try {
        setLoading(true);
        setError("");

        const response = await api.post("/auth/login", {
            username: formData.username.trim(),
            password: formData.password
        });

        console.log("LOGIN API RESPONSE:", response.data);

        if (response.data.success && response.data.token) {

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            console.log("TOKEN SAVED:", localStorage.getItem("token"));
            console.log("USER SAVED:", localStorage.getItem("user"));

            navigate("/admin/dashboard", { replace: true });

        } else {
            setError(response.data.message || "Login failed. Please try again.");
        }

    } catch (err) {

        console.error("LOGIN ERROR:", err);
        console.error("ERROR STATUS:", err.response?.status);
        console.error("ERROR RESPONSE:", err.response?.data);

        setError(
            err.response?.data?.message ||
            err.message ||
            "Unable to connect to server."
        );

    } finally {
        setLoading(false);
    }
};

    const features = [
        {
            icon: <FiLayers />,
            title: "Party Management",
            description: "Centralized business party records"
        },
        {
            icon: <FiActivity />,
            title: "Transaction Tracking",
            description: "Monitor every business activity"
        },
        {
            icon: <FiTrendingUp />,
            title: "Smart Reporting",
            description: "Better insights and decisions"
        },
        {
            icon: <FiShield />,
            title: "Secure Platform",
            description: "Protected enterprise access"
        }
    ];

    return (

        <div className="w-full min-h-screen lg:h-screen flex bg-white overflow-x-hidden lg:overflow-hidden">

            {/* LEFT SECTION */}

            <section className="hidden lg:flex w-[55%] h-full relative flex-col justify-between bg-[#10233F] px-12 xl:px-20 py-10 overflow-hidden">

                {/* BACKGROUND */}

                <div className="absolute -top-40 -left-40 w-[550px] h-[550px] bg-blue-500/20 rounded-full blur-[120px]" />

                <div className="absolute -bottom-52 right-[-100px] w-[600px] h-[600px] bg-cyan-400/10 rounded-full blur-[130px]" />

                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
                        backgroundSize: "42px 42px"
                    }}
                />

                {/* BRAND */}

                <div className="relative z-10 flex items-center gap-4">

                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-xl">

                        <span className="text-[#10233F] text-2xl font-black tracking-tighter">
                            JP
                        </span>

                    </div>

                    <div>

                        <h1 className="text-white text-2xl font-bold tracking-[4px]">
                            JP ZAMBIA
                        </h1>

                        <p className="text-blue-300 text-[10px] tracking-[4px] mt-1">
                            BUSINESS MANAGEMENT
                        </p>

                    </div>

                </div>


                {/* MAIN CONTENT */}

                <div className="relative z-10 max-w-2xl">

                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-blue-300/20 bg-blue-400/10 text-blue-200 text-[10px] tracking-[2px] font-semibold">

                        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />

                        ENTERPRISE RESOURCE PLANNING

                    </div>

                    <h2 className="text-5xl xl:text-7xl font-bold text-white leading-[1.12] mt-8">

                        Manage Your

                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                            Business
                        </span>

                        Smarter.

                    </h2>

                    <p className="text-blue-100/60 text-sm xl:text-base leading-8 mt-7 max-w-lg">

                        A smarter way to manage your business.
                        Track parties, delivery challans, receipts
                        and financial transactions from one
                        centralized platform.

                    </p>


                    {/* FEATURES */}

                    <div className="grid grid-cols-2 gap-4 mt-10">

                        {features.map((item, index) => (

                            <div
                                key={index}
                                className="group flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.09] transition-all duration-300"
                            >

                                <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-400/10 flex items-center justify-center text-cyan-400 text-xl group-hover:bg-cyan-400 group-hover:text-[#10233F] transition-all">

                                    {item.icon}

                                </div>

                                <div>

                                    <h3 className="text-white text-xs font-semibold">
                                        {item.title}
                                    </h3>

                                    <p className="text-blue-100/40 text-[10px] mt-1">
                                        {item.description}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>


                {/* LEFT FOOTER */}

                <div className="relative z-10 flex justify-between items-center border-t border-white/10 pt-6">

                    <p className="text-blue-100/40 text-[10px] tracking-wide">
                        © 2026 JP ZAMBIA ERP
                    </p>

                    <div className="flex items-center gap-2 text-blue-100/40 text-[10px]">
                        <FiGlobe />
                        Enterprise Platform
                    </div>

                </div>

            </section>


            {/* RIGHT SECTION */}

            <section className="w-full lg:w-[45%] min-h-screen lg:h-full flex flex-col justify-between bg-white relative">

                {/* TOP BRAND - MOBILE */}

                <div className="lg:hidden bg-[#10233F] px-6 py-8">

                    <div className="flex items-center gap-3">

                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">

                            <span className="text-[#10233F] text-xl font-black">
                                JP
                            </span>

                        </div>

                        <div>

                            <h1 className="text-white text-xl font-bold tracking-[3px]">
                                JP ZAMBIA
                            </h1>

                            <p className="text-blue-300 text-[9px] tracking-[3px] mt-1">
                                BUSINESS MANAGEMENT
                            </p>

                        </div>

                    </div>

                </div>


                {/* LOGIN CONTENT */}

                <div className="flex-1 flex items-center justify-center px-6 sm:px-12 lg:px-12 xl:px-20 py-10">

                    <div className="w-full max-w-[420px]">

                        {/* HEADER */}

                        <div className="mb-9">

                            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-7">

                                <FiCommand size={23} />

                            </div>

                            <p className="text-blue-600 text-[10px] font-bold tracking-[3px] mb-3">
                                WELCOME TO JP ZAMBIA
                            </p>

                            <h2 className="text-3xl sm:text-4xl font-bold text-[#172B46] tracking-tight">
                                Welcome Back<span className="text-blue-600">.</span>
                            </h2>

                            <p className="text-gray-400 text-sm mt-4 leading-7">
                                Sign in to access your business
                                management workspace.
                            </p>

                        </div>


                        {/* FORM */}

                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* USERNAME */}

                            <div>

                                <label className="block text-xs font-semibold text-gray-600 mb-2.5">
                                    Username
                                </label>

                                <div className="relative group">

                                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" />

                                    <input
                                        type="text"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        placeholder="Enter your username"
                                        autoComplete="username"
                                        required
                                        className="w-full h-14 pl-12 pr-4 rounded-xl border border-gray-200 bg-[#FAFBFD] text-sm outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    />

                                </div>

                            </div>


                            {/* PASSWORD */}

                            <div>

                                <label className="block text-xs font-semibold text-gray-600 mb-2.5">
                                    Password
                                </label>

                                <div className="relative group">

                                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        required
                                        className="w-full h-14 pl-12 pr-12 rounded-xl border border-gray-200 bg-[#FAFBFD] text-sm outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600"
                                        aria-label="Toggle password visibility"
                                    >

                                        {showPassword ? (
                                            <FiEyeOff size={19} />
                                        ) : (
                                            <FiEye size={19} />
                                        )}

                                    </button>

                                </div>

                            </div>


                            {/* ERROR */}

                            {error && (

                                <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
                                    {error}
                                </div>

                            )}


                            {/* LOGIN BUTTON */}

                            <button
                                type="submit"
                                disabled={loading}
                                className="group w-full h-14 rounded-xl bg-gradient-to-r from-[#246BCE] to-[#1554AC] text-white font-semibold text-sm flex items-center justify-center gap-3 shadow-lg shadow-blue-600/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
                            >

                                {loading ? (

                                    <>
                                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Signing In...
                                    </>

                                ) : (

                                    <>
                                        Sign In To Dashboard

                                        <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                                    </>

                                )}

                            </button>

                        </form>


                        {/* SECURITY */}

                        <div className="mt-10 pt-7 border-t border-gray-100">

                            <div className="flex items-center gap-3">

                                <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
                                    <FiShield size={20} />
                                </div>

                                <div>

                                    <p className="text-sm font-semibold text-gray-700">
                                        Secure Authentication
                                    </p>

                                    <p className="text-xs text-gray-400 mt-1">
                                        Protected access with JWT security.
                                    </p>

                                </div>

                                <FiCheckCircle className="ml-auto text-green-500" size={19} />

                            </div>

                        </div>

                    </div>

                </div>


                {/* RIGHT FOOTER */}

                <div className="px-6 sm:px-12 lg:px-12 xl:px-20 py-6 border-t border-gray-100">

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-2">

                        <p className="text-[10px] text-gray-400">
                            © 2026 JP ZAMBIA ERP
                        </p>

                        <p className="text-[10px] text-gray-400">
                            All Rights Reserved.
                        </p>

                    </div>

                </div>

            </section>

        </div>

    );
};

export default Login;

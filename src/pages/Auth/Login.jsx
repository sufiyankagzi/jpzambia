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
    FiCommand,
    FiLayers,
    FiActivity,
    FiTrendingUp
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
            title: "Business Management"
        },
        {
            icon: <FiActivity />,
            title: "Transaction Tracking"
        },
        {
            icon: <FiTrendingUp />,
            title: "Smart Reporting"
        }
    ];

    return (

        <div className="relative min-h-screen w-full bg-[#F0ECE3] flex items-center justify-center px-4 py-7 sm:px-6 overflow-hidden">

            {/* BACKGROUND DECORATION */}

            <div className="absolute inset-0 pointer-events-none overflow-hidden">

                <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full border border-[#C5A779]/20" />

                <div className="absolute -top-24 -right-24 w-[340px] h-[340px] rounded-full border border-[#C5A779]/20" />

                <div className="absolute -bottom-48 -left-40 w-[550px] h-[550px] rounded-full border border-[#C5A779]/20" />

                <div className="absolute -bottom-32 -left-24 w-[350px] h-[350px] rounded-full border border-[#C5A779]/15" />

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full bg-[#D5B98A]/10 blur-[120px]" />

                <div
                    className="absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage: "radial-gradient(#10253E 1px, transparent 1px)",
                        backgroundSize: "24px 24px"
                    }}
                />

            </div>


            {/* MAIN CONTENT */}

            <main className="relative z-10 w-full max-w-[490px] mx-auto" >

                {/* BRAND HEADER */}

                <div className="text-center mb-7 sm:mb-9">

                    <div className="inline-flex items-center justify-center gap-4">

                        <div className="relative w-[58px] h-[58px] rounded-2xl bg-[#10253E] flex items-center justify-center shadow-[0_10px_25px_rgba(16,37,62,0.22)]">

                            <span className="text-white text-2xl font-black tracking-tighter">
                                JP
                            </span>

                            <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#C5A779] border-[3px] border-[#F0ECE3]" />

                        </div>

                        <div className="text-left">

                            <h1 className="text-[#10253E] text-[23px] sm:text-[26px] font-bold tracking-[3px]">
                                JP ZAMBIA
                            </h1>

                            <p className="text-[#10253E] text-[9px] font-bold tracking-[3.5px] mt-1.5">
                                BUSINESS MANAGEMENT
                            </p>

                        </div>

                    </div>

                </div>


                {/* LOGIN CARD */}

                <div className="relative bg-[#FFFEFC] rounded-[26px] sm:rounded-[30px] border border-white shadow-[0_25px_80px_rgba(16,37,62,0.13)] overflow-hidden">

                    {/* TOP GOLD ACCENT */}

                    <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-[#A88D62] via-[#E5D1A9] to-[#A88D62]" />


                    {/* CARD INNER */}

                    <div className="px-6 py-4 sm:px-10 sm:py-8 lg:px-12">

                        {/* TOP ICON */}

                        {/* LOGIN HEADING */}

                        <div className="mb-8">

                            {/* ICON LEFT + CENTERED HEADING */}

                            <div className="relative flex items-center justify-center min-h-[65px]">

                                {/* LEFT ICON */}

                                {/* <div className="absolute left-0 sm:left-2 w-[52px] h-[52px] sm:w-[58px] sm:h-[58px] rounded-[17px] bg-[#F2ECE1] border border-[#E6DAC6] flex items-center justify-center">

                                    <FiCommand className="text-[#10253E] text-[25px] sm:text-[27px]" />

                                    <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#C5A779] border-[3px] border-white flex items-center justify-center">

                                        <FiCheckCircle className="text-white text-[10px]" />

                                    </div>

                                </div> */}


                                {/* CENTER HEADING */}

                                <div className="w-full text-center px-[58px]">

                                    <p className="text-[#A88D62] text-[9px] sm:text-[10px] font-bold tracking-[2px] mb-1">

                                        ACCOUNT ACCESS

                                    </p>


                                    <h1 className="font-dancing text-3xl sm:text-5xl font-semibold text-[#10253E]">
                                        Welcome Back
                                    </h1>

                                </div>

                            </div>


                            {/* SUBTITLE CENTER */}

                            <p className="text-center text-[#99938A] text-[15px] sm:text-[13px] mt-2 leading-4">

                                Sign in to access your business workspace.

                            </p>

                        </div>


                        {/* SECURE BADGE */}

                        {/* <div className="flex justify-center mb-2">

                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F3ED] border border-[#EAE3D8]">

                                <span className="w-2 h-2 rounded-full bg-[#718D68]" />

                                <span className="text-[#687B61] text-[9px] font-bold tracking-[1.5px]">
                                    SECURE ENTERPRISE LOGIN
                                </span>

                            </div>

                        </div> */}


                        {/* LOGIN FORM */}

                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* USERNAME */}

                            <div>

                                <label className="block text-[10px] font-bold tracking-[1.8px] text-[#43556A] mb-2.5">
                                    USERNAME
                                </label>

                                <div className="relative group">

                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B19D7E] group-focus-within:text-[#10253E] transition-colors">

                                        <FiUser size={18} />

                                    </div>

                                    <input
                                        type="text"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        placeholder="Enter your username"
                                        autoComplete="username"
                                        required
                                        className="w-full h-[50px] pl-12 pr-4 rounded-xl border border-[#E7E0D5] bg-[#FAF8F4] text-[#10253E] text-sm placeholder:text-[#B6B0A6] outline-none transition-all duration-300 focus:border-[#B39A72] focus:bg-white focus:shadow-[0_0_0_4px_rgba(197,167,121,0.10)]"
                                    />

                                </div>

                            </div>


                            {/* PASSWORD */}

                            <div>

                                <label className="block text-[10px] font-bold tracking-[1.8px] text-[#43556A] mb-2.5">
                                    PASSWORD
                                </label>

                                <div className="relative group">

                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B19D7E] group-focus-within:text-[#10253E] transition-colors">

                                        <FiLock size={18} />

                                    </div>

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        required
                                        className="w-full h-[50px] pl-12 pr-12 rounded-xl border border-[#E7E0D5] bg-[#FAF8F4] text-[#10253E] text-sm placeholder:text-[#B6B0A6] outline-none transition-all duration-300 focus:border-[#B39A72] focus:bg-white focus:shadow-[0_0_0_4px_rgba(197,167,121,0.10)]"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A99C89] hover:text-[#10253E] transition-colors"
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


                            {/* ERROR MESSAGE */}

                            {error && (

                                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 text-center">

                                    {error}

                                </div>

                            )}


                            {/* LOGIN BUTTON */}

                            <button
                                type="submit"
                                disabled={loading}
                                className="group relative overflow-hidden w-full h-[50px] rounded-xl bg-[#10253E] text-white font-semibold text-[13px] tracking-wide flex items-center justify-center gap-3 shadow-[0_10px_25px_rgba(16,37,62,0.18)] hover:bg-[#1B3858] hover:shadow-[0_14px_30px_rgba(16,37,62,0.24)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0 mt-7"
                            >

                                <span className="absolute top-0 left-0 w-[3px] h-full bg-[#C5A779]" />

                                {loading ? (

                                    <>
                                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />

                                        Signing In...
                                    </>

                                ) : (

                                    <>
                                        Sign In To Dashboard

                                        <FiArrowRight className="group-hover:translate-x-1.5 transition-transform" />
                                    </>

                                )}

                            </button>

                        </form>


                        {/* DIVIDER */}

                        <div className="flex items-center gap-4 my-4">

                            <div className="flex-1 h-px bg-[#EAE4DA]" />

                            <span className="text-[#B0A38F] text-[9px] font-bold tracking-[2px]">
                                PROTECTED ACCESS
                            </span>

                            <div className="flex-1 h-px bg-[#EAE4DA]" />

                        </div>


                        {/* SECURITY INFO */}

                        <div className="flex items-center pt-2 justify-center gap-6">

                            <div className="w-10 h-10 shrink-0 rounded-xl bg-[#F2ECE1] border border-[#E7DCC9] flex items-center justify-center">

                                <FiShield className="text-[#10253E] text-lg" />

                            </div>

                            <div>

                                <p className="text-[#10253E] text-xs font-bold">
                                    Secure Authentication
                                </p>

                                <p className="text-[#A29B90] text-[10px] mt-1">
                                    Protected with JWT security.
                                </p>

                            </div>

                            <FiCheckCircle className="text-[#718D68] ml-2" size={19} />

                        </div>

                    </div>


                    {/* BOTTOM GOLD LINE */}

                    <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-[#C5A779] to-transparent" />

                </div>


                {/* BOTTOM FOOTER */}

                <div className="mt-5 text-center">

                    <div className="flex items-center justify-center gap-2 text-[#8a8070]">

                        <FiGlobe size={13} />

                        <span className="text-[10px] tracking-[1px]">
                            JP ZAMBIA BUSINESS MANAGEMENT SYSTEM
                        </span>

                    </div>

                    <p className="text-[#8a8070] text-[9px] mt-3 tracking-wider">
                        © 2026 JP ZAMBIA ERP · ALL RIGHTS RESERVED
                    </p>

                </div>

            </main>

        </div>

    );
};

export default Login;

import React, { useEffect, useState } from "react";

import {
    FiX,
    FiUser,
    FiPhone,
    FiMail,
    FiMapPin,
    FiGlobe,
    FiDollarSign,
    FiSave,
    FiLoader,
    FiUserCheck,
    FiCheckCircle,
    FiShield
} from "react-icons/fi";

const emptyForm = {
    party_name: "",
    contact_person: "",
    mobile: "",
    email: "",
    address: "",
    city: "",
    country: "",
    opening_balance: 0,
    opening_balance_type: "Debit",
    status: "Active"
};

const PartyForm = ({
    isOpen,
    mode,
    initialData,
    loading,
    onClose,
    onSubmit
}) => {

    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});

    useEffect(() => {

        if (isOpen) {

            if (mode === "edit" && initialData) {

                setForm({
                    ...emptyForm,
                    ...initialData,
                    opening_balance: initialData.opening_balance ?? 0
                });

            } else {

                setForm(emptyForm);

            }

            setErrors({});
        }

    }, [isOpen, mode, initialData]);


    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

        setErrors(prev => ({
            ...prev,
            [name]: ""
        }));

    };


    const validate = () => {

        const newErrors = {};

        if (!form.party_name.trim()) {
            newErrors.party_name = "Party name is required.";
        }

        if (!form.mobile.trim()) {
            newErrors.mobile = "Mobile number is required.";
        }

        if (
            form.mobile &&
            !/^\+?[0-9\s-]{7,20}$/.test(form.mobile.trim())
        ) {
            newErrors.mobile = "Enter a valid mobile number.";
        }

        if (
            form.email &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
        ) {
            newErrors.email = "Enter a valid email address.";
        }

        if (
            form.opening_balance === "" ||
            Number(form.opening_balance) < 0 ||
            !Number.isFinite(Number(form.opening_balance))
        ) {
            newErrors.opening_balance = "Enter a valid opening balance.";
        }

        if (!["Debit", "Credit"].includes(form.opening_balance_type)) {
            newErrors.opening_balance_type = "Select balance type.";
        }

        if (!["Active", "Inactive"].includes(form.status)) {
            newErrors.status = "Select a valid status.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };


    const handleSubmit = (e) => {

        e.preventDefault();

        if (!validate()) return;

        const payload = {
            party_name: form.party_name.trim(),
            contact_person: form.contact_person.trim(),
            mobile: form.mobile.trim(),
            email: form.email.trim(),
            address: form.address.trim(),
            city: form.city.trim(),
            country: form.country.trim(),
            opening_balance: Number(form.opening_balance),
            opening_balance_type: form.opening_balance_type,
            status: form.status
        };

        onSubmit(payload);

    };


    if (!isOpen) return null;


    // INPUT STYLE

    const inputClass = (field) => `
        w-full h-10 px-3.5 rounded-lg border
        ${errors[field]
            ? "border-red-300 bg-red-50"
            : "border-[#E7E0D5] bg-[#FAF8F4]"}
        text-[13px] text-[#10253E]
        placeholder:text-[#AAA092]
        outline-none
        focus:border-[#C5A779]
        focus:ring-2 focus:ring-[#C5A779]/20
        focus:bg-white
        transition-all duration-200
    `;


    const labelClass = `
        block text-[11px] font-bold
        uppercase tracking-wide
        text-[#43556A] mb-1.5
    `;


    // SECTION HEADING

    const SectionHeading = ({ icon: Icon, title, subtitle }) => (

        <div className="flex items-center gap-3 mb-4">

            <div className="
                w-9 h-9 rounded-xl
                bg-[#F2ECE1]
                border border-[#E7DCC9]
                flex items-center justify-center
                text-[#A88D62] shrink-0
            ">
                <Icon size={17} />
            </div>

            <div>
                <h3 className="text-sm font-bold text-[#10253E]">
                    {title}
                </h3>

                <p className="text-[10px] text-[#8A8070] mt-0.5">
                    {subtitle}
                </p>
            </div>

        </div>

    );


    return (

        <div className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            p-3 sm:p-5
        ">

            {/* BACKDROP */}

            <div
                className="
                    absolute inset-0
                    bg-[#10253E]/75
                    backdrop-blur-sm
                "
                onClick={loading ? undefined : onClose}
            />


            {/* MODAL */}

            <div className="
                relative w-full max-w-4xl
                max-h-[96vh]
                bg-[#FFFEFC]
                rounded-2xl
                shadow-2xl
                overflow-hidden
                flex flex-col
                border border-[#E7E0D5]
            ">


                {/* GOLD TOP LINE */}

                <div className="
                    h-1 w-full shrink-0
                    bg-gradient-to-r
                    from-[#A88D62]
                    via-[#E5D1A9]
                    to-[#A88D62]
                " />


                {/* HEADER */}

                <div className="
                    px-5 sm:px-7 py-4
                    bg-[#10253E]
                    flex items-center justify-between
                    shrink-0
                ">

                    <div className="flex items-center gap-3">

                        <div className="
                            w-11 h-11 rounded-xl
                            bg-[#C5A779]/15
                            border border-[#C5A779]/30
                            flex items-center justify-center
                            text-[#E5D1A9]
                        ">
                            <FiUser size={21} />
                        </div>

                        <div>

                            <div className="flex items-center gap-2">

                                <h2 className="
                                    text-lg sm:text-xl
                                    font-bold text-white
                                    tracking-wide
                                ">
                                    {mode === "add" ? "Create New Party" : "Update Party"}
                                </h2>

                                

                            </div>

                            <p className="
                                text-[11px]
                                text-[#C8D1DC]
                                mt-1
                            ">
                                Manage party details.
                            </p>

                        </div>

                    </div>


                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="
                            w-9 h-9 rounded-lg
                            border border-white/10
                            text-white/80
                            hover:bg-white/10
                            hover:text-[#E5D1A9]
                            flex items-center justify-center
                            transition-all
                            disabled:opacity-50
                        "
                    >
                        <FiX size={20} />
                    </button>

                </div>


                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="
                        flex-1 min-h-0
                        flex flex-col
                    "
                >

                    {/* FORM CONTENT */}

                    <div className="
                        flex-1 min-h-0
                        overflow-y-auto md:overflow-hidden
                        p-4 sm:p-5
                    ">

                        <div className="
                            grid grid-cols-1
                            md:grid-cols-12
                            gap-5
                            h-full
                        ">


                            {/* LEFT COLUMN */}

                            <div className="
                                md:col-span-7
                                bg-white
                                border border-[#E7E0D5]
                                rounded-xl
                                p-4 sm:p-5
                            ">

                                <SectionHeading
                                    icon={FiUserCheck}
                                    title="Party Information"
                                    subtitle="Basic party and contact details"
                                />


                                <div className="space-y-3.5">


                                    {/* PARTY NAME */}

                                    <div>

                                        <label className={labelClass}>
                                            Party Name <span className="text-red-500">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            name="party_name"
                                            value={form.party_name}
                                            onChange={handleChange}
                                            placeholder="Enter party name"
                                            className={inputClass("party_name")}
                                        />

                                        {errors.party_name && (
                                            <p className="text-[10px] text-red-500 mt-1">
                                                {errors.party_name}
                                            </p>
                                        )}

                                    </div>


                                    {/* CONTACT + MOBILE */}

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                                        <div>

                                            <label className={labelClass}>
                                                Contact Person
                                            </label>

                                            <input
                                                type="text"
                                                name="contact_person"
                                                value={form.contact_person}
                                                onChange={handleChange}
                                                placeholder="Contact person"
                                                className={inputClass("contact_person")}
                                            />

                                        </div>


                                        <div>

                                            <label className={labelClass}>
                                                Mobile Number <span className="text-red-500">*</span>
                                            </label>

                                            <div className="relative">

                                                <FiPhone className="
                                                    absolute left-3 top-1/2
                                                    -translate-y-1/2
                                                    text-[#A88D62]
                                                " />

                                                <input
                                                    type="tel"
                                                    name="mobile"
                                                    value={form.mobile}
                                                    onChange={handleChange}
                                                    placeholder="Mobile number"
                                                    className={`${inputClass("mobile")} pl-9`}
                                                />

                                            </div>

                                            {errors.mobile && (
                                                <p className="text-[10px] text-red-500 mt-1">
                                                    {errors.mobile}
                                                </p>
                                            )}

                                        </div>

                                    </div>


                                    {/* EMAIL */}

                                    <div>

                                        <label className={labelClass}>
                                            Email Address
                                        </label>

                                        <div className="relative">

                                            <FiMail className="
                                                absolute left-3 top-1/2
                                                -translate-y-1/2
                                                text-[#A88D62]
                                            " />

                                            <input
                                                type="email"
                                                name="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                placeholder="example@email.com"
                                                className={`${inputClass("email")} pl-9`}
                                            />

                                        </div>

                                        {errors.email && (
                                            <p className="text-[10px] text-red-500 mt-1">
                                                {errors.email}
                                            </p>
                                        )}

                                    </div>


                                    {/* ADDRESS */}

                                    <div>

                                        <label className={labelClass}>
                                            Address
                                        </label>

                                        <div className="relative">

                                            <FiMapPin className="
                                                absolute left-3 top-3
                                                text-[#A88D62]
                                            " />

                                            <textarea
                                                name="address"
                                                value={form.address}
                                                onChange={handleChange}
                                                rows="2"
                                                placeholder="Enter complete address"
                                                className="
                                                    w-full p-3 pl-9
                                                    rounded-lg
                                                    border border-[#E7E0D5]
                                                    bg-[#FAF8F4]
                                                    text-[13px] text-[#10253E]
                                                    placeholder:text-[#AAA092]
                                                    outline-none
                                                    focus:border-[#C5A779]
                                                    focus:ring-2 focus:ring-[#C5A779]/20
                                                    focus:bg-white
                                                    resize-none
                                                    transition-all
                                                "
                                            />

                                        </div>

                                    </div>


                                    {/* CITY + COUNTRY */}

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                                        <div>

                                            <label className={labelClass}>
                                                City
                                            </label>

                                            <input
                                                type="text"
                                                name="city"
                                                value={form.city}
                                                onChange={handleChange}
                                                placeholder="Enter city"
                                                className={inputClass("city")}
                                            />

                                        </div>


                                        <div>

                                            <label className={labelClass}>
                                                Country
                                            </label>

                                            <div className="relative">

                                                <FiGlobe className="
                                                    absolute left-3 top-1/2
                                                    -translate-y-1/2
                                                    text-[#A88D62]
                                                " />

                                                <input
                                                    type="text"
                                                    name="country"
                                                    value={form.country}
                                                    onChange={handleChange}
                                                    placeholder="Enter country"
                                                    className={`${inputClass("country")} pl-9`}
                                                />

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* RIGHT COLUMN */}

                            <div className="
                                md:col-span-5
                                flex flex-col gap-5
                            ">


                                {/* FINANCIAL INFORMATION */}

                                <div className="
                                    bg-white
                                    border border-[#E7E0D5]
                                    rounded-xl
                                    p-4 sm:p-5
                                ">

                                    <SectionHeading
                                        icon={FiDollarSign}
                                        title="Financial Information"
                                        subtitle="Opening balance configuration"
                                    />


                                    <div className="space-y-4">


                                        {/* OPENING BALANCE */}

                                        <div>

                                            <label className={labelClass}>
                                                Opening Balance
                                            </label>

                                            <div className="relative">

                                                <span className="
                                                    absolute left-3 top-1/2
                                                    -translate-y-1/2
                                                    text-[#A88D62]
                                                    font-bold text-sm
                                                ">
                                                    $
                                                </span>

                                                <input
                                                    type="number"
                                                    name="opening_balance"
                                                    min="0"
                                                    step="0.01"
                                                    value={form.opening_balance}
                                                    onChange={handleChange}
                                                    placeholder="0.00"
                                                    className={`${inputClass("opening_balance")} pl-8`}
                                                />

                                            </div>

                                            {errors.opening_balance && (
                                                <p className="text-[10px] text-red-500 mt-1">
                                                    {errors.opening_balance}
                                                </p>
                                            )}

                                        </div>


                                        {/* BALANCE TYPE */}

                                        <div>

                                            <label className={labelClass}>
                                                Balance Type
                                            </label>

                                            <div className="grid grid-cols-2 gap-2">

                                                {["Debit", "Credit"].map(type => (

                                                    <button
                                                        key={type}
                                                        type="button"
                                                        onClick={() => setForm(prev => ({
                                                            ...prev,
                                                            opening_balance_type: type
                                                        }))}
                                                        className={`
                                                            h-10 rounded-lg
                                                            text-xs font-bold
                                                            border transition-all
                                                            ${
                                                                form.opening_balance_type === type
                                                                    ? type === "Debit"
                                                                        ? "bg-[#10253E] border-[#10253E] text-white shadow-sm"
                                                                        : "bg-[#A88D62] border-[#A88D62] text-white shadow-sm"
                                                                    : "bg-[#FAF8F4] border-[#E7E0D5] text-[#8A8070] hover:border-[#C5A779]"
                                                            }
                                                        `}
                                                    >
                                                        {type}
                                                    </button>

                                                ))}

                                            </div>

                                            {errors.opening_balance_type && (
                                                <p className="text-[10px] text-red-500 mt-1">
                                                    {errors.opening_balance_type}
                                                </p>
                                            )}

                                        </div>

                                    </div>

                                </div>


                                {/* PARTY STATUS */}

                                <div className="
                                    bg-white
                                    border border-[#E7E0D5]
                                    rounded-xl
                                    p-4 sm:p-5
                                ">

                                    <SectionHeading
                                        icon={FiShield}
                                        title="Party Status"
                                        subtitle="Control party account availability"
                                    />


                                    <div className="space-y-2">

                                        {["Active", "Inactive"].map(status => {

                                            const selected = form.status === status;

                                            return (

                                                <button
                                                    key={status}
                                                    type="button"
                                                    onClick={() => setForm(prev => ({
                                                        ...prev,
                                                        status
                                                    }))}
                                                    className={`
                                                        w-full flex items-center
                                                        justify-between
                                                        px-3.5 py-3
                                                        rounded-lg border
                                                        transition-all duration-200
                                                        ${
                                                            selected
                                                                ? status === "Active"
                                                                    ? "bg-emerald-50 border-emerald-300"
                                                                    : "bg-rose-50 border-rose-300"
                                                                : "bg-[#FAF8F4] border-[#E7E0D5] hover:border-[#C5A779]"
                                                        }
                                                    `}
                                                >

                                                    <div className="flex items-center gap-3">

                                                        <span className={`
                                                            w-2.5 h-2.5 rounded-full
                                                            ${status === "Active"
                                                                ? "bg-emerald-500"
                                                                : "bg-rose-500"}
                                                        `} />

                                                        <span className={`
                                                            text-xs font-bold
                                                            ${status === "Active"
                                                                ? "text-emerald-700"
                                                                : "text-rose-700"}
                                                        `}>
                                                            {status}
                                                        </span>

                                                    </div>


                                                    {selected && (
                                                        <FiCheckCircle
                                                            size={17}
                                                            className={
                                                                status === "Active"
                                                                    ? "text-emerald-600"
                                                                    : "text-rose-600"
                                                            }
                                                        />
                                                    )}

                                                </button>

                                            );

                                        })}

                                    </div>

                                    {errors.status && (
                                        <p className="text-[10px] text-red-500 mt-2">
                                            {errors.status}
                                        </p>
                                    )}

                                </div>


                                {/* INFO CARD */}

                                {/* <div className="
                                    rounded-xl
                                    bg-[#F2ECE1]
                                    border border-[#E7DCC9]
                                    p-4
                                    flex items-start gap-3
                                ">

                                    <FiShield className="
                                        text-[#A88D62]
                                        mt-0.5 shrink-0
                                    " size={17} />

                                    <p className="
                                        text-[10px]
                                        leading-relaxed
                                        text-[#6F6659]
                                    ">
                                        Please verify party contact details and
                                        opening balance before saving this record.
                                    </p>

                                </div> */}

                            </div>

                        </div>

                    </div>


                    {/* FOOTER */}

                    <div className="
                        shrink-0
                        px-4 sm:px-6 py-3
                        bg-[#FAF8F4]
                        border-t border-[#E7E0D5]
                        flex items-center justify-between
                        gap-3
                    ">

                        <p className="
                            hidden sm:block
                            text-[10px] text-[#8A8070]
                        ">
                            <span className="text-red-500">*</span> Required fields
                        </p>


                        <div className="flex items-center gap-2 ml-auto">

                            <button
                                type="button"
                                onClick={onClose}
                                disabled={loading}
                                className="
                                    h-10 px-5 rounded-lg
                                    border border-[#E7E0D5]
                                    bg-white
                                    text-[#43556A]
                                    text-xs font-bold
                                    hover:bg-[#F2ECE1]
                                    hover:border-[#C5A779]
                                    transition-all
                                    disabled:opacity-50
                                "
                            >
                                Cancel
                            </button>


                            <button
                                type="submit"
                                disabled={loading}
                                className="
                                    h-10 px-5 rounded-lg
                                    bg-[#10253E]
                                    hover:bg-[#1B3858]
                                    text-white text-xs font-bold
                                    flex items-center justify-center gap-2
                                    shadow-md shadow-[#10253E]/15
                                    border border-[#C5A779]/40
                                    transition-all duration-200
                                    disabled:opacity-60
                                "
                            >

                                {loading ? (

                                    <>
                                        <FiLoader className="animate-spin" size={15} />
                                        Saving...
                                    </>

                                ) : (

                                    <>
                                        <FiSave size={15} className="text-[#E5D1A9]" />

                                        {mode === "add"
                                            ? "Create Party"
                                            : "Update Party"}
                                    </>

                                )}

                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default PartyForm;

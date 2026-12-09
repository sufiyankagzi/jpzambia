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
    FiUserCheck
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
                    opening_balance:
                        initialData.opening_balance ?? 0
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

        if (
            !["Debit", "Credit"].includes(form.opening_balance_type)
        ) {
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


    const inputClass = (field) => `
        w-full h-11 px-4 rounded-xl border
        ${errors[field]
            ? "border-red-300 bg-red-50"
            : "border-slate-200 bg-slate-50"}
        text-sm text-slate-700
        outline-none
        focus:border-slate-400
        focus:ring-2 focus:ring-slate-100
        transition
    `;


    const labelClass = "block text-xs font-semibold text-slate-600 mb-2";


    return (

        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5">

            {/* BACKDROP */}

            <div
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
                onClick={loading ? undefined : onClose}
            />


            {/* MODAL */}

            <div className="relative w-full max-w-3xl max-h-[92vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">

                {/* HEADER */}

                <div className="px-5 sm:px-7 py-5 bg-slate-900 text-white flex items-center justify-between">

                    <div className="flex items-center gap-3">

                        <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">

                            <FiUser size={21} />

                        </div>

                        <div>

                            <h2 className="text-lg font-bold">

                                {mode === "add" ? "Add New Party" : "Edit Party"}

                            </h2>

                            <p className="text-xs text-slate-300 mt-1">

                                {mode === "add"
                                    ? "Enter party information below."
                                    : "Update party information."}

                            </p>

                        </div>

                    </div>


                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center transition disabled:opacity-50"
                    >

                        <FiX size={21} />

                    </button>

                </div>


                {/* FORM BODY */}

                <form
                    onSubmit={handleSubmit}
                    className="flex-1 overflow-y-auto"
                >

                    <div className="p-5 sm:p-7 space-y-6">


                        {/* PARTY INFORMATION */}

                        <div>

                            <div className="flex items-center gap-2 mb-4">

                                <FiUserCheck className="text-slate-700" />

                                <h3 className="text-sm font-bold text-slate-800">
                                    Party Information
                                </h3>

                            </div>


                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                {/* PARTY NAME */}

                                <div className="sm:col-span-2">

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
                                        <p className="text-xs text-red-500 mt-1">
                                            {errors.party_name}
                                        </p>
                                    )}

                                </div>


                                {/* CONTACT PERSON */}

                                <div>

                                    <label className={labelClass}>
                                        Contact Person
                                    </label>

                                    <input
                                        type="text"
                                        name="contact_person"
                                        value={form.contact_person}
                                        onChange={handleChange}
                                        placeholder="Enter contact person"
                                        className={inputClass("contact_person")}
                                    />

                                </div>


                                {/* MOBILE */}

                                <div>

                                    <label className={labelClass}>
                                        Mobile Number <span className="text-red-500">*</span>
                                    </label>

                                    <div className="relative">

                                        <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                                        <input
                                            type="tel"
                                            name="mobile"
                                            value={form.mobile}
                                            onChange={handleChange}
                                            placeholder="Enter mobile number"
                                            className={`${inputClass("mobile")} pl-10`}
                                        />

                                    </div>

                                    {errors.mobile && (
                                        <p className="text-xs text-red-500 mt-1">
                                            {errors.mobile}
                                        </p>
                                    )}

                                </div>


                                {/* EMAIL */}

                                <div className="sm:col-span-2">

                                    <label className={labelClass}>
                                        Email Address
                                    </label>

                                    <div className="relative">

                                        <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                                        <input
                                            type="email"
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            placeholder="example@email.com"
                                            className={`${inputClass("email")} pl-10`}
                                        />

                                    </div>

                                    {errors.email && (
                                        <p className="text-xs text-red-500 mt-1">
                                            {errors.email}
                                        </p>
                                    )}

                                </div>


                                {/* ADDRESS */}

                                <div className="sm:col-span-2">

                                    <label className={labelClass}>
                                        Address
                                    </label>

                                    <div className="relative">

                                        <FiMapPin className="absolute left-3 top-4 text-slate-400" />

                                        <textarea
                                            name="address"
                                            value={form.address}
                                            onChange={handleChange}
                                            rows="3"
                                            placeholder="Enter complete address"
                                            className="w-full p-3 pl-10 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-100 resize-none transition"
                                        />

                                    </div>

                                </div>


                                {/* CITY */}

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


                                {/* COUNTRY */}

                                <div>

                                    <label className={labelClass}>
                                        Country
                                    </label>

                                    <div className="relative">

                                        <FiGlobe className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                                        <input
                                            type="text"
                                            name="country"
                                            value={form.country}
                                            onChange={handleChange}
                                            placeholder="Enter country"
                                            className={`${inputClass("country")} pl-10`}
                                        />

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* FINANCIAL INFORMATION */}

                        <div className="pt-5 border-t border-slate-100">

                            <div className="flex items-center gap-2 mb-4">

                                <FiDollarSign className="text-slate-700" />

                                <h3 className="text-sm font-bold text-slate-800">
                                    Financial Information
                                </h3>

                            </div>


                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div>

                                    <label className={labelClass}>
                                        Opening Balance
                                    </label>

                                    <input
                                        type="number"
                                        name="opening_balance"
                                        min="0"
                                        step="0.01"
                                        value={form.opening_balance}
                                        onChange={handleChange}
                                        placeholder="0.00"
                                        className={inputClass("opening_balance")}
                                    />

                                    {errors.opening_balance && (
                                        <p className="text-xs text-red-500 mt-1">
                                            {errors.opening_balance}
                                        </p>
                                    )}

                                </div>


                                <div>

                                    <label className={labelClass}>
                                        Balance Type
                                    </label>

                                    <select
                                        name="opening_balance_type"
                                        value={form.opening_balance_type}
                                        onChange={handleChange}
                                        className={inputClass("opening_balance_type")}
                                    >

                                        <option value="Debit">
                                            Debit
                                        </option>

                                        <option value="Credit">
                                            Credit
                                        </option>

                                    </select>

                                </div>

                            </div>

                        </div>


                        {/* STATUS */}

                        <div className="pt-5 border-t border-slate-100">

                            <label className={labelClass}>
                                Party Status
                            </label>

                            <div className="flex gap-3">

                                {["Active", "Inactive"].map(status => (

                                    <button
                                        key={status}
                                        type="button"
                                        onClick={() => setForm(prev => ({
                                            ...prev,
                                            status
                                        }))}
                                        className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition ${
                                            form.status === status
                                                ? status === "Active"
                                                    ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                                                    : "bg-rose-50 border-rose-300 text-rose-700"
                                                : "bg-white border-slate-200 text-slate-500"
                                        }`}
                                    >

                                        {status}

                                    </button>

                                ))}

                            </div>

                        </div>

                    </div>


                    {/* FOOTER */}

                    <div className="sticky bottom-0 px-5 sm:px-7 py-4 bg-white border-t border-slate-200 flex items-center justify-end gap-3">

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="h-11 px-5 rounded-xl border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-50 transition disabled:opacity-50"
                        >
                            Cancel
                        </button>


                        <button
                            type="submit"
                            disabled={loading}
                            className="h-11 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition disabled:opacity-60"
                        >

                            {loading ? (

                                <>
                                    <FiLoader className="animate-spin" size={17} />
                                    Saving...
                                </>

                            ) : (

                                <>
                                    <FiSave size={17} />
                                    {mode === "add" ? "Create Party" : "Update Party"}
                                </>

                            )}

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default PartyForm;

import React, { useEffect, useState } from "react";

import {
    FiX,
    FiUser,
    FiMail,
    FiPhone,
    FiLock,
    FiEye,
    FiEyeOff,
    FiShield,
    FiCheck,
    FiLoader,
    FiChevronDown
} from "react-icons/fi";

const emptyForm = {
    full_name: "",
    username: "",
    email: "",
    mobile: "",
    password: "",
    role: "User",
    status: "Active"
};

// PASSWORD FIELD
const PasswordField = ({
    value,
    onChange,
    showPassword,
    onToggle,
    error,
    loading,
    label,
    placeholder,
    required
}) => (
    <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
            {label}
            {required && <span className="ml-1 text-red-500">*</span>}
        </label>

        <div className={`relative flex h-12 items-center rounded-xl border bg-white transition
            ${error
                ? "border-red-400"
                : "border-slate-200 focus-within:border-slate-500 focus-within:ring-2 focus-within:ring-slate-100"
            }`}>

            <FiLock className="ml-4 shrink-0 text-slate-400" size={17} />

            <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                autoComplete="new-password"
                disabled={loading}
                spellCheck={false}
                className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />

            <button
                type="button"
                onClick={onToggle}
                disabled={loading}
                className="mr-4 text-slate-400 hover:text-slate-700"
            >
                {showPassword
                    ? <FiEyeOff size={18} />
                    : <FiEye size={18} />
                }
            </button>
        </div>

        {error && (
            <p className="mt-1.5 text-xs text-red-500">{error}</p>
        )}
    </div>
);

const UserForm = ({
    isOpen,
    mode = "add",
    initialData = null,
    loading = false,
    onClose,
    onSubmit
}) => {

    const [formData, setFormData] = useState({ ...emptyForm });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const isEdit = mode === "edit";

    useEffect(() => {

        if (!isOpen) return;

        if (isEdit && initialData) {

            setFormData({
                full_name: initialData.full_name || "",
                username: initialData.username || "",
                email: initialData.email || "",
                mobile: initialData.mobile || "",
                password: "",
                role: initialData.role || "User",
                status:
                    Number(initialData.status) === 0 ||
                    initialData.status === "Inactive"
                        ? "Inactive"
                        : "Active"
            });

        } else {

            setFormData({ ...emptyForm });

        }

        setErrors({});
        setShowPassword(false);

    }, [isOpen, isEdit, initialData]);

    useEffect(() => {

        if (!isOpen) return;

        const handleEscape = (e) => {
            if (e.key === "Escape" && !loading) onClose();
        };

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("keydown", handleEscape);
        };

    }, [isOpen, loading, onClose]);

    if (!isOpen) return null;

    // INPUT CHANGE
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        setErrors(prev => ({
            ...prev,
            [name]: ""
        }));

    };

    // VALIDATION
    const validateForm = () => {

        const newErrors = {};

        if (!formData.full_name.trim()) {
            newErrors.full_name = "Full name is required";
        }

        if (!formData.username.trim()) {
            newErrors.username = "Username is required";
        } else if (/\s/.test(formData.username)) {
            newErrors.username = "Spaces are not allowed";
        }

        if (
            formData.email &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
        ) {
            newErrors.email = "Enter a valid email address";
        }

        if (
            formData.mobile &&
            !/^[0-9+\-\s()]{7,20}$/.test(formData.mobile)
        ) {
            newErrors.mobile = "Enter a valid mobile number";
        }

        if (!isEdit && !formData.password) {
            newErrors.password = "Password is required";
        }

        if (formData.password && formData.password.length < 8) {
            newErrors.password = "Minimum 8 characters required";
        }

        if (!formData.role) {
            newErrors.role = "Please select a role";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // SUBMIT
    const handleSubmit = (e) => {

        e.preventDefault();

        if (!validateForm()) return;

        const payload = {
            full_name: formData.full_name.trim(),
            username: formData.username.trim(),
            email: formData.email.trim(),
            mobile: formData.mobile.trim(),
            role: formData.role,
            status: formData.status
        };

        if (!isEdit || formData.password) {
            payload.password = formData.password;
        }

        onSubmit(payload);

    };

    // INPUT STYLING
    const inputClass = (field) => `
        h-12 w-full rounded-xl border bg-white px-4
        text-sm text-slate-800 outline-none
        placeholder:text-slate-400
        transition-all duration-200
        focus:border-slate-500 focus:ring-2 focus:ring-slate-100
        disabled:bg-slate-50 disabled:cursor-not-allowed
        ${errors[field] ? "border-red-400" : "border-slate-200"}
    `;

    const labelClass =
        "mb-2 block text-sm font-medium text-slate-700";

    const iconClass =
        "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400";

    const FieldError = ({ field }) => (
        errors[field] && (
            <p className="mt-1.5 text-xs text-red-500">
                {errors[field]}
            </p>
        )
    );

    return (

        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-2 backdrop-blur-[3px] sm:p-5"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget && !loading) onClose();
            }}
        >

            <div className="flex max-h-[94dvh] w-full max-w-[780px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">

                {/* HEADER */}

                <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-8">

                    <div className="flex items-center gap-3">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
                            <FiUser size={20} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-slate-900">
                                {isEdit ? "Edit User" : "Create User"}
                            </h2>

                            <p className="mt-0.5 text-xs text-slate-400">
                                {isEdit
                                    ? "Update account information"
                                    : "Create a new user account"
                                }
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                        <FiX size={20} />
                    </button>

                </div>

                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-7"
                >

                    <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">

                        {/* FULL NAME */}

                        <div className="sm:col-span-2">

                            <label className={labelClass}>
                                Full Name <span className="text-red-500">*</span>
                            </label>

                            <div className="relative">

                                <FiUser className={iconClass} size={17} />

                                <input
                                    type="text"
                                    name="full_name"
                                    value={formData.full_name}
                                    onChange={handleChange}
                                    placeholder="Enter full name"
                                    disabled={loading}
                                    className={`${inputClass("full_name")} pl-11`}
                                />

                            </div>

                            <FieldError field="full_name" />

                        </div>

                        {/* USERNAME */}

                        <div>

                            <label className={labelClass}>
                                Username <span className="text-red-500">*</span>
                            </label>

                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="Enter username"
                                autoComplete="off"
                                disabled={loading}
                                className={inputClass("username")}
                            />

                            <FieldError field="username" />

                        </div>

                        {/* MOBILE */}

                        <div>

                            <label className={labelClass}>
                                Mobile Number
                            </label>

                            <div className="relative">

                                <FiPhone className={iconClass} size={17} />

                                <input
                                    type="tel"
                                    name="mobile"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                    placeholder="Enter mobile number"
                                    disabled={loading}
                                    className={`${inputClass("mobile")} pl-11`}
                                />

                            </div>

                            <FieldError field="mobile" />

                        </div>

                        {/* EMAIL */}

                        <div className="sm:col-span-2">

                            <label className={labelClass}>
                                Email Address
                            </label>

                            <div className="relative">

                                <FiMail className={iconClass} size={17} />

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter email address"
                                    disabled={loading}
                                    className={`${inputClass("email")} pl-11`}
                                />

                            </div>

                            <FieldError field="email" />

                        </div>

                        {/* ROLE */}

                        <div>

                            <label className={labelClass}>
                                User Role <span className="text-red-500">*</span>
                            </label>

                            <div className="relative">

                                <FiShield className={iconClass} size={17} />

                                <select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    disabled={loading}
                                    className={`${inputClass("role")} appearance-none pl-11 pr-10`}
                                >
                                    <option value="Admin">Admin</option>
                                    <option value="User">User</option>
                                    <option value="Viewer">Viewer</option>
                                </select>

                                <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />

                            </div>

                            <FieldError field="role" />

                        </div>

                        {/* STATUS */}

                        <div>

                            <label className={labelClass}>
                                Account Status
                            </label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                disabled={loading}
                                className={inputClass("status")}
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>

                        </div>

                        {/* PASSWORD */}

                        <div className="sm:col-span-2 border-t border-slate-100 pt-5">

                            <PasswordField
                                value={formData.password}
                                onChange={handleChange}
                                showPassword={showPassword}
                                onToggle={() => setShowPassword(prev => !prev)}
                                error={errors.password}
                                loading={loading}
                                label={isEdit ? "New Password" : "Password"}
                                placeholder={
                                    isEdit
                                        ? "Leave blank to keep current password"
                                        : "Enter minimum 8 characters"
                                }
                                required={!isEdit}
                            />

                        </div>

                    </div>

                    {/* FOOTER */}

                    <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="h-11 rounded-xl border border-slate-200 px-7 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-8 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >

                            {loading ? (
                                <>
                                    <FiLoader className="animate-spin" size={17} />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <FiCheck size={17} />
                                    {isEdit ? "Update User" : "Create User"}
                                </>
                            )}

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );
};

export default UserForm;

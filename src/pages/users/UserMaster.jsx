import React, {
    useCallback,
    useEffect,
    useMemo,
    useState
} from "react";

import {
    FiUsers,
    FiUserPlus,
    FiRefreshCw,
    FiAlertCircle
} from "react-icons/fi";

import Swal from "sweetalert2";

// API SERVICES
import {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    changeUserPassword
} from "../../services/userService";

// COMPONENTS
import UserTable from "./components/UserTable";
import UserForm from "./components/UserForm";
import UserView from "./components/UserView";
import UserStats from "./components/UserStats";
import UserFilters from "./components/UserFilters";


const UserMaster = () => {

    // ==============================
    // STATES
    // ==============================

    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(true);
    const [formLoading, setFormLoading] = useState(false);
    const [viewLoading, setViewLoading] = useState(false);

    const [error, setError] = useState("");

    // SEARCH & FILTER
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");

    // PAGINATION
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    // FORM MODAL
    const [showForm, setShowForm] = useState(false);
    const [formMode, setFormMode] = useState("add");
    const [selectedUser, setSelectedUser] = useState(null);

    // VIEW MODAL
    const [showView, setShowView] = useState(false);
    const [viewUser, setViewUser] = useState(null);


    // ==============================
    // LOAD USERS
    // ==============================

    const loadUsers = useCallback(async () => {

        try {

            setLoading(true);
            setError("");

            const response = await getUsers();

            if (response.success) {

                setUsers(
                    Array.isArray(response.data)
                        ? response.data
                        : []
                );

            } else {

                setError(
                    response.message || "Unable to load users."
                );

            }

        } catch (err) {

            console.error("GET USERS ERROR:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load users. Please try again."
            );

        } finally {

            setLoading(false);

        }

    }, []);


    useEffect(() => {
        loadUsers();
    }, [loadUsers]);


    // ==============================
    // FILTER USERS
    // ==============================

    const filteredUsers = useMemo(() => {

        return users.filter((user) => {

            const searchText = search.toLowerCase().trim();

            const matchesSearch =
                !searchText ||
                user.full_name?.toLowerCase().includes(searchText) ||
                user.username?.toLowerCase().includes(searchText) ||
                user.email?.toLowerCase().includes(searchText) ||
                user.mobile?.toString().includes(searchText);

            const matchesRole =
                roleFilter === "All" ||
                user.role === roleFilter;

            const matchesStatus =
                statusFilter === "All" ||
                Number(user.status) === Number(statusFilter);

            return (
                matchesSearch &&
                matchesRole &&
                matchesStatus
            );

        });

    }, [users, search, roleFilter, statusFilter]);


    // RESET PAGE
    useEffect(() => {

        setCurrentPage(1);

    }, [search, roleFilter, statusFilter, pageSize]);


    // ==============================
    // PAGINATION
    // ==============================

    const totalRecords = filteredUsers.length;

    const totalPages = Math.max(
        1,
        Math.ceil(totalRecords / pageSize)
    );

    const paginatedUsers = useMemo(() => {

        const startIndex = (currentPage - 1) * pageSize;

        return filteredUsers.slice(
            startIndex,
            startIndex + pageSize
        );

    }, [filteredUsers, currentPage, pageSize]);


    // ==============================
    // OPEN ADD FORM
    // ==============================

    const handleAdd = () => {

        setFormMode("add");
        setSelectedUser(null);
        setShowForm(true);

    };


    // ==============================
    // OPEN EDIT FORM
    // ==============================

    const handleEdit = (user) => {

        setFormMode("edit");
        setSelectedUser(user);
        setShowForm(true);

    };


    // ==============================
    // CLOSE FORM
    // ==============================

    const handleCloseForm = () => {

        if (formLoading) return;

        setShowForm(false);
        setSelectedUser(null);

    };


    // ==============================
    // SUBMIT FORM
    // ==============================

    const handleSubmit = async (payload) => {

        try {

            setFormLoading(true);

            // ==========================
            // ADD USER
            // ==========================

            if (formMode === "add") {

                await createUser(payload);

                await Swal.fire({
                    icon: "success",
                    title: "User Created",
                    text: "New user created successfully.",
                    confirmButtonColor: "#0f172a"
                });

            }

            // ==========================
            // EDIT USER
            // ==========================

            else {

                const userId = selectedUser.id;

                // PASSWORD SEPARATE
                const newPassword =
                    typeof payload.password === "string"
                        ? payload.password.trim()
                        : "";

                // USER DETAILS
                const updatePayload = {
                    full_name: payload.full_name,
                    username: payload.username,
                    email: payload.email,
                    mobile: payload.mobile,
                    role: payload.role,

                    status:
                        payload.status === "Active" ||
                        Number(payload.status) === 1
                            ? 1
                            : 0
                };


                // UPDATE PASSWORD IF ENTERED
                if (newPassword) {

                    if (newPassword.length < 8) {

                        throw new Error(
                            "Password must contain at least 8 characters."
                        );

                    }

                    await changeUserPassword(
                        userId,
                        newPassword
                    );

                }


                // UPDATE USER DETAILS
                await updateUser(
                    userId,
                    updatePayload
                );


                await Swal.fire({
                    icon: "success",
                    title: "User Updated",
                    text: newPassword
                        ? "User details and password updated successfully."
                        : "User details updated successfully.",
                    confirmButtonColor: "#0f172a"
                });

            }


            // ==========================
            // CLOSE & REFRESH
            // ==========================

            setShowForm(false);
            setSelectedUser(null);

            await loadUsers();

        } catch (err) {

            console.error("SAVE USER ERROR:", err);

            Swal.fire({
                icon: "error",
                title: "Operation Failed",
                text:
                    err.response?.data?.message ||
                    err.message ||
                    "Something went wrong. Please try again.",
                confirmButtonColor: "#0f172a"
            });

        } finally {

            setFormLoading(false);

        }

    };


    // ==============================
    // VIEW USER
    // ==============================

    const handleView = async (user) => {

        try {

            setViewLoading(true);
            setShowView(true);
            setViewUser(user);

            const response = await getUserById(user.id);

            if (response.success) {
                setViewUser(response.data);
            }

        } catch (err) {

            console.error("VIEW USER ERROR:", err);

            setShowView(false);

            Swal.fire({
                icon: "error",
                title: "Unable to Load User",
                text:
                    err.response?.data?.message ||
                    "Could not fetch user details.",
                confirmButtonColor: "#0f172a"
            });

        } finally {

            setViewLoading(false);

        }

    };


    // ==============================
    // CLOSE VIEW
    // ==============================

    const handleCloseView = () => {

        if (viewLoading) return;

        setShowView(false);
        setViewUser(null);

    };


    // ==============================
    // DELETE USER
    // ==============================

    const handleDelete = async (user) => {

        const result = await Swal.fire({

            title: "Delete User?",

            text: `Are you sure you want to delete ${user.full_name}?`,

            icon: "warning",

            showCancelButton: true,

            confirmButtonText: "Yes, Delete",
            cancelButtonText: "Cancel",

            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#64748b",

            reverseButtons: true

        });


        if (!result.isConfirmed) return;


        try {

            await deleteUser(user.id);

            await Swal.fire({
                icon: "success",
                title: "Deleted",
                text: "User deleted successfully.",
                confirmButtonColor: "#0f172a"
            });


            const remainingRecords = totalRecords - 1;

            const newTotalPages = Math.max(
                1,
                Math.ceil(remainingRecords / pageSize)
            );

            if (currentPage > newTotalPages) {
                setCurrentPage(newTotalPages);
            }

            await loadUsers();

        } catch (err) {

            console.error("DELETE USER ERROR:", err);

            Swal.fire({
                icon: "error",
                title: "Delete Failed",
                text:
                    err.response?.data?.message ||
                    "Unable to delete user.",
                confirmButtonColor: "#0f172a"
            });

        }

    };


    // ==============================
    // PAGE CHANGE
    // ==============================

    const handlePageChange = (page) => {

        setCurrentPage(page);

    };


    // ==============================
    // PAGE SIZE CHANGE
    // ==============================

    const handlePageSizeChange = (size) => {

        setPageSize(Number(size));
        setCurrentPage(1);

    };


    // ==============================
    // RENDER
    // ==============================

    return (

        <div className="w-full min-h-screen bg-slate-50 p-3 sm:p-5 lg:p-4">

            {/* PAGE HEADER */}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

                <div className="flex items-center gap-3">

                    <div className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-sm">
                        <FiUsers size={21} />
                    </div>

                    <div>

                        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                            User Management
                        </h1>

                        <p className="text-xs sm:text-sm text-slate-500 mt-1">
                            Manage system users, roles and permissions.
                        </p>

                    </div>

                </div>


                <div className="flex items-center gap-2">

                    <button
                        type="button"
                        onClick={loadUsers}
                        disabled={loading}
                        className="h-11 px-4 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 flex items-center justify-center gap-2 text-sm font-semibold transition disabled:opacity-50"
                    >

                        <FiRefreshCw
                            size={16}
                            className={loading ? "animate-spin" : ""}
                        />

                        <span className="hidden sm:inline">
                            Refresh
                        </span>

                    </button>


                    <button
                        type="button"
                        onClick={handleAdd}
                        className="h-11 px-4 sm:px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center gap-2 text-sm font-semibold shadow-sm transition"
                    >

                        <FiUserPlus size={17} />

                        Add User

                    </button>

                </div>

            </div>


            {/* ERROR MESSAGE */}

            {error && (

                <div className="mb-5 p-4 rounded-xl border border-red-200 bg-red-50 flex items-start gap-3">

                    <FiAlertCircle
                        size={20}
                        className="text-red-600 mt-0.5 shrink-0"
                    />

                    <div className="flex-1">

                        <p className="text-sm font-semibold text-red-700">
                            Unable to load users
                        </p>

                        <p className="text-xs text-red-600 mt-1">
                            {error}
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={loadUsers}
                        className="text-xs font-semibold text-red-700 underline"
                    >
                        Retry
                    </button>

                </div>

            )}


            {/* STATISTICS */}

            <div className="mb-5">
                <UserStats users={users} />
            </div>


            {/* FILTERS */}

            <div className="mb-5">

                <UserFilters
                    search={search}
                    setSearch={setSearch}
                    roleFilter={roleFilter}
                    setRoleFilter={setRoleFilter}
                    statusFilter={statusFilter}
                    setStatusFilter={setStatusFilter}
                />

            </div>


            {/* USER TABLE */}

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                {/* <div className="p-4 sm:p-5 border-b border-slate-100">

                    <h2 className="text-base font-bold text-slate-800">
                        All Users
                    </h2>

                    <p className="text-xs text-slate-500 mt-1">
                        {totalRecords} users found
                    </p>

                </div> */}


                <UserTable
                    users={paginatedUsers}
                    loading={loading}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    pageSize={pageSize}
                    totalRecords={totalRecords}
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onPageChange={handlePageChange}
                    onPageSizeChange={handlePageSizeChange}
                />

            </div>


            {/* ADD / EDIT FORM */}

            <UserForm
                isOpen={showForm}
                mode={formMode}
                initialData={selectedUser}
                loading={formLoading}
                onClose={handleCloseForm}
                onSubmit={handleSubmit}
            />


            {/* VIEW USER */}

            <UserView
                isOpen={showView}
                user={viewUser}
                loading={viewLoading}
                onClose={handleCloseView}
            />

        </div>

    );

};

export default UserMaster;
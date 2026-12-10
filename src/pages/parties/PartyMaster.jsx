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
    getParties,
    getPartyById,
    createParty,
    updateParty,
    deleteParty
} from "../../services/partyServices";

// COMPONENTS
import PartyTable from "./components/PartyTable";
import PartyForm from "./components/PartyForm";
import PartyView from "./components/PartyView";
import PartyStats from "./components/PartyStats";
import PartyFilters from "./components/PartyFilters";


const PartyMaster = () => {

    // STATES
    const [parties, setParties] = useState([]);

    const [loading, setLoading] = useState(true);
    const [formLoading, setFormLoading] = useState(false);
    const [viewLoading, setViewLoading] = useState(false);

    const [error, setError] = useState("");

    // SEARCH & FILTER
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    // PAGINATION
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    // FORM MODAL
    const [showForm, setShowForm] = useState(false);
    const [formMode, setFormMode] = useState("add");
    const [selectedParty, setSelectedParty] = useState(null);

    // VIEW MODAL
    const [showView, setShowView] = useState(false);
    const [viewParty, setViewParty] = useState(null);


    // LOAD PARTIES
    const loadParties = useCallback(async () => {

        try {

            setLoading(true);
            setError("");

            const response = await getParties();

            if (response.success) {

                setParties(
                    Array.isArray(response.data)
                        ? response.data
                        : []
                );

            } else {

                setError(
                    response.message || "Unable to load parties."
                );

            }

        } catch (err) {

            console.error("GET PARTIES ERROR:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load parties. Please try again."
            );

        } finally {

            setLoading(false);

        }

    }, []);


    useEffect(() => {
        loadParties();
    }, [loadParties]);


    // FILTER PARTIES
    const filteredParties = useMemo(() => {

        return parties.filter((party) => {

            const searchText = search.toLowerCase().trim();

            const matchesSearch =
                !searchText ||
                party.party_code?.toLowerCase().includes(searchText) ||
                party.party_name?.toLowerCase().includes(searchText) ||
                party.contact_person?.toLowerCase().includes(searchText) ||
                party.mobile?.toString().includes(searchText) ||
                party.email?.toLowerCase().includes(searchText);

            const matchesStatus =
                statusFilter === "All" ||
                Number(party.status) === Number(statusFilter);

            return matchesSearch && matchesStatus;

        });

    }, [parties, search, statusFilter]);


    // RESET PAGE
    useEffect(() => {

        setCurrentPage(1);

    }, [search, statusFilter, pageSize]);


    // PAGINATION
    const totalRecords = filteredParties.length;

    const totalPages = Math.max(
        1,
        Math.ceil(totalRecords / pageSize)
    );

    const paginatedParties = useMemo(() => {

        const startIndex = (currentPage - 1) * pageSize;

        return filteredParties.slice(
            startIndex,
            startIndex + pageSize
        );

    }, [filteredParties, currentPage, pageSize]);


    // OPEN ADD FORM
    const handleAdd = () => {

        setFormMode("add");
        setSelectedParty(null);
        setShowForm(true);

    };


    // OPEN EDIT FORM
    const handleEdit = (party) => {

        setFormMode("edit");
        setSelectedParty(party);
        setShowForm(true);

    };


    // CLOSE FORM
    const handleCloseForm = () => {

        if (formLoading) return;

        setShowForm(false);
        setSelectedParty(null);

    };


    // SUBMIT FORM
    const handleSubmit = async (payload) => {

        try {

            setFormLoading(true);

            if (formMode === "add") {

                await createParty(payload);

                await Swal.fire({
                    icon: "success",
                    title: "Party Created",
                    text: "New party created successfully.",
                    confirmButtonColor: "#0f172a"
                });

            } else {

                await updateParty(
                    selectedParty.id,
                    payload
                );

                await Swal.fire({
                    icon: "success",
                    title: "Party Updated",
                    text: "Party details updated successfully.",
                    confirmButtonColor: "#0f172a"
                });

            }

            setShowForm(false);
            setSelectedParty(null);

            await loadParties();

        } catch (err) {

            console.error("SAVE PARTY ERROR:", err);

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


    // VIEW PARTY
    const handleView = async (party) => {

        try {

            setViewLoading(true);
            setShowView(true);
            setViewParty(party);

            const response = await getPartyById(party.id);

            if (response.success) {
                setViewParty(response.data);
            }

        } catch (err) {

            console.error("VIEW PARTY ERROR:", err);

            setShowView(false);

            Swal.fire({
                icon: "error",
                title: "Unable to Load Party",
                text:
                    err.response?.data?.message ||
                    "Could not fetch party details.",
                confirmButtonColor: "#0f172a"
            });

        } finally {

            setViewLoading(false);

        }

    };


    // CLOSE VIEW
    const handleCloseView = () => {

        if (viewLoading) return;

        setShowView(false);
        setViewParty(null);

    };


    // DELETE PARTY
    const handleDelete = async (party) => {

        const result = await Swal.fire({

            title: "Delete Party?",

            text: `Are you sure you want to delete ${party.party_name}?`,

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

            await deleteParty(party.id);

            await Swal.fire({
                icon: "success",
                title: "Deleted",
                text: "Party deleted successfully.",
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

            await loadParties();

        } catch (err) {

            console.error("DELETE PARTY ERROR:", err);

            Swal.fire({
                icon: "error",
                title: "Delete Failed",
                text:
                    err.response?.data?.message ||
                    "Unable to delete party.",
                confirmButtonColor: "#0f172a"
            });

        }

    };


    // PAGE CHANGE
    const handlePageChange = (page) => {
        setCurrentPage(page);
    };


    // PAGE SIZE CHANGE
    const handlePageSizeChange = (size) => {

        setPageSize(Number(size));
        setCurrentPage(1);

    };


    // RENDER
  return (

    <div className="w-full min-h-screen bg-[#F0ECE3] p-3 sm:p-5 lg:p-4">

        {/* PAGE HEADER */}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

            <div className="flex items-center gap-3">

                <div className="relative w-12 h-12 rounded-2xl bg-[#10253E] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(16,37,62,0.18)]">

                    <FiUsers size={22} />

                    <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#C5A779] border-[3px] border-[#F0ECE3]" />

                </div>

                <div>

                    <h1 className="text-xl sm:text-2xl font-bold text-[#10253E]">
                        Party Management
                    </h1>

                    <p className="text-xs sm:text-sm text-[#8A8070] mt-1">
                        Manage customers, suppliers and party information.
                    </p>

                </div>

            </div>


            {/* ACTION BUTTONS */}

            <div className="flex items-center gap-2">

                <button
                    type="button"
                    onClick={loadParties}
                    disabled={loading}
                    className="h-11 px-4 rounded-xl border border-[#E2D6C4] bg-[#FFFEFC] text-[#43556A] hover:bg-[#F2ECE1] hover:border-[#C5A779] flex items-center justify-center gap-2 text-sm font-semibold transition-all duration-300 disabled:opacity-50"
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
                    className="relative overflow-hidden h-11 px-4 sm:px-5 rounded-xl bg-[#10253E] hover:bg-[#1B3858] text-white flex items-center justify-center gap-2 text-sm font-semibold shadow-[0_8px_20px_rgba(16,37,62,0.16)] hover:shadow-[0_12px_25px_rgba(16,37,62,0.22)] hover:-translate-y-0.5 transition-all duration-300"
                >

                    <span className="absolute top-0 left-0 w-[3px] h-full bg-[#C5A779]" />

                    <FiUserPlus size={17} />

                    Add Party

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
                        Unable to load parties
                    </p>

                    <p className="text-xs text-red-600 mt-1">
                        {error}
                    </p>

                </div>

                <button
                    type="button"
                    onClick={loadParties}
                    className="text-xs font-semibold text-red-700 underline"
                >
                    Retry
                </button>

            </div>

        )}


        {/* STATISTICS */}

        <div className="mb-5">
            <PartyStats parties={parties} />
        </div>


        {/* FILTERS */}

        <div className="mb-5">

            <PartyFilters
                search={search}
                setSearch={setSearch}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
            />

        </div>


        {/* PARTY TABLE */}

        <div className="relative bg-[#FFFEFC] rounded-2xl border border-[#E7E0D5] shadow-[0_10px_35px_rgba(16,37,62,0.06)] overflow-hidden">

            {/* GOLD TOP ACCENT */}

            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#A88D62] via-[#E5D1A9] to-[#A88D62]" />

            <PartyTable
                parties={paginatedParties}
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

        <PartyForm
            isOpen={showForm}
            mode={formMode}
            initialData={selectedParty}
            loading={formLoading}
            onClose={handleCloseForm}
            onSubmit={handleSubmit}
        />


        {/* VIEW PARTY */}

        <PartyView
            isOpen={showView}
            party={viewParty}
            loading={viewLoading}
            onClose={handleCloseView}
        />

    </div>

);

};

export default PartyMaster;
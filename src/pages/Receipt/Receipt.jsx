import React, { useEffect, useMemo, useState } from "react";
import Swal from "sweetalert2";

import {
    FiPlus,
    FiRefreshCw,
    FiFileText
} from "react-icons/fi";

// COMPONENTS
import ReceiptStats from "./components/ReceiptStats";
import ReceiptFilters from "./components/ReceiptFilters";
import ReceiptTable from "./components/ReceiptTable";
import ReceiptForm from "./components/ReceiptForm";
import ReceiptView from "./components/ReceiptView";
import ReceiptPagination from "./components/ReceiptPagination";

// SERVICES
import {
    getReceipts,
    getReceiptById,
    createReceipt,
    updateReceipt,
    deleteReceipt
} from "../../services/receiptService";

import { getParties } from "../../services/partyServices";


const initialFilters = {
    search: "",
    partyid: "",
    paymentmode: "",
    fromdate: "",
    todate: ""
};

const Receipt = () => {

    // =====================================
    // STATES
    // =====================================

    const [receipts, setReceipts] = useState([]);
    const [parties, setParties] = useState([]);

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isViewOpen, setIsViewOpen] = useState(false);

    const [editingReceipt, setEditingReceipt] = useState(null);
    const [selectedReceipt, setSelectedReceipt] = useState(null);

    const [filters, setFilters] = useState(initialFilters);

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);


    // =====================================
    // FETCH RECEIPTS
    // =====================================

    const fetchReceipts = async () => {

        try {

            setLoading(true);

            const result = await getReceipts();

            const records = Array.isArray(result.data)
                ? result.data
                : Array.isArray(result.data?.data)
                    ? result.data.data
                    : [];

            setReceipts(records);

        } catch (error) {

            console.error("Fetch Receipts Error:", error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.message || "Unable to load receipts"
            });

        } finally {

            setLoading(false);

        }
    };


    // =====================================
    // FETCH PARTIES
    // =====================================

    const fetchParties = async () => {

        try {

            const result = await getParties();

            const records = Array.isArray(result.data)
                ? result.data
                : Array.isArray(result.data?.data)
                    ? result.data.data
                    : [];

            setParties(
                records.filter(
                    party => party.status === "Active"
                )
            );

        } catch (error) {

            console.error("Fetch Parties Error:", error);

            Swal.fire({
                icon: "error",
                title: "Party Loading Failed",
                text: error.message || "Unable to load parties"
            });

        }
    };


    // =====================================
    // INITIAL LOAD
    // =====================================

    useEffect(() => {

        fetchReceipts();
        fetchParties();

    }, []);


    // =====================================
    // DATE FORMAT
    // =====================================

    const getDateValue = (date) => {

        if (!date) return "";

        if (typeof date === "string") {
            return date.slice(0, 10);
        }

        const d = new Date(date);

        if (isNaN(d.getTime())) return "";

        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };


    // =====================================
    // FILTER RECEIPTS
    // =====================================

    const filteredReceipts = useMemo(() => {

        return receipts.filter(receipt => {

            const search = filters.search.toLowerCase().trim();

            const matchesSearch =
                !search ||
                String(receipt.receiptno || "").toLowerCase().includes(search) ||
                String(receipt.party_name || "").toLowerCase().includes(search) ||
                String(receipt.mobile || "").toLowerCase().includes(search);

            const matchesParty =
                !filters.partyid ||
                Number(receipt.partyid) === Number(filters.partyid);

            const matchesPayment =
                !filters.paymentmode ||
                receipt.paymentmode === filters.paymentmode;

            const receiptDate = getDateValue(receipt.receiptdate);

            const matchesFromDate =
                !filters.fromdate ||
                receiptDate >= filters.fromdate;

            const matchesToDate =
                !filters.todate ||
                receiptDate <= filters.todate;

            return (
                matchesSearch &&
                matchesParty &&
                matchesPayment &&
                matchesFromDate &&
                matchesToDate
            );

        });

    }, [receipts, filters]);


    // =====================================
    // PAGINATION DATA
    // =====================================

    const totalRecords = filteredReceipts.length;

    const totalPages = Math.max(
        1,
        Math.ceil(totalRecords / pageSize)
    );

    const paginatedReceipts = useMemo(() => {

        const startIndex = (currentPage - 1) * pageSize;

        return filteredReceipts.slice(
            startIndex,
            startIndex + pageSize
        );

    }, [filteredReceipts, currentPage, pageSize]);


    // RESET PAGE ON FILTER CHANGE

    useEffect(() => {

        setCurrentPage(1);

    }, [filters]);


    // HANDLE PAGE CORRECTION

    useEffect(() => {

        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }

    }, [currentPage, totalPages]);


    // =====================================
    // OPEN CREATE FORM
    // =====================================

    const handleAdd = () => {

        setEditingReceipt(null);
        setIsFormOpen(true);

    };


    // =====================================
    // OPEN EDIT FORM
    // =====================================

    const handleEdit = (receipt) => {

        setEditingReceipt(receipt);
        setIsFormOpen(true);

    };


    // =====================================
    // CLOSE FORM
    // =====================================

    const handleCloseForm = () => {

        setIsFormOpen(false);
        setEditingReceipt(null);

    };


    // =====================================
    // CREATE / UPDATE RECEIPT
    // =====================================

    const handleSubmit = async (formData) => {

        try {

            setSaving(true);

            if (editingReceipt) {

                await updateReceipt(
                    editingReceipt.id,
                    formData
                );

                await Swal.fire({
                    icon: "success",
                    title: "Updated!",
                    text: "Receipt updated successfully",
                    timer: 1500,
                    showConfirmButton: false
                });

            } else {

                const result = await createReceipt(formData);

                await Swal.fire({
                    icon: "success",
                    title: "Created!",
                    html: `
                        Receipt created successfully.<br/>
                        <strong>Receipt No: ${result.data?.receiptno || ""}</strong>
                    `,
                    timer: 2000,
                    showConfirmButton: false
                });

            }

            handleCloseForm();

            await fetchReceipts();

        } catch (error) {

            console.error("Save Receipt Error:", error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.message || "Unable to save receipt"
            });

        } finally {

            setSaving(false);

        }
    };


    // =====================================
    // VIEW RECEIPT
    // =====================================

    const handleView = async (receipt) => {

        try {

            const result = await getReceiptById(receipt.id);

            const data = result.data?.data || result.data;

            setSelectedReceipt(data);
            setIsViewOpen(true);

        } catch (error) {

            console.error("View Receipt Error:", error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.message || "Unable to load receipt details"
            });

        }
    };


    // =====================================
    // DELETE RECEIPT
    // =====================================

    const handleDelete = async (receipt) => {

        const result = await Swal.fire({

            title: "Delete Receipt?",

            html: `
                Are you sure you want to delete
                <strong>${receipt.receiptno}</strong>?
            `,

            icon: "warning",

            showCancelButton: true,

            confirmButtonColor: "#DC2626",

            cancelButtonColor: "#64748B",

            confirmButtonText: "Yes, Delete",

            cancelButtonText: "Cancel"

        });

        if (!result.isConfirmed) return;

        try {

            await deleteReceipt(receipt.id);

            await Swal.fire({
                icon: "success",
                title: "Deleted!",
                text: "Receipt deleted successfully",
                timer: 1500,
                showConfirmButton: false
            });

            await fetchReceipts();

        } catch (error) {

            console.error("Delete Receipt Error:", error);

            Swal.fire({
                icon: "error",
                title: "Delete Failed",
                text: error.message || "Unable to delete receipt"
            });

        }
    };


    // =====================================
    // CLEAR FILTERS
    // =====================================

    const handleClearFilters = () => {

        setFilters(initialFilters);
        setCurrentPage(1);

    };


    // =====================================
    // MAIN UI
    // =====================================

    return (

        <div className="min-h-screen bg-[#F8F6F2] p-4 md:p-6">

            {/* =====================================
                PAGE HEADER
            ===================================== */}

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">

                <div className="flex items-center gap-3">

                    <div className="w-12 h-12 rounded-xl bg-[#10253E] flex items-center justify-center shadow-sm">

                        <FiFileText className="text-[#E5D1A9] text-2xl" />

                    </div>

                    <div>

                        <h1 className="text-2xl font-bold text-[#10253E]">
                            Receipt Management
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            Manage and track all received payments
                        </p>

                    </div>

                </div>


                <div className="flex items-center gap-3">

                    <button
                        type="button"
                        onClick={fetchReceipts}
                        disabled={loading}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E7E0D5] bg-white text-[#10253E] font-semibold hover:bg-[#F2ECE1] transition disabled:opacity-50"
                    >

                        <FiRefreshCw className={loading ? "animate-spin" : ""} />

                        Refresh

                    </button>


                    <button
                        type="button"
                        onClick={handleAdd}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#10253E] text-white font-semibold hover:bg-[#1B3858] shadow-sm transition"
                    >

                        <FiPlus size={18} />

                        Add Receipt

                    </button>

                </div>

            </div>


            {/* =====================================
                STATS
            ===================================== */}

            <ReceiptStats receipts={receipts} />


            {/* =====================================
                FILTERS
            ===================================== */}

            <ReceiptFilters
                filters={filters}
                setFilters={setFilters}
                parties={parties}
            />


            {/* =====================================
                TABLE
            ===================================== */}

            <ReceiptTable
                receipts={paginatedReceipts}
                loading={loading}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />


            {/* =====================================
                PAGINATION
            ===================================== */}

            <ReceiptPagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalRecords={totalRecords}
                pageSize={pageSize}
                setCurrentPage={setCurrentPage}
                setPageSize={setPageSize}
            />


            {/* =====================================
                RECEIPT FORM
            ===================================== */}

            <ReceiptForm
                isOpen={isFormOpen}
                onClose={handleCloseForm}
                onSubmit={handleSubmit}
                editingReceipt={editingReceipt}
                parties={parties}
                loading={saving}
            />


            {/* =====================================
                RECEIPT VIEW
            ===================================== */}

            <ReceiptView
                isOpen={isViewOpen}
                onClose={() => {
                    setIsViewOpen(false);
                    setSelectedReceipt(null);
                }}
                receipt={selectedReceipt}
            />

        </div>

    );

};

export default Receipt;
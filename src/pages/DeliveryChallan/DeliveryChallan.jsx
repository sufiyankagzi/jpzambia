
import React, { useEffect, useMemo, useState } from "react";
import Swal from "sweetalert2";

import {
    getDeliveryChallans,
    getDeliveryChallanById,
    createDeliveryChallan,
    updateDeliveryChallan,
    deleteDeliveryChallan,
    uploadChallanAttachments
} from  "../../services/deliveryChallanService"; 

import DeliveryChallanStats from "./components/DeliveryChallanStats";
import DeliveryChallanFilters from "./components/DeliveryChallanFilters";
import DeliveryChallanTable from "./components/DeliveryChallanTable";
import DeliveryChallanForm from "./components/DeliveryChallanForm";
import DeliveryChallanView from "./components/DeliveryChallanView";
import DeliveryChallanPagination from "./components/DeliveryChallanPagination";

const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");


const DeliveryChallan = () => {

    // =====================================
    // STATES
    // =====================================

    const [challans, setChallans] = useState([]);
    const [parties, setParties] = useState([]);

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    const [search, setSearch] = useState("");
    const [partyFilter, setPartyFilter] = useState("");
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [showView, setShowView] = useState(false);

    const [selectedChallan, setSelectedChallan] = useState(null);

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);


    // =====================================
    // DATE FORMAT
    // =====================================

    const getDateValue = (date) => {

        if (!date) return "";

        return String(date).slice(0, 10);

    };


    // =====================================
    // FETCH CHALLANS
    // =====================================

    const fetchChallans = async () => {

        try {

            setLoading(true);

            const response = await getDeliveryChallans();

            setChallans(response.data || []);

        } catch (error) {

            toast.error(error.message || "Unable to load challans");

        } finally {

            setLoading(false);

        }

    };


    // =====================================
    // FETCH PARTIES
    // =====================================

    const fetchParties = async () => {

        try {

            const token =
                localStorage.getItem("token") ||
                sessionStorage.getItem("token");

            const response = await fetch(`${API_URL}/parties`, {
                headers: token
                    ? { Authorization: `Bearer ${token}` }
                    : {}
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to load parties");
            }

            setParties(result.data || []);

        } catch (error) {

            toast.error(error.message || "Unable to load parties");

        }

    };


    // =====================================
    // INITIAL LOAD
    // =====================================

    useEffect(() => {

        fetchChallans();
        fetchParties();

    }, []);


    // =====================================
    // FILTER CHALLANS
    // =====================================

    const filteredChallans = useMemo(() => {

        return challans.filter((item) => {

            const searchText = search.trim().toLowerCase();

            const matchesSearch =
                !searchText ||
                String(item.challanno || "").toLowerCase().includes(searchText) ||
                String(item.party_name || "").toLowerCase().includes(searchText) ||
                String(item.mobile || "").toLowerCase().includes(searchText);

            const matchesParty =
                !partyFilter ||
                String(item.partyid) === String(partyFilter);

            const challanDate = getDateValue(item.challandate);

            const matchesFrom =
                !dateFrom || challanDate >= dateFrom;

            const matchesTo =
                !dateTo || challanDate <= dateTo;

            return (
                matchesSearch &&
                matchesParty &&
                matchesFrom &&
                matchesTo
            );

        });

    }, [challans, search, partyFilter, dateFrom, dateTo]);


    // =====================================
    // PAGINATION
    // =====================================

    const totalPages = Math.max(
        1,
        Math.ceil(filteredChallans.length / itemsPerPage)
    );

    const paginatedChallans = useMemo(() => {

        const startIndex = (currentPage - 1) * itemsPerPage;

        return filteredChallans.slice(
            startIndex,
            startIndex + itemsPerPage
        );

    }, [filteredChallans, currentPage, itemsPerPage]);


    useEffect(() => {

        setCurrentPage(1);

    }, [search, partyFilter, dateFrom, dateTo, itemsPerPage]);


    // =====================================
    // OPEN ADD FORM
    // =====================================

    const handleAdd = () => {

        setSelectedChallan(null);
        setShowForm(true);

    };


    // =====================================
    // OPEN EDIT FORM
    // =====================================

    const handleEdit = async (challanOrId) => {

        try {

            const id = typeof challanOrId === "object"
                ? challanOrId.id
                : challanOrId;

            const response = await getDeliveryChallanById(id);

            setSelectedChallan(response.data);
            setShowView(false);
            setShowForm(true);

        } catch (error) {

            toast.error(error.message || "Unable to load challan");

        }

    };


    // =====================================
    // OPEN VIEW
    // =====================================

    const handleView = async (challanOrId) => {

        try {

            const id = typeof challanOrId === "object"
                ? challanOrId.id
                : challanOrId;

            const response = await getDeliveryChallanById(id);

            setSelectedChallan(response.data);
            setShowForm(false);
            setShowView(true);

        } catch (error) {

            toast.error(error.message || "Unable to load challan details");

        }

    };


    // =====================================
    // CLOSE FORM
    // =====================================

    const handleCloseForm = () => {

        if (saving) return;

        setShowForm(false);
        setSelectedChallan(null);

    };


    // =====================================
    // CLOSE VIEW
    // =====================================

    const handleCloseView = () => {

        setShowView(false);
        setSelectedChallan(null);

    };


    // =====================================
    // SAVE CHALLAN
    // =====================================

    const handleSave = async (formData, files = []) => {

        try {

            setSaving(true);

            let response;

            const payload = {
                challanno: formData.challanno.trim(),
                challandate: formData.challandate,
                partyid: formData.partyid,
                amount: Number(formData.amount || 0),
                remarks: formData.remarks || ""
            };

            if (selectedChallan) {

                response = await updateDeliveryChallan(
                    selectedChallan.id,
                    payload
                );

            } else {

                response = await createDeliveryChallan(payload);

            }


            const challanId = selectedChallan
                ? selectedChallan.id
                : response.data.id;


            // UPLOAD ATTACHMENTS

            if (files.length > 0) {

                await uploadChallanAttachments(challanId, files);

            }


            Swal.fire({
    icon: "success",
    title: "Success",
    text: "Delivery Challan saved successfully!",
    timer: 2000,
    showConfirmButton: false
});

            setShowForm(false);
            setSelectedChallan(null);

            await fetchChallans();

        } catch (error) {

            toast.error(error.message || "Unable to save challan");

        } finally {

            setSaving(false);

        }

    };


    // =====================================
    // DELETE CHALLAN
    // =====================================

    const handleDelete = async (challanOrId) => {

        const id = typeof challanOrId === "object"
            ? challanOrId.id
            : challanOrId;

        const result = await Swal.fire({

            title: "Delete Delivery Challan?",

            text: "This action cannot be undone.",

            icon: "warning",

            showCancelButton: true,

            confirmButtonText: "Yes, Delete",

            cancelButtonText: "Cancel",

            confirmButtonColor: "#10253E",

            cancelButtonColor: "#777777"

        });


        if (!result.isConfirmed) return;


        try {

            await deleteDeliveryChallan(id);

            toast.success("Delivery Challan deleted successfully");

            await fetchChallans();

        } catch (error) {

            toast.error(error.message || "Unable to delete challan");

        }

    };


    // =====================================
    // RESET FILTERS
    // =====================================

    const handleResetFilters = () => {

        setSearch("");
        setPartyFilter("");
        setDateFrom("");
        setDateTo("");
        setCurrentPage(1);

    };


    // =====================================
    // STATS
    // =====================================

    const totalAmount = challans.reduce(
        (sum, item) => sum + Number(item.amount || 0),
        0
    );


    // =====================================
    // RENDER
    // =====================================

    return (

        <div className="min-h-screen bg-[#F2ECE1] p-4 md:p-6">

            {/* HEADER */}

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

                <div>

                    <h1 className="text-2xl md:text-3xl font-bold text-[#10253E]">
                        Delivery Challan
                    </h1>

                    <p className="text-sm text-[#8A8070] mt-1">
                        Manage your delivery challans and attachments
                    </p>

                </div>


                <button
                    type="button"
                    onClick={handleAdd}
                    className="bg-[#10253E] hover:bg-[#1B3858] text-white px-5 py-3 rounded-xl font-semibold shadow-md transition"
                >
                    + Add New Challan
                </button>

            </div>


            {/* STATS */}

            <DeliveryChallanStats
                challans={challans}
                totalAmount={totalAmount}
            />


            {/* FILTERS */}

            <DeliveryChallanFilters
                search={search}
                setSearch={setSearch}
                partyFilter={partyFilter}
                setPartyFilter={setPartyFilter}
                dateFrom={dateFrom}
                setDateFrom={setDateFrom}
                dateTo={dateTo}
                setDateTo={setDateTo}
                parties={parties}
                onReset={handleResetFilters}
                onRefresh={fetchChallans}
                loading={loading}
            />


            {/* TABLE */}

            <DeliveryChallanTable
                challans={paginatedChallans}
                loading={loading}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />


            {/* PAGINATION */}

            <DeliveryChallanPagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalRecords={filteredChallans.length}
                itemsPerPage={itemsPerPage}
                setCurrentPage={setCurrentPage}
                setItemsPerPage={setItemsPerPage}
            />


            {/* ADD / EDIT FORM */}

            <DeliveryChallanForm
                isOpen={showForm}
                challan={selectedChallan}
                parties={parties}
                saving={saving}
                onClose={handleCloseForm}
                onSave={handleSave}
            />


            {/* VIEW MODAL */}

            <DeliveryChallanView
                isOpen={showView}
                challan={selectedChallan}
                onClose={handleCloseView}
            />

        </div>

    );

};

export default DeliveryChallan;

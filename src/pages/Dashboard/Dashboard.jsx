import React, { useEffect, useMemo, useState } from "react";

import {
    FiUsers,
    FiUserCheck,
    FiTruck,
    FiDollarSign,
    FiSearch,
    FiRefreshCw,
    FiAlertCircle,
    FiArrowUpRight,
    FiArrowDownRight,
    FiActivity,
    FiFileText,
    FiDownload
} from "react-icons/fi";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

// API BASE URL
const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const Dashboard = () => {

    const [users, setUsers] = useState([]);
    const [parties, setParties] = useState([]);
    const [challans, setChallans] = useState([]);
    const [receipts, setReceipts] = useState([]);

    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // AUTH TOKEN
    const getToken = () => {

        let userToken = "";

        try {
            const userData = JSON.parse(
                localStorage.getItem("user") || "{}"
            );

            userToken =
                userData.token ||
                userData.accessToken ||
                "";
        } catch {
            userToken = "";
        }

        return (
            localStorage.getItem("token") ||
            sessionStorage.getItem("token") ||
            userToken
        );
    };

    // NUMBER FORMAT
    const formatAmount = (value) => {

        return Number(value || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    // FETCH ALL RECORDS
    const fetchAllRecords = async (endpoint, headers) => {

        let allRecords = [];
        let page = 1;
        let totalPages = 1;

        do {

            const response = await fetch(
                `${API_URL}/${endpoint}?page=${page}&limit=1000`,
                { headers }
            );

            if (!response.ok) {
                throw new Error(
                    `Unable to load ${endpoint} data.`
                );
            }

            const result = await response.json();

            let records = [];

            if (Array.isArray(result)) {
                records = result;
            } else if (Array.isArray(result.data)) {
                records = result.data;
            } else if (Array.isArray(result.data?.data)) {
                records = result.data.data;
            }

            allRecords = [...allRecords, ...records];

            totalPages =
                result.pagination?.totalPages ||
                result.data?.pagination?.totalPages ||
                1;

            page++;

        } while (page <= totalPages);

        return allRecords;
    };

    // LOAD DASHBOARD DATA
    const fetchDashboardData = async () => {

        try {

            setLoading(true);
            setError("");

            const token = getToken();

            const headers = {
                "Content-Type": "application/json",
                ...(token && {
                    Authorization: `Bearer ${token}`
                })
            };

           const [
    usersData,
    partiesData,
    challansData,
    receiptsData
] = await Promise.all([

    fetchAllRecords("users", headers),

    fetchAllRecords("parties", headers),

    fetchAllRecords("delivery-challans", headers),

    fetchAllRecords("receipts", headers)

]);

setUsers(usersData);
setParties(partiesData);
setChallans(challansData);
setReceipts(receiptsData);

            

        } catch (err) {

            console.error("Dashboard Error:", err);

            setError(
                err.message || "Unable to load dashboard data."
            );

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    // PARTY WISE CHALLAN AMOUNTS
    const partyChallanAmounts = useMemo(() => {

        const amounts = {};

        challans.forEach((challan) => {

            const partyId = Number(challan.partyid);

            if (!partyId) return;

            amounts[partyId] =
                (amounts[partyId] || 0) +
                Number(challan.amount || 0);

        });

        return amounts;

    }, [challans]);

    // =====================================
// PARTY WISE RECEIPT AMOUNTS
// =====================================

const partyReceiptAmounts = useMemo(() => {

    const amounts = {};

    receipts.forEach((receipt) => {

        const partyId = Number(receipt.partyid);

        if (!partyId) return;

        amounts[partyId] =
            (amounts[partyId] || 0) +
            Number(receipt.amount || 0);

    });

    return amounts;

}, [receipts]);

    // PARTY ACCOUNT CALCULATION
  // =====================================
// PARTY ACCOUNT CALCULATION
// =====================================

const getPartyAmounts = (party) => {

    const opening = Number(
        party.opening_balance || 0
    );

    const openingType = String(
        party.opening_balance_type || "Debit"
    ).toLowerCase();

    const openingDebit =
        openingType === "debit" ? opening : 0;

    const openingCredit =
        openingType === "credit" ? opening : 0;

    // DELIVERY CHALLAN DEBIT

    const debit =
        partyChallanAmounts[Number(party.id)] || 0;

    // RECEIPT CREDIT

    const receiptCredit =
        partyReceiptAmounts[Number(party.id)] || 0;

    // TOTAL CREDIT INCLUDING OPENING CREDIT

    const credit = openingCredit + receiptCredit;

    // CLOSING BALANCE

    const totalDebit = openingDebit + debit;

    const closing = totalDebit - credit;

    return {
        opening,
        debit,
        credit,
        closing
    };
};

    // SEARCH PARTY
    const filteredParties = useMemo(() => {

        const keyword = search.toLowerCase().trim();

        if (!keyword) return parties;

        return parties.filter((party) => {

            const partyName = String(
                party.party_name || ""
            ).toLowerCase();

            const mobile = String(
                party.mobile || party.mobile_number || ""
            ).toLowerCase();

            return (
                partyName.includes(keyword) ||
                mobile.includes(keyword)
            );

        });

    }, [parties, search]);

    // GRAND TOTAL
    const totals = useMemo(() => {

        return filteredParties.reduce(

            (acc, party) => {

                const amounts = getPartyAmounts(party);

                acc.opening += amounts.opening;
                acc.debit += amounts.debit;
                acc.credit += amounts.credit;
                acc.closing += amounts.closing;

                return acc;

            },

            {
                opening: 0,
                debit: 0,
                credit: 0,
                closing: 0
            }

        );

    }, [filteredParties, partyChallanAmounts, partyReceiptAmounts]);

    // TOTAL OUTSTANDING
   // =====================================
// TOTAL OUTSTANDING
// =====================================

const totalOutstanding = useMemo(() => {

    return parties.reduce((total, party) => {

        const amounts = getPartyAmounts(party);

        // Only positive debit balances are outstanding

        return total + Math.max(0, amounts.closing);

    }, 0);

}, [parties, partyChallanAmounts, partyReceiptAmounts]);

    // TOTAL CHALLAN AMOUNT
    const totalChallanAmount = useMemo(() => {

        return challans.reduce(
            (total, challan) => {
                return total + Number(challan.amount || 0);
            },
            0
        );

    }, [challans]);

    // =====================================
// EXPORT DASHBOARD PDF
// =====================================

const exportDashboardPDF = () => {

    try {

        const doc = new jsPDF({
            orientation: "landscape",
            unit: "mm",
            format: "a4"
        });

        const pageWidth = doc.internal.pageSize.getWidth();

        // TITLE

        doc.setFillColor(16, 37, 62);

        doc.rect(0, 0, pageWidth, 32, "F");

        doc.setTextColor(229, 209, 169);

        doc.setFontSize(19);
        doc.setFont("helvetica", "bold");

        doc.text("JP ZAMBIA ERP", 14, 13);

        doc.setFontSize(13);

        doc.text("DASHBOARD REPORT", 14, 23);

        // REPORT DATE

        doc.setFontSize(9);
        doc.setFont("helvetica", "normal");

        doc.setTextColor(255, 255, 255);

        const reportDate = new Date().toLocaleString("en-GB");

        doc.text(
            `Generated: ${reportDate}`,
            pageWidth - 14,
            19,
            { align: "right" }
        );


        // SUMMARY CARDS

        const summaryY = 40;

        const cardWidth = 85;
        const cardHeight = 22;
        const gap = 7;

        const summaryCards = [

            {
                title: "TOTAL PARTIES",
                value: parties.length.toString()
            },

            {
                title: "DELIVERY CHALLANS",
                value: challans.length.toString()
            },

            {
                title: "TOTAL OUTSTANDING",
                value: `ZMW ${formatAmount(totalOutstanding)}`
            }

        ];

        summaryCards.forEach((card, index) => {

            const x = 14 + index * (cardWidth + gap);

            doc.setFillColor(242, 236, 225);

            doc.roundedRect(
                x,
                summaryY,
                cardWidth,
                cardHeight,
                2,
                2,
                "F"
            );

            doc.setTextColor(138, 128, 112);

            doc.setFontSize(8);
            doc.setFont("helvetica", "bold");

            doc.text(card.title, x + 5, summaryY + 7);

            doc.setTextColor(16, 37, 62);

            doc.setFontSize(12);

            doc.text(card.value, x + 5, summaryY + 16);

        });


        // PARTY ACCOUNT SUMMARY TITLE

        doc.setTextColor(16, 37, 62);

        doc.setFontSize(12);
        doc.setFont("helvetica", "bold");

        doc.text(
            "PARTY ACCOUNT SUMMARY",
            14,
            73
        );


        // TABLE DATA

        const tableRows = filteredParties.map((party) => {

            const amounts = getPartyAmounts(party);

            const status = getStatus(party.status);

            return [

                status.label,

                party.party_name || "-",

                party.mobile || party.mobile_number || "-",

                formatAmount(amounts.opening),

                formatAmount(amounts.debit),

                formatAmount(amounts.credit),

                formatAmount(amounts.closing)

            ];

        });


        // GRAND TOTAL ROW

        tableRows.push([

            "",

            "",

            "GRAND TOTAL",

            formatAmount(totals.opening),

            formatAmount(totals.debit),

            formatAmount(totals.credit),

            formatAmount(totals.closing)

        ]);


        // GENERATE TABLE

        autoTable(doc, {

            startY: 78,

            head: [[
                "Status",
                "Party Name",
                "Mobile",
                "Opening",
                "Debit",
                "Credit",
                "Closing"
            ]],

            body: tableRows,

            theme: "grid",

            margin: {
                left: 14,
                right: 14,
                bottom: 18
            },

            styles: {
                font: "helvetica",
                fontSize: 8,
                cellPadding: 3,
                textColor: [55, 65, 81],
                lineColor: [231, 224, 213],
                lineWidth: 0.2
            },

            headStyles: {
                fillColor: [16, 37, 62],
                textColor: [229, 209, 169],
                fontStyle: "bold"
            },

            alternateRowStyles: {
                fillColor: [250, 249, 246]
            },

            columnStyles: {

                0: { cellWidth: 22 },

                1: { cellWidth: 55 },

                2: { cellWidth: 35 },

                3: { halign: "right" },

                4: { halign: "right" },

                5: { halign: "right" },

                6: { halign: "right" }

            },

            didParseCell: function (data) {

                // GRAND TOTAL ROW

                if (
                    data.section === "body" &&
                    data.row.index === tableRows.length - 1
                ) {

                    data.cell.styles.fillColor = [16, 37, 62];

                    data.cell.styles.textColor = [229, 209, 169];

                    data.cell.styles.fontStyle = "bold";

                }

            },

            didDrawPage: function (data) {

                const pageHeight = doc.internal.pageSize.getHeight();

                // FOOTER

                doc.setFontSize(8);

                doc.setTextColor(138, 128, 112);

                doc.text(
                    "JP Zambia ERP | Dashboard Report",
                    14,
                    pageHeight - 8
                );

                doc.text(
                    `Page ${data.pageNumber}`,
                    pageWidth - 14,
                    pageHeight - 8,
                    { align: "right" }
                );

            }

        });


        // SAVE PDF

        doc.save(
            `JP-Zambia-Dashboard-${new Date().toISOString().slice(0, 10)}.pdf`
        );


    } catch (error) {

        console.error("PDF Export Error:", error);

        alert("Unable to generate PDF. Please try again.");

    }

};
    // STATUS
    const getStatus = (status) => {

        const active =
            Number(status) === 1 ||
            String(status).toLowerCase() === "active";

        return active
            ? {
                label: "Active",
                className: "bg-emerald-50 text-emerald-700 border-emerald-200"
            }
            : {
                label: "Inactive",
                className: "bg-red-50 text-red-600 border-red-200"
            };
    };

    // STAT CARD
    const StatCard = ({
        title,
        value,
        subtitle,
        icon: Icon,
        type = "number"
    }) => (

        <div className="group relative overflow-hidden rounded-2xl border border-[#E8E0D3] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">

            <div className="absolute -right-7 -top-7 h-32 w-32 rounded-full bg-[#F2ECE1] transition duration-500 group-hover:scale-125" />

            <div className="relative flex items-start justify-between">

                <div className="min-w-0">

                    <p className="text-sm font-semibold text-[#8A8070]">
                        {title}
                    </p>

                    <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#10253E] md:text-3xl">

                        {loading ? "..." : (
                            type === "amount"
                                ? `ZMW ${formatAmount(value)}`
                                : value
                        )}

                    </h2>

                    <p className="mt-2 text-xs text-[#A49A8B]">
                        {subtitle}
                    </p>

                </div>

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#10253E] text-2xl text-[#E5D1A9] shadow-md transition group-hover:bg-[#1B3858]">
                    <Icon />
                </div>

            </div>

            <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#A88D62] to-[#E5D1A9]" />

        </div>

    );

    return (

        <div className="min-h-screen bg-[#F7F5F0] p-4 md:p-6 lg:p-8">

            {/* HEADER */}

            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>

                    <div className="flex items-center gap-3">

                        <div className="h-9 w-1 rounded-full bg-[#C5A779]" />

                        <div>

                            <h1 className="text-2xl font-bold tracking-tight text-[#10253E] md:text-3xl">
                                Dashboard
                            </h1>

                            <p className="mt-1 text-sm text-[#8A8070]">
                                Welcome to JP Zambia ERP System
                            </p>

                        </div>

                    </div>

                </div>

                <button
                    onClick={fetchDashboardData}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#10253E] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#1B3858] disabled:cursor-not-allowed disabled:opacity-60"
                >

                    <FiRefreshCw
                        className={loading ? "animate-spin" : ""}
                    />

                    Refresh Data

                </button>
                <button
    onClick={exportDashboardPDF}
    disabled={loading || parties.length === 0}
    className="flex items-center justify-center gap-2 rounded-xl border border-[#C5A779] bg-white px-5 py-3 text-sm font-semibold text-[#10253E] shadow-sm transition hover:bg-[#F2ECE1] disabled:cursor-not-allowed disabled:opacity-50"
>
    <FiDownload size={17} />

    Export PDF
</button>

            </div>

            {/* ERROR */}

            {error && (

                <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">

                    <FiAlertCircle className="text-lg" />

                    {error}

                </div>

            )}

            {/* STAT CARDS */}

            {/* STAT CARDS */}

<div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

    <StatCard
        title="Total Parties"
        value={parties.length}
        subtitle="Registered business parties"
        icon={FiUserCheck}
    />

    <StatCard
        title="Delivery Challans"
        value={challans.length}
        subtitle="Total delivery challan entries"
        icon={FiTruck}
    />

    <StatCard
    title="Total Outstanding"
    value={totalOutstanding}
    subtitle="Opening + Challan - Receipts"
    icon={FiDollarSign}
    type="amount"
/>

</div>

           

            {/* PARTY ACCOUNT SUMMARY */}

            <div className="overflow-hidden rounded-2xl border border-[#E8E0D3] bg-white shadow-sm">

                {/* TABLE HEADER */}

                <div className="flex flex-col gap-4 border-b border-[#E8E0D3] p-5 md:flex-row md:items-center md:justify-between">

                    <div>

                        <div className="flex items-center gap-2">

                            <div className="h-6 w-1 rounded-full bg-[#C5A779]" />

                            <h2 className="text-lg font-bold text-[#10253E]">
                                Party Account Summary
                            </h2>

                        </div>

                        <p className="mt-2 text-xs text-[#8A8070]">
                            Opening balance, delivery challans and received payments
                        </p>

                    </div>

                    {/* SEARCH */}

                    <div className="relative w-full md:w-80">

                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A49A8B]" />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search party name or mobile..."
                            className="w-full rounded-xl border border-[#E8E0D3] bg-[#FAF9F6] py-3 pl-11 pr-4 text-sm text-[#10253E] outline-none transition placeholder:text-[#A49A8B] focus:border-[#C5A779] focus:ring-2 focus:ring-[#C5A779]/20"
                        />

                    </div>

                </div>

                {/* TABLE INFO */}

                <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF9F6] px-5 py-3">

                    <p className="text-xs font-medium text-[#8A8070]">

                        Showing{" "}

                        <span className="font-bold text-[#10253E]">
                            {filteredParties.length}
                        </span>

                        {" "}of{" "}

                        <span className="font-bold text-[#10253E]">
                            {parties.length}
                        </span>

                        {" "}parties

                    </p>

                    <p className="text-xs font-semibold text-[#A88D62]">
                        Currency: ZMW
                    </p>

                </div>

                {/* TABLE */}

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[950px] border-collapse text-left">

                        <thead>

                            <tr className="bg-[#10253E] text-xs uppercase tracking-wider text-[#E5D1A9]">

                                <th className="px-5 py-4 font-semibold">
                                    Status
                                </th>

                                <th className="px-5 py-4 font-semibold">
                                    Party Name
                                </th>

                                <th className="px-5 py-4 font-semibold">
                                    Mobile
                                </th>

                                <th className="px-5 py-4 text-right font-semibold">
                                    Opening
                                </th>

                                <th className="px-5 py-4 text-right font-semibold">
                                    Debit
                                </th>

                                <th className="px-5 py-4 text-right font-semibold">
                                    Credit
                                </th>

                                <th className="px-5 py-4 text-right font-semibold">
                                    Closing
                                </th>

                            </tr>

                        </thead>

                        <tbody className="divide-y divide-[#F0EBE2]">

                            {loading && parties.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan={7}
                                        className="px-5 py-12 text-center text-sm text-[#8A8070]"
                                    >
                                        Loading party records...
                                    </td>

                                </tr>

                            ) : filteredParties.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan={7}
                                        className="px-5 py-12 text-center text-sm text-[#8A8070]"
                                    >
                                        No party records found.
                                    </td>

                                </tr>

                            ) : (

                                filteredParties.map((party, index) => {

                                    const status = getStatus(party.status);

                                    const amounts = getPartyAmounts(party);

                                    return (

                                        <tr
                                            key={party.id || index}
                                            className="transition hover:bg-[#FAF8F3]"
                                        >

                                            {/* STATUS */}

                                            <td className="whitespace-nowrap px-5 py-4">

                                                <span
                                                    className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${status.className}`}
                                                >
                                                    {status.label}
                                                </span>

                                            </td>

                                            {/* PARTY NAME */}

                                            <td className="px-5 py-4">

                                                <p className="font-semibold text-[#10253E]">
                                                    {party.party_name || "-"}
                                                </p>

                                                <p className="mt-1 text-xs text-[#A49A8B]">
                                                    {party.city || party.country || ""}
                                                </p>

                                            </td>

                                            {/* MOBILE */}

                                            <td className="whitespace-nowrap px-5 py-4 text-sm text-[#6F6A60]">
                                                {party.mobile || party.mobile_number || "-"}
                                            </td>

                                            {/* OPENING */}

                                            <td className="whitespace-nowrap px-5 py-4 text-right text-sm font-medium text-[#10253E]">
                                                {formatAmount(amounts.opening)}
                                            </td>

                                            {/* DEBIT */}

                                            <td className="whitespace-nowrap px-5 py-4 text-right text-sm font-semibold text-emerald-700">

                                                {formatAmount(amounts.debit)}

                                            </td>

                                            {/* CREDIT */}

                                            <td className="whitespace-nowrap px-5 py-4 text-right text-sm font-medium text-red-600">
                                                {formatAmount(amounts.credit)}
                                            </td>

                                            {/* CLOSING */}

                                            <td className="whitespace-nowrap px-5 py-4 text-right text-sm font-bold text-[#10253E]">

                                                {formatAmount(amounts.closing)}

                                            </td>

                                        </tr>

                                    );

                                })

                            )}

                        </tbody>

                        {/* GRAND TOTAL */}

                        <tfoot>

                            <tr className="border-t-2 border-[#C5A779] bg-[#10253E] font-bold text-white">

                                <td
                                    colSpan={3}
                                    className="px-5 py-5 text-right text-sm tracking-wider text-[#E5D1A9]"
                                >
                                    GRAND TOTAL
                                </td>

                                <td className="whitespace-nowrap px-5 py-5 text-right text-sm text-[#E5D1A9]">
                                    {formatAmount(totals.opening)}
                                </td>

                                <td className="whitespace-nowrap px-5 py-5 text-right text-sm text-[#E5D1A9]">
                                    {formatAmount(totals.debit)}
                                </td>

                                <td className="whitespace-nowrap px-5 py-5 text-right text-sm text-[#E5D1A9]">
                                    {formatAmount(totals.credit)}
                                </td>

                                <td className="whitespace-nowrap px-5 py-5 text-right text-sm text-[#E5D1A9]">
                                    {formatAmount(totals.closing)}
                                </td>

                            </tr>

                        </tfoot>

                    </table>

                </div>

                {/* FOOTER */}

                <div className="flex flex-col gap-2 border-t border-[#E8E0D3] bg-[#FAF9F6] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

                    <p className="text-xs text-[#8A8070]">
                        Dashboard data is based on current master and transaction records.
                    </p>

                    <p className="text-xs font-semibold text-[#A88D62]">
                        JP Zambia ERP
                    </p>

                </div>

            </div>

        </div>

    );

};

export default Dashboard;
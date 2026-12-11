import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    FiArrowLeft,
    FiRefreshCw,
    FiCalendar,
    FiPrinter,
    FiFileText,
    FiUser,
    FiPhone,
    FiMapPin,
    FiBookOpen,
    FiFilter
} from "react-icons/fi";

import { getPartyLedgerById } from "../../services/partyLedgerServices";

// =====================================
// FORMAT AMOUNT
// =====================================

const formatAmount = (value) => {
    return Number(value || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
};

// =====================================
// FORMAT DATE
// =====================================

const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "-";

    return parsedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
};

// =====================================
// MAIN COMPONENT
// =====================================

const PartyLedgerView = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [party, setParty] = useState(null);
    const [summary, setSummary] = useState({});
    const [transactions, setTransactions] = useState([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    const [appliedFilters, setAppliedFilters] = useState({
        fromDate: "",
        toDate: ""
    });

    // =====================================
    // LOAD PARTY LEDGER
    // =====================================

    const loadLedger = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getPartyLedgerById(id, {
                fromDate: appliedFilters.fromDate,
                toDate: appliedFilters.toDate
            });

            if (response.success) {

                const ledgerData = response.data || {};

                setParty(ledgerData.party || null);
                setSummary(ledgerData.summary || {});
                setTransactions(ledgerData.transactions || []);

            } else {
                setError(
                    response.message || "Unable to load party ledger"
                );
            }

        } catch (err) {

            console.error("Party Ledger View Error:", err);

            setError(
                err.response?.data?.message ||
                "Failed to load party ledger"
            );

            setParty(null);
            setSummary({});
            setTransactions([]);

        } finally {
            setLoading(false);
        }

    }, [id, appliedFilters]);

    useEffect(() => {
        loadLedger();
    }, [loadLedger]);

    // =====================================
    // APPLY DATE FILTER
    // =====================================

    const handleApplyFilter = () => {

        if (fromDate && toDate && fromDate > toDate) {
            setError("From Date cannot be greater than To Date.");
            return;
        }

        setAppliedFilters({
            fromDate,
            toDate
        });
    };

    // =====================================
    // RESET FILTER
    // =====================================

    const handleResetFilter = () => {

        setFromDate("");
        setToDate("");

        setAppliedFilters({
            fromDate: "",
            toDate: ""
        });
    };

    // =====================================
    // PRINT
    // =====================================

    const handlePrint = () => {
        window.print();
    };

    // =====================================
// PDF EXPORT
// =====================================

const handlePDFExport = () => {
    if (!party) return;

    const doc = new jsPDF("landscape");

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // =====================================
    // COMPANY DETAILS
    // =====================================

    const company = {
        name: "JP ZAMBIA ERP",
        address: "ADD COMPANY ADDRESS",
        phone: "ADD PHONE NUMBER",
        email: "ADD EMAIL ADDRESS"
    };

    const navy = [26, 39, 62];
    const gold = [197, 167, 121];
    const lightBg = [248, 246, 241];
    const grey = [100, 100, 100];

    const currency = "ZMW";

    const money = (value) => {
        return `${currency} ${formatAmount(value)}`;
    };

    // =====================================
    // CURRENT DATE
    // =====================================

    const today = formatDate(new Date());

    // =====================================
    // STATEMENT PERIOD
    // =====================================

    let statementPeriod = "";

    if (appliedFilters.fromDate || appliedFilters.toDate) {

        const dateFrom = appliedFilters.fromDate
            ? formatDate(appliedFilters.fromDate)
            : "Beginning";

        const dateTo = appliedFilters.toDate
            ? formatDate(appliedFilters.toDate)
            : today;

        statementPeriod = `${dateFrom} To ${dateTo}`;

    } else {

        statementPeriod = `As On ${today}`;

    }

    // =====================================
    // COMPANY HEADER - FIRST PAGE
    // =====================================

    const drawFirstPageHeader = () => {

        doc.setFillColor(...navy);
        doc.rect(0, 0, pageWidth, 36, "F");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(22);
        doc.setTextColor(229, 209, 169);

        doc.text(company.name, 14, 15);

        doc.setFontSize(12);
        doc.setTextColor(255, 255, 255);

        doc.text("PARTY LEDGER STATEMENT", 14, 27);

        // Company details
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(255, 255, 255);

        const details = [
            company.address,
            company.phone,
            company.email
        ].filter(Boolean);

        details.forEach((detail, index) => {

            doc.text(
                detail,
                pageWidth - 14,
                10 + (index * 5),
                { align: "right" }
            );

        });

        // Generated date
        doc.setFontSize(8);

        doc.text(
            `Generated: ${new Date().toLocaleString("en-IN")}`,
            pageWidth - 14,
            30,
            { align: "right" }
        );

        doc.setDrawColor(...gold);
        doc.setLineWidth(1);

        doc.line(
            14,
            40,
            pageWidth - 14,
            40
        );
    };

    // =====================================
    // ADDITIONAL PAGE HEADER
    // =====================================

    const drawAdditionalPageHeader = () => {

        doc.setFillColor(...navy);
        doc.rect(0, 0, pageWidth, 22, "F");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(229, 209, 169);

        doc.text(company.name, 14, 14);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(255, 255, 255);

        doc.text(
            "PARTY LEDGER STATEMENT",
            pageWidth - 14,
            14,
            { align: "right" }
        );

    };

    // =====================================
    // FIRST PAGE
    // =====================================

    drawFirstPageHeader();

    let y = 49;

    // =====================================
    // STATEMENT PERIOD
    // =====================================

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...navy);

    doc.text("STATEMENT PERIOD:", 14, y);

    doc.setFont("helvetica", "normal");

    doc.text(statementPeriod, 57, y);

    y += 9;

    // =====================================
    // PARTY INFORMATION
    // =====================================

    autoTable(doc, {

        startY: y,

        head: [
            ["PARTY INFORMATION", "DETAILS"]
        ],

        body: [
            ["Party Name", party.party_name || "-"],
            ["Contact Person", party.contact_person || "-"],
            ["Mobile", party.mobile || "-"],
            ["Email", party.email || "-"],
            [
                "Address",
                [
                    party.address,
                    party.city,
                    party.country
                ].filter(Boolean).join(", ") || "-"
            ],
            ["Status", party.status || "-"]
        ],

        theme: "grid",

        headStyles: {
            fillColor: navy,
            textColor: [255, 255, 255],
            fontStyle: "bold",
            fontSize: 10
        },

        bodyStyles: {
            fontSize: 9,
            fontStyle: "bold",
            textColor: [40, 40, 40]
        },

        columnStyles: {
            0: {
                cellWidth: 48,
                fontStyle: "bold",
                fillColor: lightBg
            },
            1: {
                fontStyle: "bold"
            }
        },

        styles: {
            cellPadding: 3,
            lineColor: [220, 220, 220],
            lineWidth: 0.2
        },

        margin: {
            left: 14,
            right: 14
        }

    });

    // =====================================
    // ACCOUNT SUMMARY
    // =====================================

    autoTable(doc, {

        startY: doc.lastAutoTable.finalY + 8,

        head: [[
            "Opening Balance",
            "Brought Forward",
            "Total Debit",
            "Total Credit",
            "Closing Balance"
        ]],

        body: [[
            `${money(summary.opening_balance)} ${summary.opening_balance_type || "Debit"}`,
            `${money(summary.brought_forward)} ${summary.brought_forward_type || "Debit"}`,
            money(summary.debit),
            money(summary.credit),
            `${money(summary.closing_balance)} ${summary.closing_balance_type || "Debit"}`
        ]],

        theme: "grid",

        headStyles: {
            fillColor: navy,
            textColor: [255, 255, 255],
            fontStyle: "bold",
            fontSize: 9,
            halign: "center"
        },

        bodyStyles: {
            fontSize: 9,
            fontStyle: "bold",
            textColor: navy,
            halign: "center"
        },

        styles: {
            cellPadding: 4,
            lineColor: [220, 220, 220],
            lineWidth: 0.2
        },

        margin: {
            left: 14,
            right: 14
        }

    });

    // =====================================
    // TRANSACTION HISTORY TITLE
    // =====================================

    let transactionStartY = doc.lastAutoTable.finalY + 12;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...navy);

    doc.text(
        "TRANSACTION HISTORY",
        14,
        transactionStartY
    );

    transactionStartY += 6;

    // =====================================
    // TRANSACTION DATA
    // =====================================

    const transactionRows = [

        [
            "-",
            appliedFilters.fromDate
                ? formatDate(appliedFilters.fromDate)
                : "-",
            "Opening",
            "-",
            "Balance Brought Forward",
            "-",
            "-",
            `${money(summary.brought_forward)} ${summary.brought_forward_type || "Debit"}`
        ],

        ...transactions.map((item, index) => [

            index + 1,

            formatDate(item.date),

            item.transaction_type || "-",

            item.voucher_no || "-",

            item.particulars || "-",

            Number(item.debit || 0) > 0
                ? money(item.debit)
                : "-",

            Number(item.credit || 0) > 0
                ? money(item.credit)
                : "-",

            `${money(item.balance)} ${item.balance_type || ""}`

        ])

    ];

    // =====================================
    // TRANSACTION TABLE
    // =====================================

    autoTable(doc, {

        startY: transactionStartY,

        head: [[
            "#",
            "Date",
            "Type",
            "Voucher No.",
            "Particulars",
            "Debit",
            "Credit",
            "Balance"
        ]],

        body: transactionRows,

        theme: "grid",

        showHead: "everyPage",

        headStyles: {
            fillColor: navy,
            textColor: [255, 255, 255],
            fontStyle: "bold",
            fontSize: 9,
            halign: "center"
        },

        bodyStyles: {
            fontSize: 8,
            textColor: [50, 50, 50],
            cellPadding: 3
        },

        alternateRowStyles: {
            fillColor: lightBg
        },

        styles: {
            lineColor: [220, 220, 220],
            lineWidth: 0.2,
            overflow: "linebreak"
        },

        columnStyles: {
            0: {
                cellWidth: 10,
                halign: "center"
            },
            1: {
                cellWidth: 27
            },
            2: {
                cellWidth: 25
            },
            3: {
                cellWidth: 37
            },
            4: {
                cellWidth: 55
            },
            5: {
                halign: "right"
            },
            6: {
                halign: "right"
            },
            7: {
                halign: "right",
                fontStyle: "bold"
            }
        },

        margin: {
            top: 30,
            left: 14,
            right: 14,
            bottom: 20
        },

        // Important: Header is drawn BEFORE table content
        willDrawPage: () => {

            const currentPage =
                doc.internal.getCurrentPageInfo().pageNumber;

            if (currentPage > 1) {
                drawAdditionalPageHeader();
            }

        }

    });

    // =====================================
    // PAGE FOOTER
    // =====================================

    const totalPages = doc.internal.getNumberOfPages();

    for (let page = 1; page <= totalPages; page++) {

        doc.setPage(page);

        doc.setDrawColor(...gold);
        doc.setLineWidth(0.5);

        doc.line(
            14,
            pageHeight - 14,
            pageWidth - 14,
            pageHeight - 14
        );

        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(...grey);

        doc.text(
            "JP ZAMBIA ERP | Party Ledger Statement",
            14,
            pageHeight - 8
        );

        doc.text(
            `Page ${page} of ${totalPages}`,
            pageWidth - 14,
            pageHeight - 8,
            { align: "right" }
        );

    }

    // =====================================
    // DOWNLOAD PDF
    // =====================================

    const fileName =
        `Party_Ledger_${(party.party_name || "Party")
            .replace(/[^a-z0-9]/gi, "_")}.pdf`;

    doc.save(fileName);

};
    // =====================================
    // BALANCE COLOR
    // =====================================

    const getBalanceColor = (type) => {
        return type === "Credit"
            ? "text-blue-700"
            : "text-green-700";
    };

    // =====================================
    // RENDER
    // =====================================

    return (

        <div className="min-h-full bg-[#F0ECE3] p-3 sm:p-5">

            {/* HEADER */}

            <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div className="flex items-center gap-3">

                    <button
                        onClick={() => navigate("/party-ledger")}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5D1A9] bg-white text-[#10253E] transition hover:bg-[#10253E] hover:text-white"
                        title="Back to Party Ledger"
                    >
                        <FiArrowLeft size={20} />
                    </button>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10253E] text-[#C5A779]">
                        <FiBookOpen size={22} />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold text-[#10253E] sm:text-2xl">
                            Party Ledger
                        </h1>

                        <p className="text-sm text-gray-500">
                            Complete party transaction statement
                        </p>
                    </div>

                </div>

                <div className="flex flex-wrap gap-2">

                    <button
                        onClick={loadLedger}
                        disabled={loading}
                        className="flex items-center gap-2 rounded-lg border border-[#E5D1A9] bg-white px-4 py-2.5 text-sm font-semibold text-[#10253E] transition hover:bg-[#F8F6F1] disabled:opacity-60"
                    >
                        <FiRefreshCw className={loading ? "animate-spin" : ""} />
                        Refresh
                    </button>

                    <button
                        onClick={handlePrint}
                        className="flex items-center gap-2 rounded-lg bg-[#10253E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1c3858]"
                    >
                        <FiPrinter />
                        Print
                    </button>

                    <button
    onClick={handlePDFExport}
    disabled={loading || !party}
    className="flex items-center gap-2 rounded-lg bg-[#C5A779] px-4 py-2.5 text-sm font-semibold text-[#10253E] transition hover:bg-[#E5D1A9] disabled:opacity-60"
>
    <FiFileText />
    Export PDF
</button>

                </div>

            </div>

            {/* ERROR */}

            {error && (

                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {error}
                </div>

            )}

            {/* LOADING */}

            {loading && !party ? (

                <div className="rounded-xl border border-[#E5D1A9] bg-white py-16 text-center text-gray-500 shadow-sm">
                    Loading party ledger...
                </div>

            ) : !party ? (

                <div className="rounded-xl border border-[#E5D1A9] bg-white py-16 text-center shadow-sm">

                    <FiFileText className="mx-auto mb-3 text-4xl text-gray-300" />

                    <p className="font-semibold text-gray-600">
                        Party ledger not found.
                    </p>

                    <button
                        onClick={() => navigate("/party-ledger")}
                        className="mt-4 rounded-lg bg-[#10253E] px-4 py-2 text-sm font-semibold text-white"
                    >
                        Back to Party Ledger
                    </button>

                </div>

            ) : (

                <>

                    {/* PARTY DETAILS */}

                    <div className="mb-5 overflow-hidden rounded-xl border border-[#E5D1A9] bg-white shadow-sm">

                        <div className="flex items-center justify-between bg-[#10253E] px-4 py-3">

                            <h2 className="font-bold text-white">
                                Party Information
                            </h2>

                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                party.status === "Active"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                            }`}>
                                {party.status || "-"}
                            </span>

                        </div>

                        <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4">

                            <div>
                                <p className="mb-1 text-xs text-gray-500">
                                    Party Name
                                </p>

                                <div className="flex items-center gap-2 font-bold text-[#10253E]">
                                    <FiUser className="text-[#C5A779]" />
                                    {party.party_name || "-"}
                                </div>
                            </div>

                            <div>
                                <p className="mb-1 text-xs text-gray-500">
                                    Contact Person
                                </p>

                                <p className="font-semibold text-gray-700">
                                    {party.contact_person || "-"}
                                </p>
                            </div>

                            <div>
                                <p className="mb-1 text-xs text-gray-500">
                                    Mobile
                                </p>

                                <div className="flex items-center gap-2 font-semibold text-gray-700">
                                    <FiPhone className="text-[#C5A779]" />
                                    {party.mobile || "-"}
                                </div>
                            </div>

                            <div>
                                <p className="mb-1 text-xs text-gray-500">
                                    Email
                                </p>

                                <p className="break-all font-semibold text-gray-700">
                                    {party.email || "-"}
                                </p>
                            </div>

                            <div className="sm:col-span-2">

                                <p className="mb-1 text-xs text-gray-500">
                                    Address
                                </p>

                                <div className="flex items-start gap-2 font-semibold text-gray-700">
                                    <FiMapPin className="mt-1 shrink-0 text-[#C5A779]" />
                                    <span>
                                        {[party.address, party.city, party.country]
                                            .filter(Boolean)
                                            .join(", ") || "-"}
                                    </span>
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* SUMMARY CARDS */}

                    <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">

                        {/* OPENING */}

                        <div className="rounded-xl border border-[#E5D1A9] bg-white p-4 shadow-sm">

                            <p className="text-sm text-gray-500">
                                Opening Balance
                            </p>

                            <h2 className="mt-2 text-xl font-bold text-[#10253E]">
                                ₹ {formatAmount(summary.opening_balance)}
                            </h2>

                            <p className="mt-1 text-xs font-semibold text-gray-500">
                                {summary.opening_balance_type || "Debit"}
                            </p>

                        </div>

                        {/* BROUGHT FORWARD */}

                        <div className="rounded-xl border border-[#E5D1A9] bg-white p-4 shadow-sm">

                            <p className="text-sm text-gray-500">
                                Brought Forward
                            </p>

                            <h2 className="mt-2 text-xl font-bold text-[#10253E]">
                                ₹ {formatAmount(summary.brought_forward)}
                            </h2>

                            <p className={`mt-1 text-xs font-semibold ${
                                getBalanceColor(summary.brought_forward_type)
                            }`}>
                                {summary.brought_forward_type || "Debit"}
                            </p>

                        </div>

                        {/* DEBIT */}

                        <div className="rounded-xl border border-[#E5D1A9] bg-white p-4 shadow-sm">

                            <p className="text-sm text-gray-500">
                                Total Debit
                            </p>

                            <h2 className="mt-2 text-xl font-bold text-green-700">
                                ₹ {formatAmount(summary.debit)}
                            </h2>

                        </div>

                        {/* CREDIT */}

                        <div className="rounded-xl border border-[#E5D1A9] bg-white p-4 shadow-sm">

                            <p className="text-sm text-gray-500">
                                Total Credit
                            </p>

                            <h2 className="mt-2 text-xl font-bold text-red-700">
                                ₹ {formatAmount(summary.credit)}
                            </h2>

                        </div>

                        {/* CLOSING */}

                        <div className="rounded-xl border-2 border-[#C5A779] bg-[#10253E] p-4 shadow-sm">

                            <p className="text-sm text-gray-300">
                                Closing Balance
                            </p>

                            <h2 className="mt-2 text-xl font-bold text-white">
                                ₹ {formatAmount(summary.closing_balance)}
                            </h2>

                            <p className={`mt-1 text-xs font-semibold ${
                                summary.closing_balance_type === "Credit"
                                    ? "text-blue-300"
                                    : "text-green-300"
                            }`}>
                                {summary.closing_balance_type || "Debit"}
                            </p>

                        </div>

                    </div>

                    {/* DATE FILTER */}

                    <div className="mb-5 rounded-xl border border-[#E5D1A9] bg-white p-4 shadow-sm">

                        <div className="mb-3 flex items-center gap-2">

                            <FiFilter className="text-[#C5A779]" />

                            <h3 className="font-bold text-[#10253E]">
                                Transaction Date Filter
                            </h3>

                        </div>

                        <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-4">

                            <div>

                                <label className="mb-1 block text-xs font-semibold text-gray-500">
                                    From Date
                                </label>

                                <div className="relative">

                                    <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                                    <input
                                        type="date"
                                        value={fromDate}
                                        onChange={(e) => setFromDate(e.target.value)}
                                        className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#C5A779]"
                                    />

                                </div>

                            </div>

                            <div>

                                <label className="mb-1 block text-xs font-semibold text-gray-500">
                                    To Date
                                </label>

                                <div className="relative">

                                    <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                                    <input
                                        type="date"
                                        value={toDate}
                                        onChange={(e) => setToDate(e.target.value)}
                                        className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#C5A779]"
                                    />

                                </div>

                            </div>

                            <button
                                onClick={handleApplyFilter}
                                disabled={loading}
                                className="rounded-lg bg-[#10253E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1c3858] disabled:opacity-60"
                            >
                                Apply Filter
                            </button>

                            <button
                                onClick={handleResetFilter}
                                disabled={loading}
                                className="rounded-lg border border-[#E5D1A9] px-4 py-2.5 text-sm font-semibold text-[#10253E] transition hover:bg-[#F8F6F1] disabled:opacity-60"
                            >
                                Reset Filter
                            </button>

                        </div>

                    </div>

                    {/* TRANSACTION TABLE */}

                    <div className="overflow-hidden rounded-xl border border-[#E5D1A9] bg-white shadow-sm">

                        <div className="flex flex-col justify-between gap-2 bg-[#10253E] px-4 py-4 sm:flex-row sm:items-center">

                            <div>
                                <h2 className="font-bold text-white">
                                    Transaction History
                                </h2>

                                <p className="mt-1 text-xs text-gray-300">
                                    {transactions.length} transactions found
                                </p>
                            </div>

                            <span className="text-xs text-[#E5D1A9]">
                                {appliedFilters.fromDate || appliedFilters.toDate
                                    ? `${appliedFilters.fromDate || "Beginning"} to ${appliedFilters.toDate || "Today"}`
                                    : "All Transactions"}
                            </span>

                        </div>

                        <div className="overflow-x-auto">

                            <table className="w-full min-w-[950px] text-left text-sm">

                                <thead className="bg-[#F8F6F1] text-[#10253E]">

                                    <tr>
                                        <th className="px-4 py-4">#</th>
                                        <th className="px-4 py-4">Date</th>
                                        <th className="px-4 py-4">Type</th>
                                        <th className="px-4 py-4">Voucher No.</th>
                                        <th className="px-4 py-4">Particulars</th>
                                        <th className="px-4 py-4 text-right">Debit</th>
                                        <th className="px-4 py-4 text-right">Credit</th>
                                        <th className="px-4 py-4 text-right">Balance</th>
                                    </tr>

                                </thead>

                                <tbody className="divide-y divide-gray-100">

                                    {loading ? (

                                        <tr>
                                            <td colSpan="8" className="py-12 text-center text-gray-500">
                                                Loading transactions...
                                            </td>
                                        </tr>

                                    ) : transactions.length === 0 ? (

                                        <tr>
                                            <td colSpan="8" className="py-12 text-center text-gray-500">
                                                No transactions found.
                                            </td>
                                        </tr>

                                    ) : (

                                        <>

                                            {/* BROUGHT FORWARD ROW */}

                                            <tr className="bg-[#FFF9EC]">

                                                <td className="px-4 py-4 text-gray-500">
                                                    -
                                                </td>

                                                <td className="px-4 py-4 font-semibold text-gray-700">
                                                    {appliedFilters.fromDate
                                                        ? formatDate(appliedFilters.fromDate)
                                                        : "-"}
                                                </td>

                                                <td className="px-4 py-4">
                                                    <span className="rounded-full bg-[#E5D1A9] px-3 py-1 text-xs font-bold text-[#10253E]">
                                                        Opening
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4">-</td>

                                                <td className="px-4 py-4 font-semibold text-[#10253E]">
                                                    Balance Brought Forward
                                                </td>

                                                <td className="px-4 py-4 text-right">
                                                    -
                                                </td>

                                                <td className="px-4 py-4 text-right">
                                                    -
                                                </td>

                                                <td className={`px-4 py-4 text-right font-bold ${
                                                    getBalanceColor(summary.brought_forward_type)
                                                }`}>
                                                    {formatAmount(summary.brought_forward)}
                                                    <div className="text-xs">
                                                        {summary.brought_forward_type || "Debit"}
                                                    </div>
                                                </td>

                                            </tr>

                                            {/* TRANSACTIONS */}

                                            {transactions.map((transaction, index) => (

                                                <tr
                                                    key={`${transaction.transaction_type}-${transaction.id}`}
                                                    className="transition hover:bg-[#F8F6F1]"
                                                >

                                                    <td className="px-4 py-4 text-gray-500">
                                                        {index + 1}
                                                    </td>

                                                    <td className="whitespace-nowrap px-4 py-4 text-gray-700">
                                                        {formatDate(transaction.date)}
                                                    </td>

                                                    <td className="px-4 py-4">

                                                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                            transaction.transaction_type === "Receipt"
                                                                ? "bg-blue-100 text-blue-700"
                                                                : "bg-green-100 text-green-700"
                                                        }`}>
                                                            {transaction.transaction_type}
                                                        </span>

                                                    </td>

                                                    <td className="px-4 py-4 font-semibold text-[#10253E]">
                                                        {transaction.voucher_no || "-"}
                                                    </td>

                                                    <td className="max-w-[250px] px-4 py-4 text-gray-600">
                                                        {transaction.particulars || "-"}
                                                    </td>

                                                    <td className="px-4 py-4 text-right font-medium text-green-700">
                                                        {Number(transaction.debit || 0) > 0
                                                            ? formatAmount(transaction.debit)
                                                            : "-"}
                                                    </td>

                                                    <td className="px-4 py-4 text-right font-medium text-red-700">
                                                        {Number(transaction.credit || 0) > 0
                                                            ? formatAmount(transaction.credit)
                                                            : "-"}
                                                    </td>

                                                    <td className={`px-4 py-4 text-right font-bold ${
                                                        getBalanceColor(transaction.balance_type)
                                                    }`}>
                                                        {formatAmount(transaction.balance)}

                                                        <div className="text-xs">
                                                            {transaction.balance_type || ""}
                                                        </div>
                                                    </td>

                                                </tr>

                                            ))}

                                        </>

                                    )}

                                </tbody>

                            </table>

                        </div>

                        {/* TABLE FOOTER */}

                        <div className="flex flex-col justify-between gap-2 border-t border-gray-100 bg-[#F8F6F1] px-4 py-4 sm:flex-row sm:items-center">

                            <p className="text-sm text-gray-500">
                                Total Transactions: {transactions.length}
                            </p>

                            <p className="text-sm font-bold text-[#10253E]">
                                Closing Balance: ₹ {formatAmount(summary.closing_balance)}{" "}
                                {summary.closing_balance_type || "Debit"}
                            </p>

                        </div>

                    </div>

                </>

            )}

        </div>

    );
};

export default PartyLedgerView;
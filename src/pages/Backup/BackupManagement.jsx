import React, { useEffect, useState } from "react";

import {
    FiDatabase,
    FiHardDrive,
    FiDownload,
    FiRefreshCw,
    FiShield,
    FiClock,
    FiCheckCircle,
    FiXCircle,
    FiActivity,
    FiCalendar,
    FiArchive
} from "react-icons/fi";

import Swal from "sweetalert2";
import api from "../../api/axios";

const BackupManagement = () => {

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    const [backupLoading, setBackupLoading] = useState(false);
    const [downloading, setDownloading] = useState("");

    // =====================================
    // GET BACKUP HISTORY
    // =====================================

    const fetchBackupHistory = async () => {
        try {
            setLoading(true);

            const response = await api.get("/backup/history");

            if (response.data.success) {
                setHistory(
                    response.data.data ||
                    response.data.history ||
                    []
                );
            }

        } catch (error) {
            console.error("BACKUP HISTORY ERROR:", error);

            Swal.fire({
                icon: "error",
                title: "Unable to Load History",
                text: error.response?.data?.message || "Something went wrong.",
                confirmButtonColor: "#10253E"
            });

        } finally {
            setLoading(false);
        }
    };


    // =====================================
    // MANUAL BACKUP
    // =====================================

    const handleManualBackup = async () => {

        const result = await Swal.fire({
            title: "Create Manual Backup?",
            text: "Database and attachments backup will be created.",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Yes, Create Backup",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#10253E",
            cancelButtonColor: "#9CA3AF"
        });

        if (!result.isConfirmed) return;

        try {

            setBackupLoading(true);

            Swal.fire({
                title: "Backup In Progress",
                html: "Please wait while database and attachments are being backed up.",
                allowOutsideClick: false,
                allowEscapeKey: false,
                didOpen: () => {
                    Swal.showLoading();
                }
            });

            const response = await api.post("/backup/create");

            Swal.close();

            if (response.data.success) {

                await fetchBackupHistory();

                Swal.fire({
                    icon: "success",
                    title: "Backup Completed!",
                    text: response.data.message || "Backup created successfully.",
                    confirmButtonColor: "#10253E"
                });

            } else {

                Swal.fire({
                    icon: "error",
                    title: "Backup Failed",
                    text: response.data.message || "Backup could not be created.",
                    confirmButtonColor: "#10253E"
                });

            }

        } catch (error) {

            Swal.close();

            console.error("MANUAL BACKUP ERROR:", error);

            Swal.fire({
                icon: "error",
                title: "Backup Failed",
                text: error.response?.data?.message || "Unable to create backup.",
                confirmButtonColor: "#10253E"
            });

            await fetchBackupHistory();

        } finally {
            setBackupLoading(false);
        }
    };


    // =====================================
    // DOWNLOAD BACKUP
    // =====================================

    const handleDownload = async (type, filename) => {

        if (!filename) {
            Swal.fire({
                icon: "warning",
                title: "File Not Available",
                text: "Backup file name is missing.",
                confirmButtonColor: "#10253E"
            });
            return;
        }

        const downloadKey = `${type}-${filename}`;

        try {

            setDownloading(downloadKey);

            const response = await api.get(
                `/backup/download/${type}/${encodeURIComponent(filename)}`,
                {
                    responseType: "blob"
                }
            );

            const blob = new Blob([response.data], {
                type: "application/zip"
            });

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;
            link.download = filename;

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(url);

        } catch (error) {

            console.error("BACKUP DOWNLOAD ERROR:", error);

            Swal.fire({
                icon: "error",
                title: "Download Failed",
                text: "Unable to download backup file.",
                confirmButtonColor: "#10253E"
            });

        } finally {
            setDownloading("");
        }
    };


    // =====================================
    // FORMAT DATE
    // =====================================

    const formatDate = (date) => {

        if (!date) return "-";

        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });
    };


    // =====================================
    // INITIAL LOAD
    // =====================================

    useEffect(() => {
        fetchBackupHistory();
    }, []);


    // =====================================
    // SUMMARY
    // =====================================

    const totalBackups = history.length;

    const successfulBackups = history.filter(
        (item) => item.status === "Success"
    ).length;

    const failedBackups = history.filter(
        (item) => item.status === "Failed"
    ).length;

    const latestBackup = history.length
        ? formatDate(history[0].backupdate)
        : "No Backup Yet";


    // =====================================
    // SUMMARY CARD
    // =====================================

    const SummaryCard = ({
        title,
        value,
        icon: Icon,
        description
    }) => (

        <div className="
            bg-white
            rounded-2xl
            border border-[#E8E3D9]
            shadow-sm
            p-5
            hover:shadow-md
            transition-all
        ">

            <div className="flex items-center justify-between">

                <div>
                    <p className="text-xs font-semibold text-gray-500">
                        {title}
                    </p>

                    <h2 className="text-2xl font-bold text-[#10253E] mt-2">
                        {value}
                    </h2>

                    <p className="text-[11px] text-gray-400 mt-2">
                        {description}
                    </p>
                </div>

                <div className="
                    w-12 h-12
                    rounded-xl
                    bg-[#F5F0E7]
                    text-[#A88D62]
                    flex items-center justify-center
                ">
                    <Icon size={23} />
                </div>

            </div>

        </div>
    );


    return (

        <div className="w-full space-y-6">

            {/* =====================================
                PAGE HEADER
            ===================================== */}

            <div className="
                flex flex-col
                sm:flex-row
                sm:items-center
                sm:justify-between
                gap-4
            ">

                <div>

                    <div className="flex items-center gap-2">

                        <div className="
                            w-10 h-10
                            rounded-xl
                            bg-[#10253E]
                            text-[#E5D1A9]
                            flex items-center justify-center
                        ">
                            <FiDatabase size={21} />
                        </div>

                        <div>

                            <h1 className="text-xl sm:text-2xl font-bold text-[#10253E]">
                                Backup Management
                            </h1>

                            <p className="text-xs text-gray-500 mt-1">
                                Manage database and attachments backup.
                            </p>

                        </div>

                    </div>

                </div>


                <div className="flex gap-2">

                    <button
                        onClick={fetchBackupHistory}
                        disabled={loading}
                        className="
                            flex items-center gap-2
                            px-4 py-2.5
                            rounded-xl
                            border border-[#D9C7A8]
                            text-[#10253E]
                            text-xs font-semibold
                            hover:bg-[#F5F0E7]
                            disabled:opacity-50
                        "
                    >

                        <FiRefreshCw className={loading ? "animate-spin" : ""} />

                        Refresh

                    </button>


                    <button
                        onClick={handleManualBackup}
                        disabled={backupLoading}
                        className="
                            flex items-center gap-2
                            px-4 py-2.5
                            rounded-xl
                            bg-[#10253E]
                            text-white
                            text-xs font-semibold
                            hover:bg-[#1B3858]
                            disabled:opacity-50
                            shadow-md
                        "
                    >

                        <FiDatabase />

                        {backupLoading ? "Creating..." : "Create Backup"}

                    </button>

                </div>

            </div>


            {/* =====================================
                SUMMARY CARDS
            ===================================== */}

            <div className="
                grid
                grid-cols-1
                sm:grid-cols-2
                xl:grid-cols-4
                gap-4
            ">

                <SummaryCard
                    title="Total Backups"
                    value={totalBackups}
                    icon={FiArchive}
                    description="All recorded backups"
                />

                <SummaryCard
                    title="Successful"
                    value={successfulBackups}
                    icon={FiCheckCircle}
                    description="Completed backups"
                />

                <SummaryCard
                    title="Failed"
                    value={failedBackups}
                    icon={FiXCircle}
                    description="Failed backup attempts"
                />

                <SummaryCard
                    title="Latest Backup"
                    value={latestBackup}
                    icon={FiClock}
                    description="Most recent backup date"
                />

            </div>


            {/* =====================================
                BACKUP INFORMATION
            ===================================== */}

            <div className="
                grid
                grid-cols-1
                lg:grid-cols-2
                gap-4
            ">

                {/* DATABASE BACKUP */}

                <div className="
                    bg-white
                    rounded-2xl
                    border border-[#E8E3D9]
                    p-5
                    shadow-sm
                ">

                    <div className="flex items-center gap-3">

                        <div className="
                            w-11 h-11
                            rounded-xl
                            bg-[#EEF2F7]
                            text-[#10253E]
                            flex items-center justify-center
                        ">
                            <FiDatabase size={22} />
                        </div>

                        <div>

                            <h3 className="text-sm font-bold text-[#10253E]">
                                Database Backup
                            </h3>

                            <p className="text-xs text-gray-500 mt-1">
                                TiDB database export in ZIP format.
                            </p>

                        </div>

                    </div>

                    <div className="mt-5 flex items-center gap-2 text-xs text-emerald-600">

                        <FiCheckCircle />

                        Database backup enabled

                    </div>

                </div>


                {/* ATTACHMENTS BACKUP */}

                <div className="
                    bg-white
                    rounded-2xl
                    border border-[#E8E3D9]
                    p-5
                    shadow-sm
                ">

                    <div className="flex items-center gap-3">

                        <div className="
                            w-11 h-11
                            rounded-xl
                            bg-[#F5F0E7]
                            text-[#A88D62]
                            flex items-center justify-center
                        ">
                            <FiHardDrive size={22} />
                        </div>

                        <div>

                            <h3 className="text-sm font-bold text-[#10253E]">
                                Attachments Backup
                            </h3>

                            <p className="text-xs text-gray-500 mt-1">
                                Uploads folder ZIP archive.
                            </p>

                        </div>

                    </div>

                    <div className="mt-5 flex items-center gap-2 text-xs text-emerald-600">

                        <FiCheckCircle />

                        Attachments backup enabled

                    </div>

                </div>

            </div>


            {/* =====================================
                AUTOMATIC BACKUP SCHEDULE
            ===================================== */}

            <div className="
                bg-gradient-to-r
                from-[#10253E]
                to-[#1B3858]
                rounded-2xl
                p-5
                text-white
                shadow-lg
            ">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    <div className="flex items-center gap-3">

                        <div className="
                            w-12 h-12
                            rounded-xl
                            bg-[#C5A779]/20
                            text-[#E5D1A9]
                            flex items-center justify-center
                        ">
                            <FiCalendar size={23} />
                        </div>

                        <div>

                            <h3 className="font-bold text-sm">
                                Automatic Daily Backup
                            </h3>

                            <p className="text-xs text-[#D4DCE6] mt-1">
                                Database and attachments backup schedule
                            </p>

                        </div>

                    </div>


                    <div className="
                        flex items-center gap-3
                        rounded-xl
                        bg-white/10
                        border border-white/10
                        px-5 py-3
                    ">

                        <FiClock className="text-[#E5D1A9]" size={20} />

                        <div>

                            <p className="text-[10px] text-[#D4DCE6]">
                                DAILY SCHEDULE
                            </p>

                            <p className="font-bold text-lg text-[#E5D1A9]">
                                11:35 AM
                            </p>

                        </div>

                    </div>

                </div>

                <div className="flex items-center gap-2 mt-5 text-xs text-emerald-300">

                    <FiActivity />

                    Automatic scheduler configured

                </div>

            </div>


            {/* =====================================
                BACKUP HISTORY
            ===================================== */}

            <div className="
                bg-white
                rounded-2xl
                border border-[#E8E3D9]
                shadow-sm
                overflow-hidden
            ">

                <div className="
                    flex items-center justify-between
                    px-5 py-4
                    border-b border-[#EEE9E0]
                ">

                    <div>

                        <h3 className="text-sm font-bold text-[#10253E]">
                            Backup History
                        </h3>

                        <p className="text-xs text-gray-500 mt-1">
                            Previous database and attachments backups.
                        </p>

                    </div>

                    <span className="
                        px-3 py-1.5
                        rounded-lg
                        bg-[#F5F0E7]
                        text-[#8D7147]
                        text-xs font-semibold
                    ">
                        {history.length} Records
                    </span>

                </div>


                <div className="overflow-x-auto">

                    <table className="w-full min-w-[950px] text-left">

                        <thead className="bg-[#F7F8FA]">

                            <tr className="text-[10px] uppercase tracking-wider text-gray-500">

                                <th className="px-5 py-4">#</th>

                                <th className="px-5 py-4">Backup Date</th>

                                <th className="px-5 py-4">Backup Type</th>

                                <th className="px-5 py-4">Database</th>

                                <th className="px-5 py-4">Attachments</th>

                                <th className="px-5 py-4">Status</th>

                            </tr>

                        </thead>


                        <tbody className="divide-y divide-gray-100">

                            {loading ? (

                                <tr>
                                    <td colSpan="6" className="text-center py-12">

                                        <FiRefreshCw className="animate-spin mx-auto text-[#A88D62]" size={25} />

                                        <p className="text-xs text-gray-500 mt-3">
                                            Loading backup history...
                                        </p>

                                    </td>
                                </tr>

                            ) : history.length === 0 ? (

                                <tr>
                                    <td colSpan="6" className="text-center py-12">

                                        <FiDatabase className="mx-auto text-gray-300" size={35} />

                                        <p className="text-sm font-semibold text-gray-500 mt-3">
                                            No Backup History Found
                                        </p>

                                        <p className="text-xs text-gray-400 mt-1">
                                            Create your first backup to see records here.
                                        </p>

                                    </td>
                                </tr>

                            ) : (

                                history.map((item, index) => (

                                    <tr
                                        key={item.id}
                                        className="hover:bg-[#FAF9F6] transition-colors"
                                    >

                                        <td className="px-5 py-4 text-xs text-gray-500">
                                            {index + 1}
                                        </td>


                                        <td className="px-5 py-4">

                                            <p className="text-xs font-semibold text-[#10253E]">
                                                {formatDate(item.backupdate)}
                                            </p>

                                        </td>


                                        <td className="px-5 py-4">

                                            <span className="
                                                px-3 py-1.5
                                                rounded-lg
                                                bg-[#F5F0E7]
                                                text-[#8D7147]
                                                text-[10px]
                                                font-bold
                                            ">
                                                {item.backuptype}
                                            </span>

                                        </td>


                                        <td className="px-5 py-4">

                                            <div className="flex flex-col gap-1">

                                                <span className="text-xs text-gray-600">
                                                    {item.databasefile || "Not Available"}
                                                </span>

                                                <span className="text-[10px] text-gray-400">
                                                    {item.databasesize || "-"}
                                                </span>

                                                {item.databasefile && (

                                                    <button
                                                        onClick={() => handleDownload("database", item.databasefile)}
                                                        disabled={downloading === `database-${item.databasefile}`}
                                                        className="
                                                            flex items-center gap-1
                                                            text-[11px]
                                                            font-semibold
                                                            text-[#A88D62]
                                                            hover:text-[#10253E]
                                                            disabled:opacity-50
                                                        "
                                                    >

                                                        <FiDownload size={13} />

                                                        {downloading === `database-${item.databasefile}`
                                                            ? "Downloading..."
                                                            : "Download"
                                                        }

                                                    </button>

                                                )}

                                            </div>

                                        </td>


                                        <td className="px-5 py-4">

                                            <div className="flex flex-col gap-1">

                                                <span className="text-xs text-gray-600">
                                                    {item.attachmentsfile || "Not Available"}
                                                </span>

                                                <span className="text-[10px] text-gray-400">
                                                    {item.attachmentssize || "-"}
                                                </span>

                                                {item.attachmentsfile && (

                                                    <button
                                                        onClick={() => handleDownload("attachments", item.attachmentsfile)}
                                                        disabled={downloading === `attachments-${item.attachmentsfile}`}
                                                        className="
                                                            flex items-center gap-1
                                                            text-[11px]
                                                            font-semibold
                                                            text-[#A88D62]
                                                            hover:text-[#10253E]
                                                            disabled:opacity-50
                                                        "
                                                    >

                                                        <FiDownload size={13} />

                                                        {downloading === `attachments-${item.attachmentsfile}`
                                                            ? "Downloading..."
                                                            : "Download"
                                                        }

                                                    </button>

                                                )}

                                            </div>

                                        </td>


                                        <td className="px-5 py-4">

                                            {item.status === "Success" ? (

                                                <span className="
                                                    inline-flex items-center gap-1
                                                    rounded-lg
                                                    bg-emerald-50
                                                    text-emerald-600
                                                    px-3 py-1.5
                                                    text-[10px]
                                                    font-bold
                                                ">

                                                    <FiCheckCircle size={13} />

                                                    Success

                                                </span>

                                            ) : (

                                                <span className="
                                                    inline-flex items-center gap-1
                                                    rounded-lg
                                                    bg-red-50
                                                    text-red-600
                                                    px-3 py-1.5
                                                    text-[10px]
                                                    font-bold
                                                ">

                                                    <FiXCircle size={13} />

                                                    Failed

                                                </span>

                                            )}

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>


            {/* SECURITY NOTE */}

            <div className="
                flex items-start gap-3
                rounded-xl
                border border-[#E8E3D9]
                bg-[#FAF9F6]
                p-4
            ">

                <FiShield className="text-[#A88D62] mt-0.5" size={18} />

                <div>

                    <p className="text-xs font-bold text-[#10253E]">
                        Backup Security
                    </p>

                    <p className="text-[11px] text-gray-500 mt-1 leading-5">
                        Backup operations are restricted to authorized administrators.
                        Keep backup ZIP files in a secure location.
                    </p>

                </div>

            </div>

        </div>

    );

};

export default BackupManagement;
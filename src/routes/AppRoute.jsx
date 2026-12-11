import React from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "../pages/Auth/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import AdminRoute from "./AdminRoute";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

import UserMaster from "../pages/users/UserMaster";
import PartyMaster from "../pages/parties/PartyMaster";
import DeliveryChallan from "../pages/DeliveryChallan/DeliveryChallan";
import Receipt from "../pages/Receipt/Receipt";
import BackupManagement from "../pages/Backup/BackupManagement";
import PartyLedger from "../pages/PartyLedger/PartyLedger";
import PartyLedgerView from "../pages/PartyLedger/PartyLedgerView";

const AppRoute = () => {

    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    return (
        <BrowserRouter>

            <Routes>

                {/* PUBLIC ROUTE */}
                <Route
                    path="/login"
                    element={
                        token && user
                            ? <Navigate to="/admin/dashboard" replace />
                            : <Login />
                    }
                />

                {/* PROTECTED ROUTES */}
                <Route element={<ProtectedRoute />}>

                    <Route path="/" element={<MainLayout />}>

                        <Route
                            path="admin/dashboard"
                            element={<Dashboard />}
                        />

                        <Route
                            path="user-master"
                            element={<UserMaster />}
                        />

                        <Route
                            path="party-master"
                            element={<PartyMaster />}
                        />

                        <Route
                            path="delivery-challan"
                            element={<DeliveryChallan />}
                        />

                        <Route
                            path="receipt"
                            element={<Receipt />}
                        />
                        <Route
                            path="party-ledger"
                            element={<PartyLedger />}
                        />

                        <Route
                            path="party-ledger/:id"
                            element={<PartyLedgerView />}
                        />

                        {/* ADMIN ONLY */}
                        <Route element={<AdminRoute />}>
                            <Route
                                path="backup-management"
                                element={<BackupManagement />}
                            />
                        </Route>

                    </Route>

                </Route>

                {/* INVALID ROUTE */}
                <Route
                    path="*"
                    element={<Navigate to="/admin/dashboard" replace />}
                />

            </Routes>

        </BrowserRouter>
    );
};

export default AppRoute;
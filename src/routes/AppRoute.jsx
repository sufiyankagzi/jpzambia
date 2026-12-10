import React from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "../pages/Auth/Login";
import Dashboard from "../pages/Dashboard/Dashboard";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import UserMaster from "../pages/users/UserMaster";
import PartyMaster from "../pages/parties/PartyMaster";
import DeliveryChallan from "../pages/DeliveryChallan/DeliveryChallan";
import Receipt from "../pages/Receipt/Receipt";

const AppRoute = () => {

    const token = localStorage.getItem("token");
    const user = localStorage.getItem("jpZambiaUser");

    return (
        <BrowserRouter>

            <Routes>

                {/* Public Route */}
                <Route
                    path="/login"
                    element={
                        token && user
                            ? <Navigate to="/" replace />
                            : <Login />
                    }
                />

                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>

                    <Route path="/" element={<MainLayout />}>

                        <Route path="/admin/dashboard" element={<Dashboard />} />
                        <Route path="/user-master" element={<UserMaster />}/>
                        <Route path="/party-master" element={<PartyMaster />}/>
                        <Route path="/delivery-challan" element={<DeliveryChallan />}/>
                        <Route path="/receipt" element={<Receipt />}/>
                    </Route>

                </Route>

                {/* Invalid Route */}
                <Route
                    path="*"
                    element={<Navigate to="/admin/dashboard" replace />}
                />

            </Routes>

        </BrowserRouter>
    );
};

export default AppRoute;
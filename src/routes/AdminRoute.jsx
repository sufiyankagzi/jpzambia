import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const AdminRoute = () => {

    let user = {};

    try {
        user = JSON.parse(localStorage.getItem("user") || "{}");
    } catch (error) {
        user = {};
    }

    const isAdmin = user.role?.toLowerCase() === "admin";

    if (!isAdmin) {
        return <Navigate to="/admin/dashboard" replace />;
    }

    return <Outlet />;
};

export default AdminRoute;
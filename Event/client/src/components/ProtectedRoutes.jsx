import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const isLoggedIn = localStorage.getItem("loggedIn") === "true";
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

    if (!isLoggedIn || !userInfo || userInfo.role !== "Student") {
    return <Navigate to="/log-in" />;
    }

    return children;
};

export default ProtectedRoute;
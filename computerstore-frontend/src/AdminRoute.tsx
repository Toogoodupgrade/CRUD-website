import { Navigate } from "react-router-dom";
import { getUserRole } from "./auth";
import React from "react";

export default function AdminRoute({ children }: { children: React.ReactNode }) {
    const role = getUserRole();

    if (role !== "employee") {
        return <Navigate to="/unauthorized" replace />;
    }

    return <>{children}</>;
}

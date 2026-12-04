import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Halaman404 from "../components/not_found/NotFound";

export default function SuperAdminRoute() {
    const { admin, isLoading } = useAuth();

    if (isLoading) {
        return <isLoading />
    }

    if (admin && admin.role === "admin") {
        return <Navigate to="/portal-akses-admin-mbg-kampus/barang-hilang" replace />
    }

    if (admin && admin.role === "super_admin") {
        return <Outlet />
    }

    return <Halaman404 />
}
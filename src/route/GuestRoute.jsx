import { Navigate, Outlet } from "react-router-dom";
import Loading from "../components/loading/Loading";
import { useAuth } from "../context/AuthContext";

export default function GuestRoute() {
    const { session, isLoading } = useAuth();

    if (isLoading) {
        return <Loading />
    }

    if (session) {
        return <Navigate to="/portal-akses-admin-mbg-kampus/barang-hilang" replace />
    }

    return <Outlet />
}
import { Outlet } from "react-router-dom";
import Halaman404 from "../components/not_found/NotFound";
import Loading from "../components/loading/Loading";
import { useAuth } from "../context/AuthContext"

export default function PrivateRoute() {
    const { session, isLoading, isLoggingOut } = useAuth();

    if (isLoading || isLoggingOut) {
        return <Loading />
    }

    if (!session) {
        return <Halaman404 />
    }

    return <Outlet />
}
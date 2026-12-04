import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../api/supabase";
import { useAuth } from "../../context/AuthContext";

export default function LogoutLogic() {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { setIsLoggingOut } = useAuth();

    const queryClient = useQueryClient();

    const handleLogout = async () => {
        if (loading) return;
        setLoading(true);
        setIsLoggingOut(true);

        const toastId = toast.loading("Sedang logout...");
        try {
            const { error } = await supabase.auth.signOut();

            if (error) throw error;

            // bersihin memori user yang sedang login
            queryClient.clear();

            toast.dismiss(toastId);
            navigate("/portal-website-mbg-kampus/masuk");
        } catch (error) {
            toast.error(error.message || "Gagal melakukan logout", { id: toastId });
        } finally {
            setLoading(false);
            setTimeout(() => {
                setIsLoggingOut(false)
            }, 800);
        }
    }

    return { handleLogout, loading }
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../api/supabase";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

export default function LoginLogic() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { setIsLoggingOut } = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoggingOut(true);
        if (loading) return; // Mencegah double-submit

        setLoading(true);
        const toastLoading = toast.loading("Sedang Masuk...");

        try {
            // melakukan trigger terhadap perubahan state pada auth supaya bisa mendeteksi perubahan state user ketika login 
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });
            // Jika dari response Supabase terdapat error, lemparkan ke blok catch
            if (error) throw error;

            const userId = data.user.id;
            const { data: profileData, error: profileError } = await supabase.from('petugas').select('status').eq('id', userId).single();
            if (profileError) throw profileError;

            if (profileData.status === "tidak_aktif") {
                await supabase.auth.signOut();
                navigate('/portal-website-mbg-kampus/masuk');
                throw new Error("Akun anda tidak aktif. Silahkan hubungi Super Admin.");
            }

            toast.success("Berhasil login, selamat datang", { id: toastLoading });
            navigate('/portal-akses-admin-mbg-kampus/barang-hilang');
        } catch (error) {
            toast.error(error.message || "Gagal melakukan login, silahkan periksa email dan password anda", { id: toastLoading });
        } finally {
            setLoading(false);
            setTimeout(() => {
                setIsLoggingOut(false)
            }, 200);
        }
    };

    return { handleLogin, setEmail, email, setPassword, password, loading }
}
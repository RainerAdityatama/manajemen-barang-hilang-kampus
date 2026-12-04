import { supabase } from "../../../api/supabase";

export const TambahPetugasAdmin = async (formData) => {
    const { data, error } = await supabase.functions.invoke("tambah-admin-petugas", {
        body: { username: formData.username, email: formData.email, password: formData.password },
    });

    if (error) {
        // menangkap error dari Edge Function
        const res = await error.context?.json().catch(() => null);
        throw new Error(res?.error || error.message || "Gagal membuat akun petugas admin.");
    }

    return data;
};
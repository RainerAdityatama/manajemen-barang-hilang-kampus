import { supabase } from "../../../api/supabase";

export const HapusPetugasAdmin = async (id) => {
    const { data, error } = await supabase.functions.invoke("hapus-admin-petugas", {
        body: { userId: id },
    });

    if (error) {
        // menangkap error dari Edge Function
        const res = await error.context?.json().catch(() => null);
        throw new Error(res?.error || error.message || "Gagal menghapus akun petugas admin.");
    }

    return data;
};
import { supabase } from "../../../api/supabase";

export const EditPasswordPetugasAdmin = async (formData) => {
    const { data, error } = await supabase.functions.invoke("edit-password-admin-petugas", {
        body: { userId: formData.id, newPassword: formData.password },
    });

    if (error) {
        // menangkap error dari Edge Function
        const res = await error.context?.json().catch(() => null);
        throw new Error(res?.error || error.message || "Gagal merubah password petugas admin.");
    }

    return data;
};
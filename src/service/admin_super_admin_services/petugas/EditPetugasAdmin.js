import { supabase } from "../../../api/supabase";

export const EditPetugasAdmin = async ({ id, ...form }) => {
    if (!id) throw new Error("Id petugas tidak ditemukan")

    const username = String(form?.username ?? "").trim();
    const status = String(form?.status ?? "").trim().toLowerCase();

    if (!username) throw new Error("Username wajib diisi");
    if (username.length < 4) throw new Error("Username minimal 4 karakter");
    if (!status) throw new Error("Status wajib diisi");
    if (!["aktif", "tidak_aktif"].includes(status)) {
        throw new Error("Status hanya boleh 'aktif' atau 'tidak aktif'");
    }

    const payload = {
        username: username,
        status: status,
    }

    const { data, error } = await supabase.from("petugas").update(payload).eq("id", id).select().single();

    if (error) throw new Error(error.message);

    return data;
}
import { supabase } from "../../../api/supabase";

export const HapusBarangHilangAdmin = async (form) => {
    if (!form.id) {
        throw new Error("ID barang hilang tidak ditemukan.");
    }

    const { data, error } = await supabase.from("barang_hilang").delete().eq("id", form.id).select().single();

    if (error) throw new Error(error.message);

    if (form.foto_barang && form.foto_barang.includes("/foto-barang/")) {
        const pathParts = form.foto_barang.split("/public/foto-barang/");

        if (pathParts.length > 1) {
            const filePath = pathParts[1];

            // Lakukan eksekusi hapus file di storage
            const { error: storageError } = await supabase.storage
                .from("foto-barang")
                .remove([filePath]);

            if (storageError) {
                throw new Error("Gagal menghapus foto barang:", storageError);
            }
        }
    }

    if (form.foto_bukti_pengambilan && form.foto_bukti_pengambilan.includes("/bukti-pengambilan/")) {
        const pathParts = form.foto_bukti_pengambilan.split("/public/bukti-pengambilan/");

        if (pathParts.length > 1) {
            const filePath = pathParts[1];

            // Lakukan eksekusi hapus file di storage
            const { error: storageError } = await supabase.storage
                .from("bukti-pengambilan")
                .remove([filePath]);

            if (storageError) {
                throw new Error("Gagal menghapus foto bukti pengambilan:", storageError);
            }
        }
    }

    return data;
}
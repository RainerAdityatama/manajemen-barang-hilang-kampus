import { supabase } from "../../../api/supabase"

export const GetDetailBarangHilangAdmin = async (id) => {
    // Helper validasi format UUID (RFC 4122)
    const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    const isValidUUID = (id) => {
        return typeof id === 'string' && UUID_REGEX.test(id.trim());
    };

    if (!isValidUUID(id)) {
        throw new Error('Barang hilang tidak ditemukan, ID barang hilang tidak valid.');
    }

    const { data, error } = await supabase.from("barang_hilang")
        .select("id, nama_barang, nama_pengambil, foto_barang, status, foto_bukti_pengambilan, petugas (username), lokasi_pengambilan, lokasi_hilang, deskripsi, waktu_pengambilan, waktu_ditemukan")
        .eq("id", id)
        .single();

    if (error) {
        throw new Error("Error : " + error.message);
    }

    return data;
}
import { supabase } from "../../api/supabase"

export const GetAllBarangHilangPublic = async (
    filterStatus = null, search, pageParam = 0, limit = 10
) => {
    const from = pageParam * limit;
    const to = from + limit - 1;

    let query = supabase
        .from("barang_hilang")
        .select(
            "id, nama_barang, nama_pengambil, petugas (username), status, lokasi_pengambilan, lokasi_hilang, waktu_pengambilan, waktu_ditemukan",
            { count: "exact" } // untuk total data
        )
        .order("id", { ascending: true })
        .range(from, to);

    if (filterStatus !== null && filterStatus !== "") {
        query = query.eq("status", filterStatus);
    }

    if (search.trim()) {
        query = query.ilike("nama_barang", `${search.trim()}%`);
    }

    const { data, count, error } = await query;

    if (error) {
        throw new Error(error.message);
    }

    return { data, count }
};
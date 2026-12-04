import { supabase } from "../../../api/supabase"

export const GetAllBarangHilangAdmin = async (filterStatus = null, search, pageParam = 0, limit = 10) => {
    const from = pageParam * limit;
    const to = from + limit - 1;

    const {
        data: { user },
        error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
        throw new Error("Sesi tidak valid. Silakan login kembali.");
    }

    const { data: petugas, error: petugasError } = await supabase
        .from("petugas")
        .select("role")
        .eq("id", user.id)
        .single();

    if (petugasError || !petugas) {
        throw new Error("Data hak akses petugas tidak ditemukan.");
    }

    let query = supabase.from("barang_hilang")
        .select("id, nama_barang, petugas (username), status, nama_pengambil, waktu_ditemukan, waktu_pengambilan, lokasi_hilang, lokasi_pengambilan, deskripsi, foto_barang, foto_bukti_pengambilan",
            { count: "exact" } // untuk total data
        )
        .order("id", { ascending: true })
        .range(from, to);

    if (petugas.role === "admin") {
        query = query.eq("ditemukan_oleh", user.id)
    }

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
}
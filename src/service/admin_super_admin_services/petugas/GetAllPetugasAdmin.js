import { supabase } from "../../../api/supabase";

export const GetAllPetugasAdmin = async (filterStatus = null, search, pageParam = 0, limit = 10) => {
    const from = pageParam * limit;
    const to = from + limit - 1;

    const {
        data: { user },
        error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
        throw new Error("Sesi tidak valid. Silakan login kembali.");
    }

    let query = supabase
        .from("petugas")
        .select("id, username, email, status, created_at, updated_at", { count: "exact" })
        .neq("id", user.id)
        .eq("role", "admin")
        .order("id", { ascending: false })
        .range(from, to);

    if (filterStatus !== null && filterStatus !== "") {
        query = query.eq("status", filterStatus);
    }

    if (search) {
        query = query.ilike("username", `%${search.trim()}%`);
    }

    const { data, count, error } = await query;

    if (error) throw new Error(error.message);

    return { data, count };
};
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*", // Mengizinkan dari localhost atau domain manapun nanti
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type", // Mengizinkan tipe data yang dikirim React
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
};

Deno.serve(async (req) => {
  // Jika browser cuma nanya "Boleh masuk?", langsung jawab "Boleh!" pakai headers di atas
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";

    // Validasi sesi supaya memastikan hanya yang login yang bisa melakukan eksekusi kode
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      throw new Error("Token otorisasi tidak ditemukan");
    }

    const userClient = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    // ambil data user yang login saat ini
    const {
      data: { user: caller },
      error: authError,
    } = await userClient.auth.getUser();

    if (authError || !caller) {
      throw new Error("Sesi tidak valid atau telah berakhir");
    }

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    // cek role dari user yang login
    const { data: callerProfile, error: roleError } = await supabaseAdmin
      .from("petugas")
      .select("role, status")
      .eq("id", caller.id)
      .single();

    if (
      roleError ||
      callerProfile?.role !== "super_admin" ||
      callerProfile?.status !== "aktif"
    ) {
      throw new Error("Akses ditolak. Hanya Super Admin yang diizinkan");
    }

    const { userId } = await req.json();

    if (!userId) {
      throw new Error("Id petugas wajib diisi!");
    }

    if (userId === caller.id)
      throw new Error("Anda tidak dapat menghapus akun Anda sendiri!");

    const { error } = await supabaseAdmin.auth.admin.deleteUser(userId);

    if (error) throw error;

    // Sisipkan CORS Headers JUGA di jawaban suksesnya
    return new Response(JSON.stringify({ message: "User sukses dihapus!" }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error: any) {
    // Sisipkan CORS Headers JUGA di jawaban gagalnya
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 400,
    });
  }
});

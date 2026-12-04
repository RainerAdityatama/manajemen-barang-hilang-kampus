import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// Surat izin CORS untuk browser
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
};

Deno.serve(async (req) => {
  // 2. Tangani Preflight Request (CORS)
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
      throw new Error("Akses ditolak. Hanya Super Admin aktif yang diizinkan");
    }

    // Tangkap ID dan Password Baru dari React
    const { userId, newPassword } = await req.json();

    const password = String(newPassword ?? "");

    if (!userId || !password) {
      throw new Error("User ID dan Password Baru wajib diisi!");
    }

    if (password.length < 8) throw new Error("Password minimal 8 karakter");

    // Eksekusi pembaruan password secara paksa
    const { data, error } = await supabaseAdmin.auth.admin.updateUserById(
      userId,
      { password: password },
    );

    if (error) throw error;

    return new Response(JSON.stringify({ data }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 400,
    });
  }
});

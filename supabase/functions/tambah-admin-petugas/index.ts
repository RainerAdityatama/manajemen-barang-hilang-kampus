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
      .select("role")
      .eq("id", caller.id)
      .single();

    if (roleError || callerProfile?.role !== "super_admin") {
      throw new Error("Akses ditolak. Hanya Super Admin yang diizinkan");
    }

    const formData = await req.json();
    const username = String(formData?.username ?? "").trim();
    const email = String(formData?.email ?? "")
      .trim()
      .toLowerCase();
    const password = String(formData?.password ?? "");

    if (!username) throw new Error("Username wajib diisi");
    if (username.length < 4) throw new Error("Username minimal 4 karakter");
    if (!email) throw new Error("email wajib diisi");
    if (!password) throw new Error("Password wajib diisi");
    if (password.length < 8) throw new Error("Password minimal 8 karakter");

    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email: email,
      password: password,
      email_confirm: true,
    });

    if (error) throw error;

    const { data: updatedPetugas, error: errorUpdate } = await supabaseAdmin
      .from("petugas")
      .update({ username: username })
      .eq("id", data.user.id)
      .select()
      .single();

    if (errorUpdate || !updatedPetugas) {
      const { error: rollbackError } =
        await supabaseAdmin.auth.admin.deleteUser(data.user.id);
      if (rollbackError) {
        console.error(
          `CRITICAL: Gagal rollback user ${data.user.id}:`,
          rollbackError.message,
        );
      }
      throw new Error("Gagal menyimpan username petugas");
    }

    // Sisipkan CORS Headers JUGA di jawaban suksesnya
    return new Response(JSON.stringify({ updatedPetugas }), {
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

import { supabase } from "../../../api/supabase";

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const ProsesPengambilanBarang = async ({ id, ...formData }) => {
    let imageUrl = formData.foto_bukti_pengambilan;
    let uploadedFilePath = null;

    const namaPengambil = formData.nama_pengambil.trim();
    const waktuPengambilan = new Date().toISOString();

    if (!id) {
        throw new Error("ID barang hilang tidak ditemukan.");
    }

    if (namaPengambil.length < 4) {
        throw new Error("Nama pengambil minimal 4 karakter.");
    }

    if (!(formData.foto_bukti_pengambilan instanceof File)) {
        throw new Error("Foto bukti pengambilan wajib diunggah.");
    }

    if (!ALLOWED_MIME_TYPES.includes(formData.foto_bukti_pengambilan.type)) {
        throw new Error("Format foto bukti harus JPG, PNG, atau WebP.");
    }

    if (formData.foto_bukti_pengambilan.size > MAX_FILE_SIZE) {
        throw new Error("Ukuran foto bukti maksimal 2MB.");
    }

    // Cek apakah yang dikirim adalah File fisik
    if (imageUrl instanceof File) {
        // Buat nama file unik untuk mencegah bentrok
        const fileExt = imageUrl.name.split(".").pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
        const filePath = `${fileName}`;
        uploadedFilePath = `${fileName}`;

        // Upload ke bucket 'bukti-pengambilan'
        const { error: uploadError } = await supabase.storage
            .from("bukti-pengambilan")
            .upload(filePath, imageUrl);

        if (uploadError) {
            throw new Error("Gagal mengunggah gambar: " + uploadError.message);
        }

        // Ambil URL Publik dari gambar yang baru diupload
        const { data: publicUrlData } = supabase.storage
            .from("bukti-pengambilan")
            .getPublicUrl(filePath);

        // 4. Timpa variabel imageUrl dengan link URL
        imageUrl = publicUrlData.publicUrl;
    }

    // Gabungkan URL gambar yang baru dengan data produk lainnya
    const payload = {
        nama_pengambil: namaPengambil,
        waktu_pengambilan: waktuPengambilan,
        foto_bukti_pengambilan: imageUrl,
        status: "sudah_diambil"
    };

    // Simpan ke database
    const { data, error } = await supabase
        .from("barang_hilang")
        .update(payload)
        .eq("id", id)
        .eq("status", "tersedia")
        .select()
        .single();

    if (error) {
        if (uploadedFilePath) {
            await supabase.storage.from("bukti-pengambilan").remove([uploadedFilePath]);
        }
        throw new Error(`Gagal menyimpan data bukti-pengambilan: ${error.message}`);
    }

    return data;
}
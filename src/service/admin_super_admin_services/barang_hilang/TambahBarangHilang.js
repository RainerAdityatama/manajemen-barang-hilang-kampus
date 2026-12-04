import { supabase } from "../../../api/supabase";

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const TambahBarangHilang = async (formData) => {
    let imageUrl = formData.foto_barang;
    let uploadedFilePath = null;

    if (!ALLOWED_MIME_TYPES.includes(formData.foto_barang.type)) {
        throw new Error("Format foto barang harus JPG, PNG, atau WebP.");
    }

    if (formData.foto_barang.size > MAX_FILE_SIZE) {
        throw new Error("Ukuran foto barang maksimal 2MB.");
    }

    // Cek apakah yang dikirim adalah File fisik
    if (imageUrl instanceof File) {
        // Buat nama file unik untuk mencegah bentrok
        const fileExt = imageUrl.name.split(".").pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
        const filePath = `${fileName}`;
        uploadedFilePath = `${fileName}`;

        // Upload ke bucket 'foto-barang'
        const { error: uploadError } = await supabase.storage
            .from("foto-barang")
            .upload(filePath, imageUrl);

        if (uploadError) {
            throw new Error("Gagal mengunggah gambar: " + uploadError.message);
        }

        // Ambil URL Publik dari gambar yang baru diupload
        const { data: publicUrlData } = supabase.storage
            .from("foto-barang")
            .getPublicUrl(filePath);

        // 4. Timpa variabel imageUrl dengan link URL
        imageUrl = publicUrlData.publicUrl;
    }

    // Gabungkan URL gambar yang baru dengan data produk lainnya
    const payload = {
        nama_barang: formData.nama_barang.trim(),
        foto_barang: imageUrl,
        lokasi_hilang: formData.lokasi_hilang.trim(),
        lokasi_pengambilan: formData.lokasi_pengambilan.trim(),
        waktu_ditemukan: new Date(formData.waktu_ditemukan).toISOString(),
        deskripsi: formData.deskripsi?.trim(),
    };

    // Simpan ke database
    const { data, error } = await supabase
        .from("barang_hilang")
        .insert([payload])
        .select()
        .single();

    if (error) {
        if (uploadedFilePath) {
            await supabase.storage.from("foto-barang").remove([uploadedFilePath]);
        }
        throw new Error(`Gagal menyimpan data barang: ${error.message}`);
    }

    return data;
}
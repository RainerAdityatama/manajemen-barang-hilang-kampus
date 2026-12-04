import { supabase } from "../../../api/supabase";

export const EditBarangHilangAdmin = async ({ id, ...updateData }) => {
    if (!id) {
        throw new Error("ID barang hilang tidak ditemukan.");
    }

    if (!updateData.waktu_ditemukan || Number.isNaN(new Date(updateData.waktu_ditemukan).getTime())) {
        throw new Error("Waktu ditemukan tidak valid.");
    }

    let imageUrl = updateData.foto_barang;
    const previous_image = updateData.foto_barang_previous;
    let newlyUploadedPath = null;

    // Cek apakah ada gambar BARU yang diunggah (berupa objek File)
    if (imageUrl !== null && imageUrl instanceof File) {
        // Generate nama file unik
        const fileExt = imageUrl.name.split(".").pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
        const filePath = `${fileName}`;

        // Upload file fisik ke bucket 'foto-barang'
        const { error: uploadError } = await supabase.storage
            .from("foto-barang")
            .upload(filePath, imageUrl);

        if (uploadError) {
            throw new Error("Gagal mengunggah gambar baru: ", uploadError.message);
        }

        // Dapatkan URL Publik dari gambar yang baru diupload
        const { data: publicUrlData } = supabase.storage
            .from("foto-barang")
            .getPublicUrl(filePath);

        // Timpa variabel imageUrl dengan link URL yang baru
        imageUrl = publicUrlData.publicUrl;
        newlyUploadedPath = filePath;
    } else {
        imageUrl = previous_image
    }

    // 2. Gabungkan data.
    // Jika tidak ada gambar baru, imageUrl akan tetap berisi URL lama dari database.
    const payload = {
        nama_barang: updateData.nama_barang.trim(),
        foto_barang: imageUrl,
        lokasi_hilang: updateData.lokasi_hilang.trim(),
        lokasi_pengambilan: updateData.lokasi_pengambilan.trim(),
        waktu_ditemukan: new Date(updateData.waktu_ditemukan).toISOString(),
        deskripsi: updateData.deskripsi?.trim(),
    };

    const { data, error: dbError } = await supabase
        .from("barang_hilang")
        .update(payload)
        .eq("id", id)
        .select();

    if (dbError) {
        if (newlyUploadedPath) {
            await supabase.storage.from("foto-barang").remove([newlyUploadedPath]);
        }
        throw new Error(dbError.message);
    }

    if (
        newlyUploadedPath &&
        previous_image &&
        previous_image.includes("foto-barang")
    ) {
        const pathParts = previous_image.split("/public/foto-barang/");

        if (pathParts.length > 1) {
            const filePath = pathParts[1];

            // Lakukan eksekusi hapus file di storage
            const { error: storageError } = await supabase.storage
                .from("foto-barang")
                .remove([filePath]);

            if (storageError) {
                console.warn("Peringatan: Gagal menghapus gambar lama", storageError);
            }
        }
    }

    return data;
}
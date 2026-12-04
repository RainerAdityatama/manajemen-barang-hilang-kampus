import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ImagePlus, Loader2, X } from 'lucide-react';
import EditBarangHilangAdminLogic from '../../../logic/admin_super_admin_logic/barang_hilang/EditBarangHilangAdminLogic';

export default function EditBarangHilangModal({
    data,
    onClose,
}) {
    const { mutate, isPending } = EditBarangHilangAdminLogic();

    const [form, setForm] = useState({
        nama_barang: data.nama_barang,
        foto_barang: null,
        foto_barang_previous: data.foto_barang,
        lokasi_hilang: data.lokasi_hilang,
        lokasi_pengambilan: data.lokasi_pengambilan,
        waktu_ditemukan: data.waktu_ditemukan,
        deskripsi: data.deskripsi
    })

    const closeModal = () => {
        setForm({
            nama_barang: "",
            foto_barang: null,
            lokasi_hilang: "",
            lokasi_pengambilan: "",
            waktu_ditemukan: "",
            deskripsi: ""
        });
        onClose();
    }

    const formatToDateTimeLocal = (isoString) => {
        if (!isoString) return "";
        const date = new Date(isoString);
        if (Number.isNaN(date.getTime())) return "";

        const tzOffsetMs = date.getTimezoneOffset() * 60 * 1000;
        return new Date(date.getTime() - tzOffsetMs).toISOString().slice(0, 16);
    };

    // Buat preview URL yang aman dan bersihkan dari memori saat file berubah/unmount
    const previewUrl = useMemo(() => {
        if (!form.foto_barang) return null;
        return URL.createObjectURL(form.foto_barang);
    }, [form.foto_barang]);

    useEffect(() => {
        return () => {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
        };
    }, [previewUrl]);

    const handleSubmit = (e) => {
        e.preventDefault();

        mutate({ id: data.id, ...form }, {
            onSuccess: () => {
                closeModal();
            }
        });
    }

    const INPUT_CLASS =
        "w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 sm:px-4 text-base sm:text-[15px] text-ink placeholder:text-ink-faint/70 outline-none transition-all focus:border-accent focus:ring-4 focus:ring-accent-soft";

    return (
        <AnimatePresence>
            {data && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 backdrop-blur-sm p-3 sm:p-5 md:p-6"
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-tambah-barang-title"
                        initial={{ opacity: 0, scale: 0.96, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 12 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl rounded-2xl bg-paper p-4 sm:p-6 lg:p-7 shadow-lift max-h-[90vh] overflow-y-auto"
                    >
                        <div className="mb-4 sm:mb-5 flex items-center justify-between border-b border-line-soft pb-3.5">
                            <h2
                                id="modal-tambah-barang-title"
                                className="text-lg sm:text-xl font-semibold text-ink"
                            >
                                Edit Barang Hilang
                            </h2>
                            <button
                                type="button"
                                onClick={closeModal}
                                disabled={isPending}
                                aria-label="Tutup modal"
                                className="rounded-lg p-1.5 text-ink-faint hover:bg-cloud hover:text-ink disabled:opacity-40 transition-colors cursor-pointer"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <form
                            id="form-tambah-barang"
                            onSubmit={handleSubmit}
                            className="space-y-4 sm:space-y-5"
                        >
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <label className="block text-left">
                                    <span className="mb-1.5 block text-sm font-medium text-ink-soft">
                                        Nama Barang
                                    </span>
                                    <input
                                        type="text"
                                        required
                                        value={form.nama_barang}
                                        onChange={(e) =>
                                            setForm({ ...form, nama_barang: e.target.value })
                                        }
                                        placeholder="Contoh: Dompet coklat"
                                        className={INPUT_CLASS}
                                    />
                                </label>

                                <label className="block text-left">
                                    <span className="mb-1.5 block text-sm font-medium text-ink-soft">
                                        Waktu Ditemukan
                                    </span>
                                    <input
                                        type="datetime-local"
                                        required
                                        value={formatToDateTimeLocal(form.waktu_ditemukan)}
                                        onChange={(e) =>
                                            setForm({ ...form, waktu_ditemukan: e.target.value })
                                        }
                                        className={INPUT_CLASS}
                                    />
                                </label>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <label className="block text-left">
                                    <span className="mb-1.5 block text-sm font-medium text-ink-soft">
                                        Lokasi Hilang
                                    </span>
                                    <input
                                        type="text"
                                        required
                                        value={form.lokasi_hilang}
                                        onChange={(e) =>
                                            setForm({ ...form, lokasi_hilang: e.target.value })
                                        }
                                        placeholder="Contoh: Kantin Gedung B"
                                        className={INPUT_CLASS}
                                    />
                                </label>

                                <label className="block text-left">
                                    <span className="mb-1.5 block text-sm font-medium text-ink-soft">
                                        Lokasi Pengambilan
                                    </span>
                                    <input
                                        type="text"
                                        required
                                        value={form.lokasi_pengambilan}
                                        onChange={(e) =>
                                            setForm({ ...form, lokasi_pengambilan: e.target.value })
                                        }
                                        placeholder="Contoh: Pos Satpam Lantai 1"
                                        className={INPUT_CLASS}
                                    />
                                </label>
                            </div>

                            <div>
                                <span className="mb-1.5 block text-sm font-medium text-ink-soft">
                                    Foto Barang (Opsional)
                                </span>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                    <label className="flex flex-1 cursor-pointer items-center gap-3 rounded-xl border border-dashed border-line px-4 py-3 text-sm text-ink-faint hover:border-accent hover:text-accent transition-colors">
                                        <ImagePlus size={18} className="shrink-0" />
                                        <span className="truncate">
                                            {form.foto_barang ? form.foto_barang.name : 'Jika ingin merubah foto, silahkan isi foto...'}
                                        </span>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) =>
                                                setForm((prev) => ({
                                                    ...prev,
                                                    foto_barang: e.target.files?.[0] ?? null,
                                                }))
                                            }
                                        />
                                    </label>

                                    {previewUrl && (
                                        <div className="relative inline-block self-start sm:self-center shrink-0">
                                            <img
                                                src={previewUrl}
                                                alt="Preview barang"
                                                className="h-16 w-16 sm:h-14 sm:w-14 rounded-xl object-cover border border-line-soft"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setForm({ ...form, foto_barang: null })}
                                                aria-label="Hapus foto"
                                                className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-danger text-white shadow-sm hover:opacity-90 cursor-pointer"
                                            >
                                                <X size={11} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <label className="block text-left">
                                <span className="mb-1.5 block text-sm font-medium text-ink-soft">
                                    Deskripsi (ciri-ciri untuk verifikasi)
                                </span>
                                <textarea
                                    rows={3}
                                    value={form.deskripsi}
                                    onChange={(e) =>
                                        setForm({ ...form, deskripsi: e.target.value })
                                    }
                                    placeholder="Tidak ditampilkan ke publik, hanya dipakai petugas untuk mencocokkan ciri-ciri."
                                    className={`${INPUT_CLASS} resize-none`}
                                    required
                                />
                            </label>
                        </form>

                        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 sm:gap-3 border-t border-line-soft pt-4">
                            <button
                                type="button"
                                onClick={closeModal}
                                disabled={isPending}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 select-none disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.97] border border-line text-ink hover:bg-cloud text-sm sm:text-[15px] px-5 py-2.5 cursor-pointer"
                            >
                                Batal
                            </button>

                            <button
                                type="submit"
                                form="form-tambah-barang"
                                disabled={isPending}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 select-none disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.97] bg-accent text-white hover:bg-accent-hover shadow-sm text-sm sm:text-[15px] px-6 py-2.5 cursor-pointer"
                            >
                                {isPending && <Loader2 size={16} className="animate-spin" />}
                                <span>{isPending ? 'Menyimpan…' : 'Edit Data'}</span>
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
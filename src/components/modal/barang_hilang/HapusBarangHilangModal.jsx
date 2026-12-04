import { AnimatePresence, motion } from 'motion/react';
import { Loader2, Trash2 } from 'lucide-react';
import { useState } from 'react';
import HapusBarangHilangAdminLogic from '../../../logic/admin_super_admin_logic/barang_hilang/HapusBarangHilangAdminLogic';

export default function HapusBarangHilangModal({ data, onClose }) {
    const [formData, setFormData] = useState({
        id: data.id,
        foto_barang: data.foto_barang,
        foto_bukti_pengambilan: data.foto_bukti_pengambilan,
    })

    const handleClose = () => {
        setFormData({
            id: null,
            foto_barang: null,
            foto_bukti_pengambilan: null,
        })

        onClose();
    }

    const { mutate, isPending } = HapusBarangHilangAdminLogic();

    const handleDelete = (e) => {
        e.preventDefault();

        mutate(formData, {
            onSuccess: () => {
                handleClose();
            }
        });
    }

    return (
        <AnimatePresence>
            {data && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={handleClose}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 backdrop-blur-sm p-4 sm:p-5"
                >
                    <motion.div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="modal-hapus-barang-title"
                        aria-describedby="modal-hapus-barang-desc"
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-sm sm:max-w-md rounded-2xl bg-paper p-5 sm:p-6 lg:p-7 text-center shadow-lift"
                    >
                        <div className="mx-auto mb-4 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-danger-soft text-danger">
                            <Trash2 size={22} strokeWidth={1.75} />
                        </div>

                        <h2
                            id="modal-hapus-barang-title"
                            className="text-lg sm:text-xl font-semibold text-ink"
                        >
                            Hapus Data Barang Hilang?
                        </h2>

                        <p
                            id="modal-hapus-barang-desc"
                            className="mt-2 text-sm sm:text-[15px] text-ink-soft leading-relaxed"
                        >
                            Apakah Anda yakin ingin menghapus data barang ini? Tindakan ini bersifat permanen dan data yang dihapus tidak dapat dipulihkan.
                        </p>

                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                            <button
                                type="button"
                                onClick={handleClose}
                                disabled={isPending}
                                className="w-full inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 select-none disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.97] border border-line text-ink hover:bg-cloud text-sm sm:text-[15px] px-5 py-2.5 cursor-pointer"
                            >
                                Batal
                            </button>

                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={isPending}
                                className="w-full inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 select-none disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.97] bg-danger text-white hover:opacity-90 shadow-sm text-sm sm:text-[15px] px-5 py-2.5 cursor-pointer"
                            >
                                {isPending && <Loader2 size={16} className="animate-spin" />}
                                <span>{isPending ? 'Menghapus…' : 'Hapus'}</span>
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
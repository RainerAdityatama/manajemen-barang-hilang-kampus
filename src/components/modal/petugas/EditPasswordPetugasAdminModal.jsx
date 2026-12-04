import { motion } from "framer-motion";
import { Loader2, X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { useState } from "react";
import EditPasswordPetugasAdminLogic from "../../../logic/admin_super_admin_logic/petugas/EditPasswordPetugasAdminLogic";

export default function EditPasswordPetugasAdminModal({ data, onClose }) {
    const [form, setForm] = useState({
        id: data.id,
        password: "",
    })

    const closeModal = () => {
        setForm({
            id: "",
            password: "",
        });
        onClose();
    }

    const { mutate, isPending } = EditPasswordPetugasAdminLogic();

    const handleSubmit = (e) => {
        e.preventDefault();

        mutate(form, {
            onSuccess: () => {
                closeModal();
            }
        })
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
                                Edit Password Petugas Admin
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
                            id="form-tambah-edit-petugas"
                            onSubmit={handleSubmit}
                            className="space-y-4 sm:space-y-5"
                        >
                            <label className="block text-left">
                                <span className="mb-1.5 block text-sm font-medium text-ink-soft">
                                    Password Baru
                                </span>
                                <input
                                    type="password"
                                    required
                                    value={form.password}
                                    onChange={(e) =>
                                        setForm({ ...form, password: e.target.value })
                                    }
                                    placeholder="Masukan password..."
                                    className={INPUT_CLASS}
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
                                form="form-tambah-edit-petugas"
                                disabled={isPending}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 select-none disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.97] bg-accent text-white hover:bg-accent-hover shadow-sm text-sm sm:text-[15px] px-6 py-2.5 cursor-pointer"
                            >
                                {isPending && <Loader2 size={16} className="animate-spin" />}
                                <span>{isPending ? 'Menyimpan…' : 'Ubah Password'}</span>
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
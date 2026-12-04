import { motion } from "motion/react"
import { Link } from "react-router-dom"

export default function Halaman404() {
    return (
        <main className="min-h-screen bg-white flex items-center justify-center px-6 py-24">
            <div className="text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="text-4xl font-bold tracking-tight text-ink sm:text-5xl"
                >
                    (404) Halaman Tidak Ditemukan
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-6 text-base leading-7 max-w-lg mx-auto text-ink-faint"
                >
                    Maaf, kami tidak dapat menemukan halaman yang Anda cari. Silahkan kembali ke beranda
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }} className="mt-5 flex items-center justify-center gap-x-6">
                    <Link
                        to="/"
                        className="rounded-lg bg-accent px-6 py-4 text-md font-semibold text-white shadow-lg shadow-[#3a251d]/20 hover:bg-accent-hover transition-all active:scale-95 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[#3a251d]"
                    >
                        Kembali ke Beranda
                    </Link>
                </motion.div>
            </div>
        </main>
    )
}
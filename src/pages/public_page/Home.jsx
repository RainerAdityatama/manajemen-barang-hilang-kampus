import { Search, MapPin, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PublicNavbar from '../../components/navbar/Navbar'
import { motion } from 'motion/react'

const STEPS = [
    {
        icon: Search,
        title: '1. Cari barangmu',
        desc: 'Buka halaman Barang Hilang, cari nama barang yang hilang lewat kotak pencarian atau filter status.',
    },
    {
        icon: MapPin,
        title: '2. Datangi lokasi pengambilan',
        desc: 'Kalau barang ditemukan, buka detailnya untuk melihat lokasi pengambilan yang tertera.',
    },
    {
        icon: ShieldCheck,
        title: '3. Verifikasi ke petugas',
        desc: 'Sebutkan ciri-ciri barang secara detail kepada petugas untuk proses verifikasi kepemilikan.',
    },
    {
        icon: CheckCircle2,
        title: '4. Barang diserahkan',
        desc: 'Setelah ciri-ciri valid, petugas akan menyerahkan barang dan mencatat bukti pengambilan.',
    },
]

export default function HomePage() {
    return (
        <div className="min-h-screen bg-mist">
            <PublicNavbar />

            <section className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center border-b border-line-soft bg-paper px-6 py-20 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl"
                >
                    Kehilangan barang di kampus?
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto mt-3 max-w-xl text-lg text-ink-faint"
                >
                    Cari di daftar barang temuan kampus, dicatat langsung oleh petugas, tanpa perlu login.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-8"
                >
                    <Link to="/barang-hilang" className='inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 select-none disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.97] bg-accent text-white hover:bg-accent-hover shadow-sm text-base px-7 py-3.5'>
                        Lihat Daftar Barang Hilang
                        <ArrowRight size={18} />
                    </Link>
                </motion.div>
            </section>

            <section className="mx-auto max-w-5xl px-6 py-16">
                <motion.h2
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.4 }}
                    className="text-center text-2xl font-semibold text-ink sm:text-3xl"
                >
                    Cara kerja MBG Kampus
                </motion.h2>
                <p className="mx-auto mt-2 max-w-xl text-center text-ink-faint">
                    Empat langkah sederhana untuk mendapatkan kembali barangmu yang hilang di kampus.
                </p>

                <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {STEPS.map((step, i) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.4, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                            className="rounded-2xl border border-line-soft bg-paper p-6 shadow-soft"
                        >
                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
                                <step.icon size={20} />
                            </div>
                            <h3 className="mb-1.5 font-semibold text-ink">{step.title}</h3>
                            <p className="text-sm leading-relaxed text-ink-faint">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    )
}
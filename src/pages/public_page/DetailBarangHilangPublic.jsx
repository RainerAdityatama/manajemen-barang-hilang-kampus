import { Link, useParams } from "react-router-dom";
import PublicNavbar from "../../components/navbar/Navbar";
import GetDetailBarangHilangPublicLogic from "../../logic/public_logic/GetDetailBarangHilangPublicLogic";
import { AlertCircle, ArrowLeft, ImageOff, Info } from "lucide-react";
import { motion } from "framer-motion";
import Loading from "../../components/loading/Loading";

export default function DetailBarangHilangPublic() {
    const { id } = useParams();
    const { data, isLoading, isError, error, isFetching } = GetDetailBarangHilangPublicLogic(id);

    const sudahDiambil = data?.status === 'sudah_diambil';

    const formatDate = (value) => {
        if (value === null) return '—'
        return new Date(value).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
    }

    return (
        <>
            {isLoading ? (
                <Loading />
            ) : (
                <>
                    <PublicNavbar />

                    <div className="mx-auto w-full max-w-2xl md:max-w-3xl lg:max-w-4xl px-4 sm:px-6 py-6 sm:py-8">
                        {isFetching && (
                            <div className="overflow-hidden rounded-2xl border border-accent/20 bg-paper shadow-soft">
                                <div className="border-b border-accent/20 bg-accent-soft/50 px-5 py-3.5 sm:px-6 lg:px-8">
                                    <Link
                                        to="/barang-hilang"
                                        className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
                                    >
                                        <ArrowLeft size={16} />
                                        <span>Kembali ke Daftar Barang</span>
                                    </Link>
                                </div>

                                <div className="p-6 sm:p-8 animate-pulse space-y-6">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="h-7 w-48 rounded-lg bg-cloud" />
                                        <div className="h-6 w-28 rounded-full bg-cloud" />
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="h-12 rounded-xl bg-cloud" />
                                        <div className="h-12 rounded-xl bg-cloud" />
                                        <div className="h-12 rounded-xl bg-cloud" />
                                        <div className="h-12 rounded-xl bg-cloud" />
                                        <div className="h-12 rounded-xl bg-cloud" />
                                        <div className="h-12 rounded-xl bg-cloud" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {!isLoading && isError && (
                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden rounded-2xl border border-danger/30 bg-paper shadow-soft"
                            >
                                <div className="border-b border-accent/20 bg-accent-soft/50 px-5 py-3.5 sm:px-6 lg:px-8">
                                    <Link
                                        to="/barang-hilang"
                                        className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
                                    >
                                        <ArrowLeft size={16} />
                                        <span>Kembali ke Daftar Barang</span>
                                    </Link>
                                </div>

                                <div className="flex flex-col items-center justify-center bg-danger-soft/30 px-6 py-14 text-center">
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-danger-soft text-danger">
                                        <AlertCircle size={24} strokeWidth={1.75} />
                                    </div>
                                    <h3 className="text-base sm:text-lg font-semibold text-ink">
                                        Gagal Memuat Detail Barang
                                    </h3>
                                    <p className="mt-1.5 max-w-md text-sm text-ink-soft">
                                        {typeof error === 'string'
                                            ? error
                                            : error?.message || 'Terjadi gangguan saat mengambil data dari server.'}
                                    </p>
                                </div>
                            </motion.div>
                        )}

                        {!isLoading && !isError && data && (
                            <motion.article
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden rounded-2xl border border-accent/20 bg-paper shadow-soft"
                            >
                                <div className="border-b border-accent/20 bg-accent-soft/50 px-5 py-4 sm:px-6 sm:py-5 lg:px-8">
                                    <Link
                                        to="/barang-hilang"
                                        className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
                                    >
                                        <ArrowLeft size={16} />
                                        <span>Kembali ke Daftar Barang</span>
                                    </Link>

                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <h1 className="text-lg sm:text-xl lg:text-2xl font-semibold text-ink leading-snug capitalize">
                                            {data.nama_barang}
                                        </h1>

                                        <span
                                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${data.status === 'tersedia'
                                                ? 'bg-success-soft text-success'
                                                : 'bg-paper text-ink-soft border border-line-soft'
                                                }`}
                                        >
                                            {data.status === 'tersedia' ? 'Belum Diambil' : 'Sudah Diambil'}
                                        </span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 p-5 sm:p-6 lg:p-8">
                                    <div
                                        className={
                                            sudahDiambil
                                                ? 'md:col-span-7 lg:col-span-8 order-2 md:order-1'
                                                : 'md:col-span-12'
                                        }
                                    >
                                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                                            <div className="flex flex-col gap-1 border-b border-line-soft pb-3">
                                                <dt className="text-xs text-ink-faint">Lokasi Hilang</dt>
                                                <dd className="font-medium text-ink capitalize">
                                                    {data.lokasi_hilang || '—'}
                                                </dd>
                                            </div>

                                            <div className="flex flex-col gap-1 border-b border-line-soft pb-3">
                                                <dt className="text-xs text-ink-faint">Lokasi Pengambilan</dt>
                                                <dd className="font-medium text-ink capitalize">
                                                    {data.lokasi_pengambilan || '—'}
                                                </dd>
                                            </div>

                                            <div className="flex flex-col gap-1 border-b border-line-soft pb-3">
                                                <dt className="text-xs text-ink-faint">Ditemukan Oleh</dt>
                                                <dd className="font-medium capitalize text-ink">
                                                    {data.petugas?.username || '—'}
                                                </dd>
                                            </div>

                                            <div className="flex flex-col gap-1 border-b border-line-soft pb-3">
                                                <dt className="text-xs text-ink-faint">Waktu Ditemukan</dt>
                                                <dd className="font-medium text-ink">
                                                    {data.waktu_ditemukan ? formatDate(data.waktu_ditemukan) : '—'}
                                                </dd>
                                            </div>

                                            <div className="flex flex-col gap-1 border-b border-line-soft pb-3 sm:border-b-0 sm:pb-1">
                                                <dt className="text-xs text-ink-faint">Nama Pengambil</dt>
                                                <dd className="font-medium text-ink capitalize">
                                                    {data.nama_pengambil || '—'}
                                                </dd>
                                            </div>

                                            <div className="flex flex-col gap-1 pb-1">
                                                <dt className="text-xs text-ink-faint">Waktu Pengambilan</dt>
                                                <dd className="font-medium text-ink">
                                                    {data.waktu_pengambilan ? formatDate(data.waktu_pengambilan) : '—'}
                                                </dd>
                                            </div>
                                        </dl>

                                        {!sudahDiambil && (
                                            <div className="mt-6 flex items-start gap-3 rounded-xl border border-accent/20 bg-accent-soft/35 p-3.5 sm:p-4 text-xs sm:text-sm text-ink-soft">
                                                <Info size={18} className="mt-0.5 shrink-0 text-accent" />
                                                <p className="leading-relaxed">
                                                    Merasa barang ini milikmu? Silakan datang ke{' '}
                                                    <span className="font-semibold text-ink capitalize">
                                                        {data.lokasi_pengambilan || 'pos petugas'}
                                                    </span>{' '}
                                                    dengan menyebutkan ciri-ciri spesifik barang untuk proses verifikasi.
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {sudahDiambil && (
                                        <aside className="md:col-span-5 lg:col-span-4 order-1 md:order-2">
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.96 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ duration: 0.25 }}
                                                className="w-full max-w-52 sm:max-w-56 md:max-w-60"
                                            >
                                                <p className="mb-2 text-xs font-medium text-ink-faint">
                                                    Foto Bukti Pengambilan
                                                </p>
                                                <div className="aspect-square w-full overflow-hidden rounded-xl border border-accent/20 bg-cloud">
                                                    {data?.foto_bukti_pengambilan ? (
                                                        <img
                                                            src={data?.foto_bukti_pengambilan}
                                                            alt={`Bukti pengambilan ${data.nama_barang}`}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-ink-faint">
                                                            <ImageOff size={24} strokeWidth={1.5} />
                                                            <span className="text-[11px]">Belum ada bukti</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        </aside>
                                    )}
                                </div>
                            </motion.article>
                        )}
                    </div>
                </>
            )}
        </>
    )
}
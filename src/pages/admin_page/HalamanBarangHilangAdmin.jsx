import AdminNavbar from "../../components/navbar/NavbarAdmin";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Filter, Search, ChevronDown, Plus, Pencil, Trash2, PackageCheck } from 'lucide-react'
import { motion } from "motion/react";
import { useDebounce } from "../../hooks/useDebounce";
import Loading from "../../components/loading/Loading";
import GetAllBarangHilangAdminLogic from "../../logic/admin_super_admin_logic/barang_hilang/GetAllBarangHilangAdminLogic";
import { useAuth } from "../../context/AuthContext";
import TambahBarangHilangModal from "../../components/modal/barang_hilang/TambahBarangHilangModal";
import EditBarangHilangModal from "../../components/modal/barang_hilang/EditBarangHilangModal";
import PengambilanBarangHilangModal from "../../components/modal/barang_hilang/PengambilanBarangHilangModal";
import HapusBarangHilangModal from "../../components/modal/barang_hilang/HapusBarangHilangModal";

export default function HalamanBarangHilangAdmin() {
    const { admin } = useAuth();
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState(null);
    const debouncedSearch = useDebounce(search, 400);
    const [tambahModal, setTambahModal] = useState(false);
    const [editModal, setEditModal] = useState(null);
    const [prosesModal, setProsesModal] = useState(null);
    const [hapusModal, setHapusModal] = useState(null);
    const loadMoreRef = useRef(null);

    const { data, isLoading, isError, error, isFetching, hasNextPage, isFetchingNextPage, fetchNextPage } = GetAllBarangHilangAdminLogic(filterStatus, debouncedSearch)

    const items = data?.pages?.flatMap((page) => page.data) ?? [];

    // Sensor Scroll Otomatis
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
                    fetchNextPage();
                }
            },
            { threshold: 0.1 }
        );

        const currentTarget = loadMoreRef.current;
        if (currentTarget) {
            observer.observe(currentTarget);
        }

        return () => {
            if (currentTarget) {
                observer.unobserve(currentTarget);
            }
        };
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

    const handleFilterChange = (e) => {
        const val = e.target.value;

        setFilterStatus(val === "" ? null : val)
    }

    const formatDate = (value) => {
        if (value === null) return '—'
        return new Date(value).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
    }

    return (
        <>
            {isLoading ? (
                <Loading />
            ) : (
                <div className="min-h-screen bg-mist">
                    <AdminNavbar />

                    <motion.section initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="mx-auto max-w-7xl px-6 py-10">
                        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">Daftar Barang Hilang</h1>

                        <div className="mt-5 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-row md:items-center gap-3">
                            <div className="relative sm:col-span-2 md:flex-1">
                                <Search
                                    size={17}
                                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint"
                                />
                                <input
                                    type="text"
                                    aria-label="Cari nama barang"
                                    placeholder="Cari nama barang…"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full rounded-xl border border-line bg-paper pl-10 pr-4 py-2.5 text-sm sm:text-[15px] text-ink placeholder:text-ink-faint/70 outline-none transition-all focus:border-accent focus:ring-4 focus:ring-accent-soft"
                                />
                            </div>

                            <div className="relative md:w-48 lg:w-52 shrink-0">
                                <Filter
                                    size={16}
                                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint"
                                />
                                <select
                                    aria-label="Filter status barang"
                                    value={filterStatus || ""}
                                    onChange={handleFilterChange}
                                    className="w-full appearance-none cursor-pointer rounded-xl border border-line bg-paper pl-10 pr-9 py-2.5 text-sm sm:text-[15px] text-ink outline-none transition-all focus:border-accent focus:ring-4 focus:ring-accent-soft"
                                >
                                    <option value="">Semua Status</option>
                                    <option value="tersedia">Belum Diambil</option>
                                    <option value="sudah_diambil">Sudah Diambil</option>
                                </select>
                                <ChevronDown
                                    size={16}
                                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-faint"
                                />
                            </div>

                            {admin.role === "admin" && (
                                <button
                                    type="button"
                                    onClick={() => setTambahModal(true)}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-2xl font-medium bg-accent text-white hover:bg-accent-hover shadow-sm text-sm sm:text-[15px] lg:text-base px-5 lg:px-7 py-2.5 lg:py-3 shrink-0 transition-colors cursor-pointer"
                                >
                                    <span>Tambah Data</span>
                                    <Plus size={18} />
                                </button>
                            )}
                        </div>

                        <div className="mt-6">
                            <div className="rounded-2xl bg-paper border border-line-soft shadow-soft overflow-x-auto p-0 transition-shadow hover:shadow-lift">
                                <table className="w-full min-w-230 text-left text-sm">
                                    <thead className="border-b border-line-soft text-ink-faint">
                                        <tr>
                                            <th className="px-4 py-3 font-medium">No</th>
                                            <th className="px-4 py-3 font-medium">Nama Barang</th>
                                            <th className="px-4 py-3 font-medium">Status</th>
                                            <th className="px-4 py-3 font-medium">Nama Pengambil</th>
                                            <th className="px-4 py-3 font-medium">Lokasi Hilang</th>
                                            {admin.role != "admin" && (
                                                <th className="px-4 py-3 font-medium">Ditemukan Oleh</th>
                                            )}
                                            <th className="px-4 py-3 font-medium">Waktu Ditemukan</th>
                                            <th className="px-4 py-3 font-medium">Waktu Pengambilan</th>
                                            {admin.role === "admin" && (
                                                <th className="px-3 py-2.5 sm:px-4 sm:py-3 font-medium text-center">Aksi</th>
                                            )}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {isFetching && !isFetchingNextPage ? (
                                            <tr>
                                                <td className="text-center py-12" colSpan={9}>
                                                    <p className="text-gray-500 text-md">Mohon Tunggu...</p>
                                                </td>
                                            </tr>
                                        ) : isError ? (
                                            <tr>
                                                <td className="text-center py-12" colSpan={9}>
                                                    <p className="text-red-500 text-md">{error.message}</p>
                                                </td>
                                            </tr>
                                        ) : items && items.length > 0 ? items.map((item, i) => (
                                            <tr
                                                key={item.id}
                                                onClick={() => navigate(`/portal-akses-admin-mbg-kampus/barang-hilang/${item.id}`)}
                                                className="cursor-pointer border-b border-line-soft last:border-0 hover:bg-cloud/60"
                                            >
                                                <td className="px-4 py-3 text-ink-faint">{i + 1}</td>
                                                <td className="px-4 py-3 font-medium text-ink capitalize">{item.nama_barang}</td>
                                                <td className="px-4 py-3">
                                                    {item.status === 'tersedia' ? 'Belum Diambil' : 'Sudah Diambil'}
                                                </td>
                                                <td className="px-4 py-3 text-ink-soft capitalize">{item.nama_pengambil || '—'}</td>
                                                <td className="px-4 py-3 text-ink-soft capitalize">{item.lokasi_hilang}</td>
                                                {admin.role != "admin" && (
                                                    <td className="px-4 py-3 text-ink-soft capitalize">{item.petugas?.username}</td>
                                                )}
                                                <td className="px-4 py-3 text-ink-soft">{formatDate(item.waktu_ditemukan)}</td>
                                                <td className="px-4 py-3 text-ink-soft">{formatDate(item.waktu_pengambilan)}</td>
                                                {admin.role === "admin" && (
                                                    <td
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="px-3 py-2.5 sm:px-4 sm:py-3"
                                                    >
                                                        <div className="flex items-center justify-center gap-1.5">
                                                            {item.status === "tersedia" && (
                                                                <button
                                                                    type="button"
                                                                    title="Proses Pengambilan"
                                                                    onClick={() => setProsesModal(item.id)}
                                                                    aria-label="Proses Pengambilan"
                                                                    className="rounded-lg p-1.5 text-ink-soft hover:bg-black/5 hover:text-ink transition-colors cursor-pointer"
                                                                >
                                                                    <PackageCheck size={16} />
                                                                </button>
                                                            )}
                                                            <button
                                                                type="button"
                                                                title="Edit"
                                                                onClick={() => setEditModal(item)}
                                                                aria-label="Edit"
                                                                className="rounded-lg p-1.5 text-ink-soft hover:bg-amber-50 hover:text-amber-600 transition-colors cursor-pointer"
                                                            >
                                                                <Pencil size={16} />
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={() => setHapusModal(item)}
                                                                title="Hapus"
                                                                aria-label="Hapus"
                                                                className="rounded-lg p-1.5 text-ink-soft hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                )}
                                            </tr>
                                        )) : (
                                            <tr>
                                                <td className="text-center py-12" colSpan={9}>
                                                    <p className="text-gray-500 text-sm">{debouncedSearch ? "Data yang anda cari tidak ditemukan " : "Belum ada barang hilang yang tercatat"}</p>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Elemen Penanda (Sentinel) & Indikator Muat Selanjutnya */}
                            <div ref={loadMoreRef} className="mt-4 flex justify-center py-3">
                                {isFetchingNextPage ? (
                                    <p className="text-sm text-ink-faint">Memuat data lainnya...</p>
                                ) : !hasNextPage && items.length > 0 ? (
                                    <p className="text-xs text-ink-faint">Semua data barang telah ditampilkan</p>
                                ) : null}
                            </div>
                        </div>

                        <TambahBarangHilangModal open={tambahModal} onClose={() => setTambahModal(false)} />

                        {prosesModal && (
                            <PengambilanBarangHilangModal dataId={prosesModal} onClose={() => setProsesModal(null)} />
                        )}

                        {editModal && (
                            <EditBarangHilangModal data={editModal} onClose={() => setEditModal(null)} />
                        )}

                        {hapusModal && (
                            <HapusBarangHilangModal data={hapusModal} onClose={() => setHapusModal(null)} />
                        )}
                    </motion.section>
                </div>
            )}
        </>
    )
}
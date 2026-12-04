import { motion } from "motion/react";
import AdminNavbar from "../../components/navbar/NavbarAdmin";
import { ChevronDown, Filter, Lock, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDebounce } from "../../hooks/useDebounce";
import GetAllPetugasAdminLogic from "../../logic/admin_super_admin_logic/petugas/GetAllPetugasAdmin";
import Loading from "../../components/loading/Loading";
import TambahPetugasAdminModal from "../../components/modal/petugas/TambahPetugasAdminModal";
import EditPetugasAdminModal from "../../components/modal/petugas/EditPetugasAdminModal";
import EditPasswordPetugasAdminModal from "../../components/modal/petugas/EditPasswordPetugasAdminModal";
import HapusPetugasAdminModal from "../../components/modal/petugas/HapusPetugasAdminModal";

export default function HalamanAdminManagementSuperAdmin() {
    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search, 400);
    const [filterStatus, setFilterStatus] = useState(null);
    const [tambahModal, setTambahModal] = useState(false);
    const [editModal, setEditModal] = useState(null);
    const [editPassword, setEditPassword] = useState(null);
    const [hapusModal, setHapusModal] = useState(null);
    const loadMoreRef = useRef(null);

    const { data, isLoading, isError, error, isFetching, hasNextPage, isFetchingNextPage, fetchNextPage } = GetAllPetugasAdminLogic(filterStatus, debouncedSearch);

    const items = data?.pages?.flatMap((page) => page.data) ?? [];

    const formatDate = (value) => {
        if (value === null) return '—'
        return new Date(value).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
    }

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
                        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">Daftar Petugas Admin</h1>

                        <div className="mt-5 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-row md:items-center gap-3">
                            <div className="relative sm:col-span-2 md:flex-1">
                                <Search
                                    size={17}
                                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint"
                                />
                                <input
                                    type="text"
                                    aria-label="Cari username petugas admin"
                                    placeholder="Cari username petugas admin…"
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
                                    <option value="aktif">Aktif</option>
                                    <option value="tidak_aktif">Tidak Aktif</option>
                                </select>
                                <ChevronDown
                                    size={16}
                                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-faint"
                                />
                            </div>

                            <button
                                type="button"
                                onClick={() => setTambahModal(true)}
                                className="inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-2xl font-medium bg-accent text-white hover:bg-accent-hover shadow-sm text-sm sm:text-[15px] lg:text-base px-5 lg:px-7 py-2.5 lg:py-3 shrink-0 transition-colors cursor-pointer"
                            >
                                <span>Tambah Admin</span>
                                <Plus size={18} />
                            </button>
                        </div>

                        <div className="mt-6">
                            <div className="rounded-2xl bg-paper border border-line-soft shadow-soft overflow-x-auto p-0 transition-shadow hover:shadow-lift">
                                <table className="w-full min-w-230 text-left text-sm">
                                    <thead className="border-b border-line-soft text-ink-faint">
                                        <tr>
                                            <th className="px-4 py-3 font-medium">No</th>
                                            <th className="px-4 py-3 font-medium">Username</th>
                                            <th className="px-4 py-3 font-medium">Email</th>
                                            <th className="px-4 py-3 font-medium">Status</th>
                                            <th className="px-4 py-3 font-medium">Created At</th>
                                            <th className="px-4 py-3 font-medium">Updated At</th>
                                            <th className="px-3 py-2.5 sm:px-4 sm:py-3 font-medium text-center">Aksi</th>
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
                                                className="border-b border-line-soft last:border-0 hover:bg-cloud/60"
                                            >
                                                <td className="px-4 py-3 text-ink-faint">{i + 1}</td>
                                                <td className="px-4 py-3 font-medium text-ink capitalize">{item.username}</td>
                                                <td className="px-4 py-3 font-medium text-ink">{item.email}</td>
                                                <td className="px-4 py-3">
                                                    {item.status === 'aktif' ? 'Aktif' : 'Tidak Aktif'}
                                                </td>
                                                <td className="px-4 py-3 font-medium text-ink capitalize">{formatDate(item.created_at)}</td>
                                                <td className="px-4 py-3 font-medium text-ink capitalize">{formatDate(item.updated_at)}</td>
                                                <td
                                                    onClick={(e) => e.stopPropagation()}
                                                    className="px-3 py-2.5 sm:px-4 sm:py-3"
                                                >
                                                    <div className="flex items-center justify-center gap-1.5">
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
                                                            onClick={() => setEditPassword(item)}
                                                            title="Edit Password"
                                                            aria-label="Edit Password"
                                                            className="rounded-lg p-1.5 text-ink-soft hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer"
                                                        >
                                                            <Lock size={16} />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => setHapusModal(item.id)}
                                                            title="Hapus"
                                                            aria-label="Hapus"
                                                            className="rounded-lg p-1.5 text-ink-soft hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr>
                                                <td className="text-center py-12" colSpan={9}>
                                                    <p className="text-gray-500 text-sm">{debouncedSearch ? "Petugas yang anda cari tidak ditemukan " : "Belum ada petugas yang tercatat"}</p>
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

                            <TambahPetugasAdminModal open={tambahModal} onClose={() => setTambahModal(false)} />

                            {editModal && (
                                <EditPetugasAdminModal data={editModal} onClose={() => setEditModal(null)} />
                            )}

                            {editPassword && (
                                <EditPasswordPetugasAdminModal data={editPassword} onClose={() => setEditPassword(null)} />
                            )}

                            {hapusModal && (
                                <HapusPetugasAdminModal dataId={hapusModal} onClose={() => setHapusModal(null)} />
                            )}
                        </div>
                    </motion.section>
                </div>
            )}
        </>
    )
}
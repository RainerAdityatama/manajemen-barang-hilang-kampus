import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { GetAllBarangHilangAdmin } from "../../../service/admin_super_admin_services/barang_hilang/GetAllBarangHilangAdmin";

const LIMIT = 10;

export default function GetAllBarangHilangAdminLogic(filter, search) {
    return useInfiniteQuery({
        queryKey: ['barang_hilang', 'admin', filter, search],
        queryFn: ({ pageParam = 0 }) => GetAllBarangHilangAdmin(filter, search, pageParam, LIMIT),
        // Memulai pengambilan data dari halaman pertama (indeks 0)
        initialPageParam: 0,
        // lastpage berisi terakhir, dan jumlah keseluruhan data ({ data: [...], count: 25 })
        // allPages adalah array yang menampung seluruh halaman yang sudah dimuat sejak awal ([halaman0, halaman1, ...])
        getNextPageParam: (lastPage, allPages) => {
            // Menghitung total seluruh baris data yang sudah tampil di layar saat ini
            // Contoh: jika sudah memuat 2 halaman berisi masing-masing 10 data, maka loadedCount = 20
            const loadedCount = allPages.reduce((total, page) => total + page.data.length, 0);
            // Membandingkan jumlah data yang sudah dimuat (20) dengan total keseluruhan data di database (lastPage.count, misal 25).
            return loadedCount < lastPage.count ? allPages.length : undefined; // mengembalikan allPages.length (yaitu 2) sebagai pageParam berikutnya (karena indeks halaman dimulai dari 0 dan 1).
        },
        placeholderData: keepPreviousData,
        staleTime: 1000 * 60 * 5,
    });
}
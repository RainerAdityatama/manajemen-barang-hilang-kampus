import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { GetDetailBarangHilangAdmin } from "../../../service/admin_super_admin_services/barang_hilang/GetDetailBarangHilangAdmin";

export default function GetDetailBarangHilangAdminLogic(id) {
    return useQuery({
        queryKey: ['barang_hilang', 'admin', 'detail', id],
        queryFn: () => GetDetailBarangHilangAdmin(id),
        placeholderData: keepPreviousData,
        staleTime: 1000 * 60 * 5,
    });
}
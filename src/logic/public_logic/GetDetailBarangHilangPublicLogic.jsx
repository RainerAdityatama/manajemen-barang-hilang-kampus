import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { GetDetailBarangHilangPublic } from "../../service/public_services/GetDetailBarangHilangPublic";

export default function GetDetailBarangHilangPublicLogic(id) {
    return useQuery({
        queryKey: ['barang_hilang', 'admin', 'detail', id],
        queryFn: () => GetDetailBarangHilangPublic(id),
        placeholderData: keepPreviousData,
        staleTime: 1000 * 60 * 5,
    });
}
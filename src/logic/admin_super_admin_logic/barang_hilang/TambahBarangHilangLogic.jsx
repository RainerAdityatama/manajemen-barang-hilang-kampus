import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { TambahBarangHilang } from "../../../service/admin_super_admin_services/barang_hilang/TambahBarangHilang";


export default function TambahBarangHilangLogic() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: TambahBarangHilang,

        onMutate: () => {
            const toastId = toast.loading("Sedang memproses data...");
            return { toastId }
        },

        onSuccess: (data, variables, contextToastId) => {
            toast.success("Berhasil menambah data barang hilang", { id: contextToastId.toastId });
            queryClient.invalidateQueries({ queryKey: ["barang_hilang"] });
        },

        onError: (error, variables, contextToastId) => {
            toast.error(error.message, { id: contextToastId.toastId });
        }
    });
}
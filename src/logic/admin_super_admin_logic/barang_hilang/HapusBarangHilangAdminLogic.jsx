import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { HapusBarangHilangAdmin } from "../../../service/admin_super_admin_services/barang_hilang/HapusBarangHilangAdmin";

export default function HapusBarangHilangAdminLogic() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: HapusBarangHilangAdmin,

        onMutate: () => {
            const toastId = toast.loading("Sedang memproses data...");
            return { toastId }
        },

        onSuccess: (data, variables, contextToastId) => {
            toast.success("Berhasil menghapus data barang hilang", { id: contextToastId.toastId });
            queryClient.invalidateQueries({ queryKey: ["barang_hilang"] });
        },

        onError: (error, variables, contextToastId) => {
            toast.error(error.message, { id: contextToastId.toastId });
        }
    });
}
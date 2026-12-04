import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { HapusPetugasAdmin } from "../../../service/admin_super_admin_services/petugas/HapusPetugasAdmin";

export default function HapusPetugasAdminLogic() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: HapusPetugasAdmin,

        onMutate: () => {
            const toastId = toast.loading("Sedang memproses data...");
            return { toastId };
        },

        onSuccess: (data, variables, contextToastId) => {
            toast.success("Berhasil menghapus akun admin petugas", { id: contextToastId.toastId });
            queryClient.invalidateQueries({ queryKey: ["admin_petugas"] });
            queryClient.invalidateQueries({ queryKey: ["barang_hilang"] });
        },

        onError: (error, variables, contextToastId) => {
            toast.error(error.message, { id: contextToastId.toastId });
        }
    });
}
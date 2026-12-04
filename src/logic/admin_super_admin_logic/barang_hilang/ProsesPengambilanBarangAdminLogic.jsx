import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { ProsesPengambilanBarang } from "../../../service/admin_super_admin_services/barang_hilang/ProsesPengambilanBarang";

export default function ProsesPengambilanBarangAdminLogic() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ProsesPengambilanBarang,

        onMutate: () => {
            const toastId = toast.loading("Sedang memproses data...");
            return { toastId }
        },

        onSuccess: (data, variables, contextToastId) => {
            toast.success("Berhasil memproses data barang hilang", { id: contextToastId.toastId });
            queryClient.invalidateQueries({ queryKey: ["barang_hilang"] });
        },

        onError: (error, variables, contextToastId) => {
            toast.error(error.message, { id: contextToastId.toastId });
        }
    });
}
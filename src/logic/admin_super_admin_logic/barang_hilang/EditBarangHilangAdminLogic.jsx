import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { EditBarangHilangAdmin } from "../../../service/admin_super_admin_services/barang_hilang/EditBarangHilangAdmin";

export default function EditBarangHilangAdminLogic() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: EditBarangHilangAdmin,

        onMutate: () => {
            const toastId = toast.loading("Sedang memproses data...");
            return { toastId }
        },

        onSuccess: (data, variables, contextToastId) => {
            toast.success("Berhasil mengedit data barang hilang", { id: contextToastId.toastId });
            queryClient.invalidateQueries({ queryKey: ["barang_hilang"] });
        },

        onError: (error, variables, contextToastId) => {
            toast.error(error.message, { id: contextToastId.toastId });
        }
    });
}
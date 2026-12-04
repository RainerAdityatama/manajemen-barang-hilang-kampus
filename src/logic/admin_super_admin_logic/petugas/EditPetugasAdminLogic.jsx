import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { EditPetugasAdmin } from "../../../service/admin_super_admin_services/petugas/EditPetugasAdmin";

export default function EditpetugasAdminLogic() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: EditPetugasAdmin,

        onMutate: () => {
            const toastId = toast.loading("Sedang memproses data...");
            return { toastId }
        },

        onSuccess: (data, variables, contextToastId) => {
            toast.success("Berhasil mengedit petugas admin", { id: contextToastId.toastId });
            queryClient.invalidateQueries({ queryKey: ["admin_petugas"] });
            queryClient.invalidateQueries({ queryKey: ["barang_hilang"] });
        },

        onError: (error, variables, contextToastId) => {
            toast.error(error.message, { id: contextToastId.toastId });
        }
    });
}
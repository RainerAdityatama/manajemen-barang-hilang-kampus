import { useMutation, useQueryClient } from "@tanstack/react-query";
import { TambahPetugasAdmin } from "../../../service/admin_super_admin_services/petugas/TambahPetugasAdmin";
import toast from "react-hot-toast";

export default function TambahPetugasAdminLogic() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: TambahPetugasAdmin,

        onMutate: () => {
            const toastId = toast.loading("Sedang memproses data...");
            return { toastId };
        },

        onSuccess: (data, variables, contextToastId) => {
            toast.success("Berhasil menambahkan admin petugas baru", { id: contextToastId.toastId });
            queryClient.invalidateQueries({ queryKey: ["admin_petugas"] });
        },

        onError: (error, variables, contextToastId) => {
            toast.error(error.message, { id: contextToastId.toastId });
        }
    });
}
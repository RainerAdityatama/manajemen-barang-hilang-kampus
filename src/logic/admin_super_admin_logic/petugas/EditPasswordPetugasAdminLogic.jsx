import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { EditPasswordPetugasAdmin } from "../../../service/admin_super_admin_services/petugas/EditPasswordPetugasAdmin";

export default function EditPasswordPetugasAdminLogic() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: EditPasswordPetugasAdmin,

        onMutate: () => {
            const toastId = toast.loading("Sedang memproses data...");
            return { toastId };
        },

        onSuccess: (data, variables, contextToastId) => {
            toast.success("Berhasil mengedit password admin petugas", { id: contextToastId.toastId });
            queryClient.invalidateQueries({ queryKey: ["admin_petugas"] });
        },

        onError: (error, variables, contextToastId) => {
            toast.error(error.message, { id: contextToastId.toastId });
        }
    });
}
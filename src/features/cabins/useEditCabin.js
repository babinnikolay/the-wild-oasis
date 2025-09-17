import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditCabin } from "../../services/apiCabins.js";
import toast from "react-hot-toast";

export function useEditCabin() {
  const queryClient = useQueryClient();

  const { mutate: editCabin, isLoading: isEditing } = useMutation({
    mutationFn: ({ newCabinData, id }) => createEditCabin(newCabinData, id),
    onSuccess: () => {
      toast.success("Cabin successfully saved");
      queryClient.invalidateQueries({ queryKey: ["cabin"] });
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { isEditing, editCabin };
}

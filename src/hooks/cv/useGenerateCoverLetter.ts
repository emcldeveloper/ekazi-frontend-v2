import { generateCoverLetter } from "@/services/cv-builder.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useGenerateCoverLetter = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: generateCoverLetter,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cover-letters"],
      });
    },
  });
};

import { generateCvPdf } from "@/services/cv-builder.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useGenerateCv = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: generateCvPdf,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cv-list"],
      });
    },
  });
};

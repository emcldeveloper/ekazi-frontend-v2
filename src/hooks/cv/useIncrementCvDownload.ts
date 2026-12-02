import { incrementTemplateDownload } from "@/services/cv-builder.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useIncrementCVDownload = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: incrementTemplateDownload,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["templates-meta"],
      });
      queryClient.invalidateQueries({
        queryKey: ["template-views"],
      });
    },
  });
};

import { incrementTemplateView } from "@/services/cv-builder.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useIncrementCvView = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: incrementTemplateView,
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

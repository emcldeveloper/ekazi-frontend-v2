import { getCoverLetters } from "@/services/cv-builder.service";
import { useQuery } from "@tanstack/react-query";

export const useCoverLetterList = ({
  enabled = true,
}: { enabled?: boolean } = {}) => {
  return useQuery({
    queryKey: ["cover-letters"],
    queryFn: getCoverLetters,
    enabled,
  });
};

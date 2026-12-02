import { getCvs } from "@/services/cv-builder.service";
import { useQuery } from "@tanstack/react-query";

export const useCvList = ({ enabled = true }: { enabled?: boolean } = {}) => {
  return useQuery({
    queryKey: ["cvs"],
    queryFn: getCvs,
    enabled,
  });
};

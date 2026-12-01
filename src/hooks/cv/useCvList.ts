import { getCvs } from "@/services/cv-builder.service";
import { useQuery } from "@tanstack/react-query";

export const useCvList = () => {
  return useQuery({
    queryKey: ["cvs"],
    queryFn: getCvs,
  });
};

import { getTemplatesMeta } from "@/services/cv-builder.service";
import { useQuery } from "@tanstack/react-query";

export const useTemplatesMeta = () =>
  useQuery({
    queryKey: ["templates-meta"],
    queryFn: getTemplatesMeta,
  });

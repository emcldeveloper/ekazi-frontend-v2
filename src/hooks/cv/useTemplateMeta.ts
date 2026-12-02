import { singleTemplateMeta } from "@/services/cv-builder.service";
import { useQuery } from "@tanstack/react-query";

export const useTemplateViews = (id: number) =>
  useQuery({
    queryKey: ["template-views", id],
    queryFn: () => singleTemplateMeta(id),
  });

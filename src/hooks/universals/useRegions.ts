import { getRegions } from "@/services/universals.service";
import { useQuery } from "@tanstack/react-query";

type UseRegionsParams = {
  countryId?: number | null;
  page?: number;
  limit?: number;
  search?: string;
};

export const useRegions = ({
  countryId,
  page = 1,
  limit = 100,
  search = "",
}: UseRegionsParams) => {
  return useQuery({
    queryFn: () => getRegions({ countryId, page, limit, search }),
    queryKey: ["regions", countryId, search, page, limit],
    enabled: !!countryId,
  });
};

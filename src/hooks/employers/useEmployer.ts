import { getEmployer } from "@/services/employers.service";
import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";

export const useEmployer = (id: number) => {
  return useQuery({
    queryFn: () => getEmployer(id),
    queryKey: ["employer-details", id],
    enabled: !!id,
    // A missing employer will not appear on retry, so show "not found" at once.
    retry: (failureCount, error) =>
      !(isAxiosError(error) && error.response?.status === 404) &&
      failureCount < 3,
  });
};

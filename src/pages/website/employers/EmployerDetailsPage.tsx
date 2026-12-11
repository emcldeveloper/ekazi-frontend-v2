import { Link, useParams } from "react-router-dom";
import { isAxiosError } from "axios";
import { ArrowLeft, Building2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { useEmployer } from "@/hooks/employers";
import HomeLayout from "@/layouts/HomeLayout";
import { getErrorMessage } from "@/utils/axios-helpers";
import EmployerDetails from "./EmployerDetails";

const LoadingSkeleton = () => (
  <div
    role="status"
    aria-label="Loading employer"
    className="animate-pulse space-y-10 py-8"
  >
    <div className="flex flex-col gap-5 sm:flex-row">
      <div className="h-24 w-24 shrink-0 rounded-2xl bg-muted" />
      <div className="flex-1 space-y-3">
        <div className="h-7 w-2/3 rounded bg-muted" />
        <div className="h-4 w-1/2 rounded bg-muted" />
        <div className="h-6 w-3/4 rounded-full bg-muted" />
      </div>
    </div>
    <div className="h-32 rounded-xl bg-muted" />
    <div className="h-48 rounded-xl bg-muted" />
  </div>
);

const EmployerDetailsPage = () => {
  const { id } = useParams();
  const {
    data: employer,
    isLoading,
    error,
    refetch,
  } = useEmployer(Number(id));

  const loadFailed =
    error && !(isAxiosError(error) && error.response?.status === 404);

  return (
    <HomeLayout>
      <main className="mx-auto min-h-[65vh] max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
        <Button
          variant="ghost"
          nativeButton={false}
          render={<Link to="/employers" />}
        >
          <ArrowLeft />
          Back to employers
        </Button>

        {isLoading ? (
          <LoadingSkeleton />
        ) : employer ? (
          <EmployerDetails employer={employer} />
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Building2 />
              </EmptyMedia>
              <EmptyTitle>
                {loadFailed ? "Could not load employer" : "Employer not found"}
              </EmptyTitle>
              <EmptyDescription>
                {loadFailed
                  ? getErrorMessage(error)
                  : "This employer may have been removed or is no longer available."}
              </EmptyDescription>
            </EmptyHeader>
            {loadFailed && (
              <EmptyContent>
                <Button onClick={() => refetch()}>Try again</Button>
              </EmptyContent>
            )}
          </Empty>
        )}
      </main>
    </HomeLayout>
  );
};

export default EmployerDetailsPage;

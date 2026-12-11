import { useEffect, useRef, useState, type ElementType } from "react";
import {
  ArrowRight,
  Building2,
  Loader2,
  SearchIcon,
  Users,
  X,
} from "lucide-react";

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DataPagination } from "@/components/data-pagination";

import { useEmployers } from "@/hooks/employers";
import { useDebounce } from "@/hooks/useDebounce";
import HomeLayout from "@/layouts/HomeLayout";
import EmployerCard from "./EmployerCard";
import FeaturedEmployersBanner, {
  RECRUITMENT_LOGIN_URL,
} from "./components/FeaturedEmployersBanner";

const SectionHeading = ({
  title,
  highlight,
  subtitle,
}: {
  icon: ElementType;
  title: string;
  highlight: string;
  subtitle: string;
}) => (
  <div className="max-w-2xl">
    <h2 className="mt-4 text-3xl font-bold tracking-tight text-Blue dark:text-foreground sm:text-4xl">
      {title} <span className="text-Orange">{highlight}</span>
    </h2>
    <p className="mt-3 text-base text-muted-foreground">{subtitle}</p>
  </div>
);

const EmployerCardSkeleton = () => (
  <Card>
    <div className="flex animate-pulse flex-col gap-5 px-6">
      <div className="flex items-center gap-4">
        <div className="size-16 shrink-0 rounded-xl bg-muted" />
        <div className="flex-1 space-y-2">
          <div className="h-5 w-2/3 rounded bg-muted" />
          <div className="h-4 w-1/3 rounded bg-muted" />
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-border pt-4">
        <div className="h-4 w-36 rounded bg-muted" />
        <div className="h-8 w-28 rounded-full bg-muted" />
      </div>
    </div>
  </Card>
);

const EmployersPage = () => {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(24);
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);
  const directoryRef = useRef<HTMLDivElement>(null);

  const {
    data: employersData,
    isLoading,
    isFetching,
  } = useEmployers({
    page,
    limit: perPage,
    search: debouncedSearch,
  }) as any;

  const employers = employersData?.data ?? [];
  const isSearching = search !== debouncedSearch || (isFetching && !isLoading);

  // Bring the directory back into view when the page changes (not on first load).
  const prevPage = useRef(page);
  useEffect(() => {
    if (prevPage.current === page) return;
    prevPage.current = page;
    directoryRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [page]);

  const updateSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handlePerPageChange = (value: number) => {
    setPerPage(value);
    setPage(1);
  };

  return (
    <HomeLayout>
      {/* 1. HERO — employer entry point */}
      <FeaturedEmployersBanner />

      {/* 4. DIRECTORY — companies already hiring */}
      <section className="bg-background py-16 lg:py-24">
        <div
          ref={directoryRef}
          className="mx-auto max-w-6xl scroll-mt-24 px-4 sm:px-6"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              icon={Users}
              title="Companies already"
              highlight="hiring on Ekazi"
              subtitle="Join organisations across every industry that find their talent here."
            />

            {/* Search */}
            <label className="flex w-full items-center gap-3 rounded-full border border-border bg-card px-5 py-3 shadow-sm transition focus-within:border-Orange/50 focus-within:ring-4 focus-within:ring-Orange/10 md:w-80">
              {isSearching ? (
                <Loader2 className="h-5 w-5 shrink-0 animate-spin text-Orange" />
              ) : (
                <SearchIcon className="h-5 w-5 shrink-0 text-muted-foreground" />
              )}
              <input
                type="search"
                value={search}
                onChange={(e) => updateSearch(e.target.value)}
                placeholder="Search companies"
                aria-label="Search employers"
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => updateSearch("")}
                  aria-label="Clear search"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>
          </div>

          <div className="mt-10 lg:mt-12">
            {isLoading ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <EmployerCardSkeleton key={i} />
                ))}
              </div>
            ) : employers.length === 0 ? (
              <div className="rounded-3xl border-2 border-dashed border-border py-12">
                <Empty>
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <Building2 />
                    </EmptyMedia>
                    <EmptyTitle>
                      {debouncedSearch
                        ? "No matching employers"
                        : "Be the first employer here"}
                    </EmptyTitle>
                    <EmptyDescription>
                      {debouncedSearch
                        ? `We couldn't find any company matching "${debouncedSearch}". Try a different name.`
                        : "Sign in to the recruitment platform and post your first job to appear here."}
                    </EmptyDescription>
                  </EmptyHeader>
                  {debouncedSearch ? (
                    <Button variant="outline" onClick={() => updateSearch("")}>
                      Clear search
                    </Button>
                  ) : (
                    <a
                      href={RECRUITMENT_LOGIN_URL}
                      className="mt-4 inline-flex h-10 items-center gap-1 rounded-full bg-Orange px-6 text-sm font-semibold text-white hover:bg-orange-600"
                    >
                      Post a Job <ArrowRight className="h-4 w-4" />
                    </a>
                  )}
                </Empty>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 gap-5 transition-opacity duration-300 md:grid-cols-2 lg:gap-6 ${
                  isFetching ? "opacity-60" : "opacity-100"
                }`}
              >
                {employers.map((employer: any, i: number) => (
                  <div
                    key={employer.id}
                    className="employer-card-in grid grid-cols-1"
                    style={{ animationDelay: `${Math.min(i, 11) * 40}ms` }}
                  >
                    <EmployerCard employer={employer} />
                  </div>
                ))}
              </div>
            )}

            {!isLoading &&
              employers.length > 0 &&
              Number(employersData?.totalPages) > 0 && (
                <div className="mt-10 border-t border-border pt-6">
                  <DataPagination
                    page={employersData?.page}
                    perPage={employersData?.limit}
                    totalPages={employersData?.totalPages}
                    onPageChange={setPage}
                    onPerPageChange={handlePerPageChange}
                  />
                </div>
              )}
          </div>
        </div>
      </section>

      <style>{`
        .employer-card-in { animation: employer-card-in 0.5s ease-out both; }
        @keyframes employer-card-in {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) { .employer-card-in { animation: none; } }
      `}</style>
    </HomeLayout>
  );
};

export default EmployersPage;

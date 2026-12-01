import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Download, FileText, Plus, Trash2, UserRound } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { useCvList } from "@/hooks/cv";
import type { CvFile } from "@/@types/cv";

const ROUTES = {
  cvBuilder: "/app/cv-builder",
};

const formatFileSize = (size: string) => {
  const bytes = Number(size);
  if (!Number.isFinite(bytes) || bytes <= 0) return null;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

/** Template name (or file name) without the `.pdf` extension and timestamp. */
const getCvTitle = (cv: CvFile) =>
  (cv.template_name || cv.file_name)
    .replace(/\.pdf$/i, "")
    .replace(/_pdf_cv_\d{10,}$/i, "")
    .replace(/_\d{10,}$/, "")
    .replace(/_/g, " ")
    .trim() || cv.file_name;

function CvPreview() {
  return (
    <div aria-hidden="true" className="h-44 overflow-hidden bg-muted px-5 pt-5 sm:px-7">
      <div className="flex h-full overflow-hidden rounded-t-md bg-white shadow-lg shadow-slate-900/10">
        <div className="flex w-[34%] flex-col items-center gap-2 bg-Blue px-2.5 pt-4">
          <span className="flex size-10 items-center justify-center rounded-full bg-white/20 text-white">
            <UserRound className="size-5" />
          </span>
          <div className="mt-1 h-1.5 w-4/5 rounded-full bg-white/40" />
          <div className="h-1.5 w-3/5 rounded-full bg-white/30" />
          <div className="mt-2 h-1.5 w-4/5 rounded-full bg-white/30" />
          <div className="h-1.5 w-2/3 rounded-full bg-white/30" />
        </div>
        <div className="flex-1 space-y-2 p-3.5">
          <div className="h-2.5 w-3/5 rounded-full bg-Blue/85" />
          <div className="h-1.5 w-2/5 rounded-full bg-slate-200" />
          <div className="mt-4! h-1.5 w-1/3 rounded-full bg-slate-300" />
          <div className="h-1.5 w-full rounded-full bg-slate-200" />
          <div className="h-1.5 w-[90%] rounded-full bg-slate-200" />
          <div className="mt-4! h-1.5 w-1/3 rounded-full bg-slate-300" />
          <div className="h-1.5 w-[95%] rounded-full bg-slate-200" />
          <div className="h-1.5 w-4/5 rounded-full bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

const SavedTemplatesPage = () => {
  const navigate = useNavigate();
  const [cvToDelete, setCvToDelete] = useState<CvFile | null>(null);
  const { data: cvListData, isLoading, isError } = useCvList();

  // The endpoint may return a single CV object or a list.
  const rawCvs = cvListData?.data;
  const cvs: CvFile[] = Array.isArray(rawCvs)
    ? rawCvs
    : rawCvs
      ? [rawCvs]
      : [];

  const downloadPdf = (cv: CvFile) => {
    // Cross-origin files ignore `download` and open in a new tab instead.
    const link = document.createElement("a");
    link.href = cv.file_url;
    link.download = cv.file_name;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const showEmpty = !isLoading && !isError && cvs.length === 0;

  return (
    <div className="space-y-4">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-Blue">My CVs</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            CVs you've built and saved as PDF, ready to download or attach when
            you apply.
          </p>
        </div>

        {cvs.length > 0 && (
          <Button type="button" onClick={() => navigate(ROUTES.cvBuilder)}>
            <Plus aria-hidden="true" />
            Build a new CV
          </Button>
        )}
      </header>

      {isError && (
        <p role="alert" className="text-sm text-destructive">
          We couldn’t load your CVs. Please try again later.
        </p>
      )}

      {showEmpty ? (
        <section className="mt-6 rounded-xl border border-border bg-card">
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FileText aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>No saved CVs yet</EmptyTitle>
              <EmptyDescription>
                Build a CV from your ekazi profile, choose a template, and
                download it as a PDF. It will appear here.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button type="button" onClick={() => navigate(ROUTES.cvBuilder)}>
                <Plus aria-hidden="true" />
                Build your first CV
              </Button>
            </EmptyContent>
          </Empty>
        </section>
      ) : (
        <section
          aria-label="Your saved CVs"
          aria-busy={isLoading}
          className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
        >
          {isLoading &&
            Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                aria-hidden="true"
                className="min-h-72 animate-pulse rounded-3xl bg-muted"
              />
            ))}

          {cvs.map((cv) => {
            const title = getCvTitle(cv);
            const size = formatFileSize(cv.file_size);

            return (
              <article
                key={cv.id}
                className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground"
              >
                <CvPreview />

                <div className="flex flex-1 flex-col p-5 sm:px-7">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="min-w-0 truncate text-lg font-bold">
                      {title}
                    </h2>
                    <span className="shrink-0 rounded-md bg-Orange/15 px-2 py-1 font-mono text-[11px] font-semibold text-Orange">
                      PDF
                    </span>
                  </div>
                  <p
                    className="mt-1 truncate text-sm text-muted-foreground"
                    title={cv.file_name}
                  >
                    {cv.file_name}
                  </p>
                  {size && (
                    <p className="mt-2 text-sm text-muted-foreground">{size}</p>
                  )}

                  <div className="mt-auto flex items-center justify-end gap-2 pt-6">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon-lg"
                      onClick={() => downloadPdf(cv)}
                      aria-label={`Download ${title} as PDF`}
                      title="Download PDF"
                    >
                      <Download aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon-lg"
                      onClick={() => setCvToDelete(cv)}
                      aria-label={`Delete ${title}`}
                      title="Delete"
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      <AlertDialog
        open={cvToDelete !== null}
        onOpenChange={(open) => {
          if (!open) setCvToDelete(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this CV?</AlertDialogTitle>
            <AlertDialogDescription>
              “{cvToDelete ? getCvTitle(cvToDelete) : ""}” will be permanently
              deleted. This can’t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                // TODO: delete cvToDelete once the API endpoint exists.
                setCvToDelete(null);
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default SavedTemplatesPage;

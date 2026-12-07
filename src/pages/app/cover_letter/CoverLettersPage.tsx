import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Download, Plus, Trash2 } from "lucide-react";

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
import { useUser } from "@/hooks/auth/useUser";
import { useCoverLetterList } from "@/hooks/cv";
import type { CoverLetterFile } from "@/@types/cover-letter";
import { downloadFile } from "@/utils/file-helpers";

const ROUTES = {
  newLetter: "/app/cover-letters/new",
};

const formatFileSize = (size: string) => {
  const bytes = Number(size);
  if (!Number.isFinite(bytes) || bytes <= 0) return null;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

/** File name without the `.pdf` extension and the trailing timestamp. */
const getLetterTitle = (letter: CoverLetterFile) =>
  letter.file_name.replace(/\.pdf$/i, "").replace(/_\d{10,}$/, "") ||
  letter.file_name;

const ICON_BUTTON_CLASS =
  "size-11 shrink-0 rounded-xl border-slate-200 bg-white text-slate-700 shadow-none hover:bg-slate-50";

function LetterPreview({ candidateName }: { candidateName: string }) {
  return (
    <div
      aria-hidden="true"
      className="h-40 overflow-hidden bg-[#ECEDF2] px-5 pt-5 sm:px-7"
    >
      <div className="h-full overflow-hidden rounded-t-md bg-white shadow-lg shadow-slate-900/10">
        <div className="h-8 truncate bg-[#1D4FA3] px-4 py-2 text-xs font-bold text-white">
          {candidateName}
        </div>
        <div className="space-y-2 p-4">
          <div className="h-1.5 w-2/5 rounded-full bg-[#ECECF3]" />
          <div className="h-1.5 w-1/3 rounded-full bg-[#ECECF3]" />
          <div className="mt-4! h-1.5 w-full rounded-full bg-[#ECECF3]" />
          <div className="h-1.5 w-[92%] rounded-full bg-[#ECECF3]" />
          <div className="h-1.5 w-[98%] rounded-full bg-[#ECECF3]" />
        </div>
      </div>
    </div>
  );
}

export default function CoverLettersPage() {
  const navigate = useNavigate();
  const [letterToDelete, setLetterToDelete] = useState<CoverLetterFile | null>(
    null,
  );
  const { data: user } = useUser();
  const { data: coverLetterData, isLoading, isError } = useCoverLetterList();

  // The endpoint may return a single letter object or a list.
  const rawLetters = coverLetterData?.data;
  const letters: CoverLetterFile[] = Array.isArray(rawLetters)
    ? rawLetters
    : rawLetters
      ? [rawLetters]
      : [];
  const candidateName = user?.name || user?.username || "";

  return (
    <div className="space-y-4">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-Blue">
            My cover letters
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Write once, then attach a letter when you apply. Cover letters are
            optional — your ekazi profile is always shared with employers.
          </p>
        </div>
        <Button type="button" onClick={() => navigate(ROUTES.newLetter)}>
          <Plus className="size-4" aria-hidden="true" />
          New cover letter
        </Button>
      </header>

      <section
        aria-label="Your cover letters"
        className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
      >
        <button
          type="button"
          onClick={() => navigate(ROUTES.newLetter)}
          className="group flex min-h-72 flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed border-slate-300 p-6 transition-colors hover:border-[#1D4FA3] hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA3] focus-visible:ring-offset-2"
        >
          <span className="flex size-14 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition-colors group-hover:text-[#1D4FA3]">
            <Plus className="size-6" aria-hidden="true" />
          </span>
          <span className="font-semibold text-slate-600">
            Start a new letter
          </span>
        </button>

        {isLoading &&
          Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              aria-hidden="true"
              className="min-h-72 animate-pulse rounded-3xl bg-muted"
            />
          ))}

        {letters.map((letter) => {
          const title = getLetterTitle(letter);
          const size = formatFileSize(letter.file_size);

          return (
          <article
            key={letter.id}
            className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white"
          >
            <LetterPreview candidateName={candidateName} />

            <div className="flex flex-1 flex-col p-5 sm:px-7">
              <h2 className="truncate text-lg font-bold text-slate-950">
                {title}
              </h2>
              <p className="mt-1 truncate text-sm text-slate-600">
                {letter.file_name}
              </p>
              <p className="mt-2 text-sm text-slate-400">
                <span className="capitalize">{letter.template_name}</span>
                {size && (
                  <>
                    <span className="mx-1">·</span>
                    {size}
                  </>
                )}
              </p>

              <div className="mt-auto flex items-center justify-end gap-2 pt-6">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    downloadFile(letter.file_url, `${title}.pdf`)
                  }
                  aria-label={`Download ${title} as PDF`}
                  title="Download PDF"
                  className={ICON_BUTTON_CLASS}
                >
                  <Download className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => setLetterToDelete(letter)}
                  aria-label={`Delete ${title}`}
                  title="Delete"
                  className={`${ICON_BUTTON_CLASS} hover:border-red-200 hover:bg-red-50 hover:text-red-600`}
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </article>
          );
        })}
      </section>

      {isError && (
        <p role="alert" className="text-sm text-destructive">
          We couldn’t load your cover letters. Please try again later.
        </p>
      )}

      <AlertDialog
        open={letterToDelete !== null}
        onOpenChange={(open) => {
          if (!open) setLetterToDelete(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this cover letter?</AlertDialogTitle>
            <AlertDialogDescription>
              “{letterToDelete ? getLetterTitle(letterToDelete) : ""}” will be permanently deleted. This can’t
              be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                // TODO: delete letterToDelete.
                setLetterToDelete(null);
              }}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

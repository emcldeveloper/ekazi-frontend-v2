import { useState } from "react";
import { FileText, Loader } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCoverLetterList, useCvList } from "@/hooks/cv";
import type { CvFile } from "@/@types/cv";
import type { CoverLetterFile } from "@/@types/cover-letter";

type SavedFile = CvFile | CoverLetterFile;

interface SavedDocument {
  key: string;
  file: SavedFile;
}

interface SavedDocumentsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Receives the selected documents, downloaded as PDF files. */
  onAdd: (files: File[]) => void;
}

// The list endpoints may return a single object or a list.
const toList = <T,>(data: T | T[] | null | undefined): T[] =>
  Array.isArray(data) ? data : data ? [data] : [];

const withPdfExtension = (name: string) =>
  name.toLowerCase().endsWith(".pdf") ? name : `${name}.pdf`;

// A fixed `lastModified` keeps the same saved document from being attached
// twice, because the page de-duplicates on name, size and lastModified.
const downloadAsFile = async (saved: SavedFile): Promise<File> => {
  const res = await fetch(saved.file_url);
  if (!res.ok) throw new Error(`Could not download ${saved.file_name}`);

  const blob = await res.blob();

  return new File([blob], withPdfExtension(saved.file_name), {
    type: blob.type || saved.mime_type || "application/pdf",
    lastModified: 0,
  });
};

const SavedDocumentsDialog = ({
  open,
  onOpenChange,
  onAdd,
}: SavedDocumentsDialogProps) => {
  const cvQuery = useCvList({ enabled: open });
  const coverLetterQuery = useCoverLetterList({ enabled: open });

  const [selected, setSelected] = useState<Map<string, SavedFile>>(new Map());
  const [isDownloading, setIsDownloading] = useState(false);

  const cvs: SavedDocument[] = toList(cvQuery.data?.data).map((file) => ({
    key: `cv-${file.id}`,
    file,
  }));
  const coverLetters: SavedDocument[] = toList(coverLetterQuery.data?.data).map(
    (file) => ({ key: `cover-letter-${file.id}`, file }),
  );

  const toggle = (doc: SavedDocument, checked: boolean) => {
    setSelected((current) => {
      const next = new Map(current);
      if (checked) next.set(doc.key, doc.file);
      else next.delete(doc.key);
      return next;
    });
  };

  const handleOpenChange = (next: boolean) => {
    if (isDownloading) return;
    if (!next) setSelected(new Map());
    onOpenChange(next);
  };

  const handleAdd = async () => {
    setIsDownloading(true);

    const results = await Promise.allSettled(
      Array.from(selected.values()).map(downloadAsFile),
    );

    setIsDownloading(false);

    const files = results
      .filter((r): r is PromiseFulfilledResult<File> => r.status === "fulfilled")
      .map((r) => r.value);
    const failed = results.length - files.length;

    if (failed > 0) {
      toast.error(
        `${failed} document${failed > 1 ? "s" : ""} could not be downloaded. Try again or upload ${failed > 1 ? "them" : "it"} instead.`,
      );
    }

    if (files.length > 0) {
      onAdd(files);
      setSelected(new Map());
      onOpenChange(false);
    }
  };

  const renderList = (
    docs: SavedDocument[],
    query: { isLoading: boolean; isError: boolean },
    label: string,
  ) => {
    if (query.isLoading) {
      return (
        <div className="flex justify-center py-10">
          <Spinner />
        </div>
      );
    }

    if (query.isError || docs.length === 0) {
      return (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FileText />
            </EmptyMedia>
            <EmptyTitle>
              {query.isError ? `Couldn't load your ${label}` : `No saved ${label}`}
            </EmptyTitle>
            <EmptyDescription>
              {query.isError
                ? "Please try again later, or upload a file instead."
                : `${label[0].toUpperCase()}${label.slice(1)} you create in eKazi will appear here.`}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      );
    }

    return (
      <ul className="max-h-72 space-y-3 overflow-y-auto py-1">
        {docs.map((doc) => (
          <li key={doc.key}>
            <Field orientation="horizontal">
              <Checkbox
                id={doc.key}
                checked={selected.has(doc.key)}
                onCheckedChange={(checked) => toggle(doc, checked)}
                disabled={isDownloading}
              />
              <FieldContent>
                <FieldLabel htmlFor={doc.key}>{doc.file.file_name}</FieldLabel>
                {doc.file.template_name && (
                  <FieldDescription>{doc.file.template_name}</FieldDescription>
                )}
              </FieldContent>
            </Field>
          </li>
        ))}
      </ul>
    );
  };

  const count = selected.size;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Choose from my documents</DialogTitle>
          <DialogDescription>
            Attach CVs and cover letters you've saved in eKazi.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="cvs">
          <TabsList>
            <TabsTrigger value="cvs">CVs ({cvs.length})</TabsTrigger>
            <TabsTrigger value="cover-letters">
              Cover letters ({coverLetters.length})
            </TabsTrigger>
          </TabsList>
          <TabsContent value="cvs">
            {renderList(cvs, cvQuery, "CVs")}
          </TabsContent>
          <TabsContent value="cover-letters">
            {renderList(coverLetters, coverLetterQuery, "cover letters")}
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={isDownloading}
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleAdd}
            disabled={count === 0 || isDownloading}
          >
            {isDownloading && <Loader className="animate-spin" aria-hidden="true" />}
            {isDownloading
              ? "Attaching..."
              : `Attach${count > 0 ? ` ${count}` : ""}`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SavedDocumentsDialog;

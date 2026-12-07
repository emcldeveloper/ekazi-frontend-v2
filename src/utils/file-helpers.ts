import { BASE_URL } from "@/config";

export const getFileUrl = (path: string | null | undefined): string => {
  if (!path) return "";
  // Already a full URL (e.g. S3, Cloudinary), leave it alone
  if (/^https?:\/\//i.test(path)) return path;
  return `${BASE_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
};

export const getFileNameFromUrl = (url: string | null | undefined): string => {
  if (!url) return "";
  const fullName = url.split("/").pop() as string;
  const dotIndex = fullName.lastIndexOf(".");
  if (dotIndex === -1) return fullName;

  const name = fullName.slice(0, dotIndex);
  const ext = fullName.slice(dotIndex);

  return name.length > 10 ? `${name.slice(0, 7)}...${ext}` : fullName;
};

const saveBlob = (blob: Blob, fileName: string) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

/** Downloads a file, given its contents or its URL, without opening a tab. */
export const downloadFile = async (
  file: Blob | string,
  fileName: string,
): Promise<void> => {
  if (typeof file !== "string") {
    saveBlob(file, fileName);
    return;
  }

  let blob: Blob;
  try {
    const res = await fetch(file);
    if (!res.ok) throw new Error(`Download failed: ${res.status}`);
    blob = await res.blob();
  } catch {
    // The file's server may not allow cross-origin reads. A hidden iframe still
    // triggers the download, since the server sends it as an attachment.
    const iframe = document.createElement("iframe");
    iframe.style.display = "none";
    iframe.src = file;
    document.body.appendChild(iframe);
    setTimeout(() => iframe.remove(), 60_000);
    return;
  }

  saveBlob(blob, fileName);
};

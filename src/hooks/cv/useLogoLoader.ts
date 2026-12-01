import { useState, useEffect } from "react";

/**
 * Loads a logo image from a URL and converts it to a base64 data URL.
 * Using base64 ensures the logo renders correctly in the generated PDF.
 *
 * @param src - Path or URL to the logo image (e.g. "/logo.png")
 * @param maxWidth - Optional width (px) to downscale to, keeping the aspect
 *   ratio. Keeps the data URL small enough to send in API payloads.
 * @returns base64 data URL or null while loading / on error
 */
export function useLogoLoader(
  src: string | null | undefined,
  maxWidth?: number,
): string | null {
  const [logoSrc, setLogoSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!src) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const scale =
        maxWidth && img.naturalWidth > maxWidth
          ? maxWidth / img.naturalWidth
          : 1;
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      const ctx: CanvasRenderingContext2D = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      setLogoSrc(canvas.toDataURL("image/png"));
    };
    img.onerror = () => setLogoSrc(null);
    img.src = src;
  }, [src, maxWidth]);

  return logoSrc;
}

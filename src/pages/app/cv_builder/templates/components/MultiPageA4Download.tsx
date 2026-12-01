import { A4_W } from "../../data/constants";
import type { ReactNode, Ref } from "react";

type MultiPageA4DownloadProps = {
  containerRef: Ref<HTMLDivElement>;
  children?: ReactNode;
};

/**
 * Unscaled, unsliced render of a CV template. Its outerHTML is sent to the
 * PDF service, which handles pagination, the footer and the watermark.
 */
export default function MultiPageA4Download({
  containerRef,
  children,
}: MultiPageA4DownloadProps) {
  return (
    <div
      ref={containerRef}
      style={{
        width: `${A4_W}px`,
        background: "#fff",
        boxSizing: "border-box",
        position: "relative",
      }}
    >
      <div style={{ padding: "48px 52px 52px 52px" }} className="cv-content">
        {children}
      </div>
    </div>
  );
}

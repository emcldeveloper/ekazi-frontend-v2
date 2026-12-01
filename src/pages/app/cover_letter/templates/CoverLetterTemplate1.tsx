import type { CSSProperties } from "react";

import type { CoverLetterContent } from "@/@types/cover-letter";

import {
  letterDateParts,
  recipientLines,
  salutation,
  subjectLine,
} from "../utils";

export const COVER_LETTER_TEMPLATE_ID = "1";

interface CoverLetterTemplate1Props {
  letter: CoverLetterContent;
  /**
   * Fixed page width in px. Set it for the PDF render: sizes become px so
   * the HTML is self-contained. When omitted, the letter fills its container
   * and scales with container query units (live preview).
   */
  width?: number;
}

/**
 * Formal block letter: sender and recipient at the top left, a centred and
 * underlined REF line, justified paragraphs and a "Sincerely," sign-off.
 *
 * Styles are inline (like the CV templates) so the HTML sent to the PDF
 * service renders without the app's stylesheet. Sizes keep A4 proportions
 * (12pt Times on a 210mm page with 1-inch margins). The page is paper, so it
 * stays white with black text in both light and dark mode.
 */
const CoverLetterTemplate1 = ({ letter, width }: CoverLetterTemplate1Props) => {
  const { sender } = letter;
  const date = letterDateParts(letter.date);
  const recipient = recipientLines(letter);

  // A percentage of the page width.
  const unit = (percent: number) =>
    width ? `${((percent * width) / 100).toFixed(2)}px` : `${percent}cqw`;

  const senderLines = [
    sender.fullName,
    sender.location,
    sender.phone,
    sender.email,
  ].filter(Boolean);

  const wrapper: CSSProperties = width
    ? { width: `${width}px` }
    : { width: "100%", containerType: "inline-size" };

  const page: CSSProperties = {
    boxSizing: "border-box",
    width: "100%",
    // The preview shows a full A4 sheet; the PDF service paginates the
    // download, so it only takes the height of its content.
    ...(width ? {} : { aspectRatio: "210 / 297" }),
    padding: unit(12.1),
    background: "#fff",
    color: "#000",
    fontFamily: "'Times New Roman', Times, serif",
    fontSize: unit(2.016),
    lineHeight: 1.2,
  };

  const reset: CSSProperties = { margin: 0 };
  const address: CSSProperties = { fontStyle: "normal", margin: 0 };

  return (
    <div style={wrapper}>
      <article aria-label="Cover letter" style={page}>
        <address style={address}>
          {senderLines.map((line) => (
            <p key={line} style={reset}>
              {line}
            </p>
          ))}
          {date && (
            <p style={reset}>
              {date.day}
              <sup style={{ fontSize: "0.6em" }}>{date.suffix}</sup>{" "}
              {date.rest}
            </p>
          )}
        </address>

        {recipient.length > 0 && (
          <address style={{ ...address, marginTop: "1.2em" }}>
            {recipient.map((line, index) => (
              <p key={`${index}-${line}`} style={reset}>
                {line}
                {index === 0 ? "," : ""}
              </p>
            ))}
          </address>
        )}

        <p style={{ margin: "1.2em 0 0" }}>{salutation(letter)}</p>

        <h2
          style={{
            margin: "1em 0 0",
            fontSize: "1em",
            fontWeight: "normal",
            textAlign: "center",
            textDecoration: "underline",
            textUnderlineOffset: "0.15em",
          }}
        >
          {subjectLine(letter.position)}
        </h2>

        {letter.paragraphs.map((paragraph, index) => (
          <p key={index} style={{ margin: "1em 0 0", textAlign: "justify" }}>
            {paragraph}
          </p>
        ))}

        <p style={{ margin: "1em 0 0" }}>Sincerely,</p>
        <p style={reset}>{sender.fullName}</p>
      </article>
    </div>
  );
};

export default CoverLetterTemplate1;

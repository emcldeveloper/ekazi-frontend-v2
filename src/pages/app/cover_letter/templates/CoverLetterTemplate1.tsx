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
}

/**
 * Formal block letter: sender and recipient at the top left, a centred and
 * underlined REF line, justified paragraphs and a "Sincerely," sign-off.
 *
 * Sizes use container query units so the preview keeps A4 proportions
 * (12pt Times on a 210mm page with 1-inch margins) at any width. The page is
 * paper, so it stays white with black text in both light and dark mode.
 */
const CoverLetterTemplate1 = ({ letter }: CoverLetterTemplate1Props) => {
  const { sender } = letter;
  const date = letterDateParts(letter.date);
  const recipient = recipientLines(letter);

  const senderLines = [
    sender.fullName,
    sender.location,
    sender.phone,
    sender.email,
  ].filter(Boolean);

  return (
    <div className="@container w-full">
      <article
        aria-label="Cover letter"
        className="aspect-[210/297] w-full bg-white px-[12.1cqw] py-[12.1cqw] font-['Times_New_Roman',Times,serif] text-[2.016cqw] leading-[1.2] text-black"
      >
        <address className="not-italic">
          {senderLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {date && (
            <p>
              {date.day}
              <sup className="text-[0.6em]">{date.suffix}</sup> {date.rest}
            </p>
          )}
        </address>

        {recipient.length > 0 && (
          <address className="mt-[1.2em] not-italic">
            {recipient.map((line, index) => (
              <p key={`${index}-${line}`}>
                {line}
                {index === 0 ? "," : ""}
              </p>
            ))}
          </address>
        )}

        <p className="mt-[1.2em]">{salutation(letter)}</p>

        <h2 className="mt-[1em] text-center font-normal underline underline-offset-[0.15em]">
          {subjectLine(letter.position)}
        </h2>

        {letter.paragraphs.map((paragraph, index) => (
          <p key={index} className="mt-[1em] text-justify">
            {paragraph}
          </p>
        ))}

        <p className="mt-[1em]">Sincerely,</p>
        <p>{sender.fullName}</p>
      </article>
    </div>
  );
};

export default CoverLetterTemplate1;

import type { CoverLetterContent } from "@/@types/cover-letter";

export const DEFAULT_RECIPIENT_TITLE = "Hiring Manager";

export function todayAsInputValue(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function ordinalSuffix(day: number): string {
  if (day % 100 >= 11 && day % 100 <= 13) return "th";
  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

/** Splits `2025-12-02` into the parts of "2nd December 2025". */
export function letterDateParts(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;

  const monthName = new Date(year, month - 1, day).toLocaleDateString(
    "en-GB",
    { month: "long" },
  );

  return { day, suffix: ordinalSuffix(day), rest: `${monthName} ${year}` };
}

/** Turns textarea input into paragraphs. A blank line starts a new one. */
export function toParagraphs(...blocks: string[]): string[] {
  return blocks
    .flatMap((block) => block.split(/\n\s*\n/))
    .map((paragraph) => paragraph.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);
}

export function recipientLines(letter: CoverLetterContent): string[] {
  return [
    letter.recipientName,
    letter.recipientTitle,
    letter.company,
    letter.companyAddress,
  ]
    .map((line) => line.trim())
    .filter(Boolean);
}

export function salutation(letter: CoverLetterContent): string {
  const name = letter.recipientName.trim();
  return name ? `Dear ${name},` : "Dear Sir/Madam,";
}

export function subjectLine(position: string): string {
  const role = position.trim();
  return `REF: APPLICATION FOR ${role ? role.toUpperCase() : "THE POSITION"}`;
}

/** File name without the extension, safe for every OS. */
export function toFileName(value: string, fallback: string): string {
  const safe = value
    .replace(/[<>:"/\\|?*]+/g, "")
    .replace(/\s+/g, "_")
    .trim();
  return safe || fallback;
}

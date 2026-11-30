/** Applicant details printed at the top of the letter. */
export interface CoverLetterSender {
  fullName: string;
  location: string;
  phone: string;
  email: string;
}

/** Everything a cover letter template needs to render the letter. */
export interface CoverLetterContent {
  sender: CoverLetterSender;
  /** ISO date, `YYYY-MM-DD`. Templates render it as "2nd December 2025". */
  date: string;
  recipientName: string;
  recipientTitle: string;
  company: string;
  companyAddress: string;
  position: string;
  /** Body paragraphs, in order. */
  paragraphs: string[];
}

export interface GenerateCoverLetterPayload {
  /** Template number, e.g. "1". */
  template: string;
  /** PDF file name without the extension. */
  name: string;
  applicantId: number;
  letter: CoverLetterContent;
}

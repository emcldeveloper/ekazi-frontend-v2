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

/** A generated cover letter PDF saved for the applicant. */
export interface CoverLetterFile {
  id: string;
  applicant_id: string;
  file_name: string;
  file_url: string;
  mime_type: string;
  file_size: string;
  template_name: string;
}

export interface CoverLetterListResponse {
  success: boolean;
  message: string;
  /** The API may return a single letter or a list. */
  data: CoverLetterFile | CoverLetterFile[] | null;
}

export interface GenerateCoverLetterPayload {
  /** Full HTML document of the rendered letter. */
  template: string;
  /** PDF file name without the extension. */
  name: string;
  applicantId?: number;
  watermark?: boolean;
  logoBase64?: string;
  watermarkBase64?: string;
}

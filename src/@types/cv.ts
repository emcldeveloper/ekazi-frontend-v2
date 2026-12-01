/** A generated CV PDF saved for the applicant. */
export interface CvFile {
  id: number;
  applicant_id: number;
  file_name: string;
  file_url: string;
  mime_type: string;
  file_size: string;
  template_name: string;
}

export interface CvListResponse {
  success: boolean;
  message: string;
  /** The API may return a single CV or a list. */
  data: CvFile | CvFile[] | null;
}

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

/** View and download counts recorded for a CV template. */
export interface TemplateMeta {
  id: number;
  template_id: number;
  template_name: string;
  download_count: number;
  views: number;
  created_at: string;
  updated_at: string;
}

export interface TemplatesMetaResponse {
  success: boolean;
  message: string;
  data: TemplateMeta[];
}

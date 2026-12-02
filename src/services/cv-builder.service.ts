import api from "@/lib/axios";
import type {
  CoverLetterListResponse,
  GenerateCoverLetterPayload,
} from "@/@types/cover-letter";
import type { CvListResponse, TemplatesMetaResponse } from "@/@types/cv";

export const getTemplatesMeta = async (): Promise<TemplatesMetaResponse> => {
  const res = await api.get<TemplatesMetaResponse>(
    "/applicant/cv-template-downloads/templates",
  );
  return res.data;
};

export const singleTemplateMeta = async (id: number) => {
  const res = await api.get(`/applicant/cv-template-downloads/templates/${id}`);
  return res.data?.data;
};

export const incrementTemplateDownload = async (payload: {
  template_id: number;
  template_name: string;
}) => {
  const res = await api.post(
    "/applicant/cv-template-downloads/increment-downloads",
    payload,
  );
  return res.data;
};

export const incrementTemplateView = async (payload: {
  template_id: number;
  template_name: string;
}) => {
  const res = await api.post(
    "/applicant/cv-template-downloads/increment-view",
    payload,
  );
  return res.data;
};

// GENERATE CV PDF FROM RENDERED HTML
// The backend renders the template HTML (as shown in the browser) to a PDF.
export interface GenerateCvPdfPayload {
  template: string;
  name: string;
  applicantId?: number;
  watermark?: boolean;
  logoBase64?: string;
  watermarkBase64?: string;
}

// Posts rendered template HTML to a PDF endpoint. Resolves to the PDF file
// itself, or to a download link when the API responds with JSON
// (`{ data: { link } }` or `{ body: { link } }`).
const renderHtmlPdf = async (
  url: string,
  payload: GenerateCvPdfPayload | GenerateCoverLetterPayload,
): Promise<Blob | string> => {
  const res = await api.post<Blob>(url, payload, {
    responseType: "blob",
  });

  const contentType = String(res.headers["content-type"] ?? "");
  if (!contentType.includes("application/json")) return res.data;

  const json = JSON.parse(await res.data.text());
  const link = json?.data?.link ?? json?.body?.link;

  if (!link) {
    throw new Error(
      "The PDF was generated, but no download link was returned.",
    );
  }

  return link;
};

export const generateCvPdf = (payload: GenerateCvPdfPayload) =>
  renderHtmlPdf("/applicant/cv/pdf", payload);

// View downloaded cvs
export const getCvs = async (): Promise<CvListResponse> => {
  const res = await api.get<CvListResponse>(`/applicant/cv/pdf`);
  return res.data;
};

// COVER LETTERS APIs
// Same flow as the CV: the rendered letter HTML is converted to a PDF.
export const generateCoverLetter = (payload: GenerateCoverLetterPayload) =>
  renderHtmlPdf("/applicant/cover-letter/pdf", payload);

// View saved cover letters
export const getCoverLetters = async (): Promise<CoverLetterListResponse> => {
  const res = await api.get<CoverLetterListResponse>(
    `/applicant/cover-letter/pdf`,
  );
  return res.data;
};

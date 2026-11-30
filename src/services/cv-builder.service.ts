import api from "@/lib/axios";
import oldApi from "@/lib/axios-old";
import type { GenerateCoverLetterPayload } from "@/@types/cover-letter";

export const getCvCountApi = async () => {
  const res = await oldApi.get("/applicant/getcvno");
  return res.data;
};

export const incrementCvCountApi = async (data: any) => {
  const res = await oldApi.post("/applicant/countcv", data);
  return res.data;
};

export const getCvProfileApi = async (applicantId: any) => {
  const res = await oldApi.get(`/cv/cv_builder/${applicantId}`);
  return res.data;
};

// GENERATE CV PDF

export const generateCvPdf = async (payload: {
  template: string;
  name: string;
  applicantId: number;
}) => {
  const res = await api.post("/applicant/cv/pdf", payload);

  window.open(res.data.body.link, "_blank");

  return res.data;
};

/**
 * Save downloaded CVs
 */
export const saveCvApi = async (payload: any) => {
  const res = await oldApi.post("/applicant/savedCv", payload);
  return res.data;
};

/**
 * Fetch downloaded CVs
 */
export const getMyCvApi = async (applicantId: number) => {
  const res = await oldApi.get(`/applicant/mycv/${applicantId}`);

  return res.data;
};

/**
 * Delete downloaded CVs
 */
export const deleteCvApi = async (id: number) => {
  const res = await oldApi.delete(`/applicant/deletecv/${id}`);
  return res.data;
};

// Bookmark CV Templates
export const bookmarkApi = async (payload: any) => {
  const res = await oldApi.post("/cv/bookmarks", payload);
  return res.data;
};

export const getBookmarksApi = async (applicant_id: any) => {
  const res = await oldApi.get(`/cv/bookmarks/${applicant_id}`);
  return res.data;
};

// Bookmark CV Templates
export const downloadsApi = async (payload: any) => {
  const res = await oldApi.post("/cv/downloads", payload);
  return res.data;
};

export const getCvDownloadsApi = async (template_id: any) => {
  const res = await oldApi.get(`/cv/downloads/${template_id}`);
  return res.data;
};

// COVER LETTERS APIs
export const generateCoverLetter = async (
  payload: GenerateCoverLetterPayload,
) => {
  const res = await api.post("/applicant/cover-letter/pdf", payload);

  window.open(res.data.body.link, "_blank");

  return res.data;
};

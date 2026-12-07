import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Download, Eye } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { useCVData } from "@/context/TemplatesContext";
import type { Applicant } from "@/@types/profile/profile";
import { getErrorMessage } from "@/utils/axios-helpers";
import { downloadFile } from "@/utils/file-helpers";
import {
  cloneWithInlineSpacing,
  collectCss,
  collectFontCss,
} from "@/utils/collect-css";

import { TAILWIND_TEMPLATE_IDS, TEMPLATES } from "./data/constants";
import {
  useTemplatesMeta,
  useCVNormalized,
  useGenerateCv,
  useIncrementCVDownload,
  useLogoLoader,
  useSubscriptionPlans,
} from "@/hooks/cv";
import MultiPageA4Preview from "./templates/components/MultiPageA4Preview";
import MultiPageA4Download from "./templates/components/MultiPageA4Download";
import DownloadModal from "./components/DownloadModal";
import PaymentModal from "./components/PaymentModal";

interface PaymentPlan {
  id: number;
  name: string;
  price: number;
  duration_days: number;
}

interface SelectedPaymentPlan {
  id: number;
  name: string;
  price: number;
  period: string;
}

const PreviewTemplate = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const templateId = Number(id);

  const [showModal, setShowModal] = useState(false);
  const [openPaymentModal, setOpenPaymentModal] = useState(false);
  const [paymentPlan, setPaymentPlan] = useState<SelectedPaymentPlan | null>(
    null,
  );

  const { data: templatesMetaData } = useTemplatesMeta();
  const selectedTemplateMeta = templatesMetaData?.data.find(
    (item) => item.template_id === templateId,
  );
  const selectedViewCount = selectedTemplateMeta?.views ?? 0;
  const selectedDownloadCount = selectedTemplateMeta?.download_count ?? 0;

  const { data: templateData } = useCVData() as { data?: Applicant };
  const applicant_id = templateData?.applicant_id;
  const profile = useCVNormalized(templateData);
  // Downscaled to roughly their rendered size (footer logo ~14px tall,
  // watermark 550px wide) so the PDF request payload stays small.
  const logoSrc = useLogoLoader("/assets/logos/logo.png", 120);
  const watermarkSrc = useLogoLoader("/assets/logos/ekazi-tie.png", 550);

  //  const fileName = `${profile.fullName.replace(/\s+/g, "_")}_CV.pdf`;
  const fileName = `${profile.fullName.replace(/\s+/g, "_")}`;
  const [pdfName, setPdfName] = useState(fileName);
  const safeFileName = pdfName?.replace(/[<>:"/\\|?*]+/g, "")?.trim() || "CV";
  const finalFileName = `${safeFileName}.pdf`;

  const selectedMeta = TEMPLATES.find((t) => t.id === templateId);
  const SelectedComponent = selectedMeta?.Component;

  // Payments
  const subscriptionStatus = "premium"; // Replace with actual subscription status from user data

  const { data: plans } = useSubscriptionPlans();
  const subscriptionPlans = plans?.data || [];

  const scaledContainerRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  // Unscaled off-screen render whose HTML is sent to the PDF service.
  const downloadRef = useRef<HTMLDivElement>(null);

  // Scale A4 to fit container width
  const recalcScale = useCallback(() => {
    if (!scaledContainerRef.current) return;
  }, []);

  useEffect(() => {
    recalcScale();
    window.addEventListener("resize", recalcScale);
    return () => window.removeEventListener("resize", recalcScale);
  }, [recalcScale]);

  // Send the rendered template HTML to the PDF service and download the file.
  const { mutate: generateCv, isPending: isDownloading } = useGenerateCv();
  const { mutate: incrementDownload } = useIncrementCVDownload();

  const downloadCv = async (withWatermark: boolean) => {
    setShowModal(false);

    const element = downloadRef.current;
    if (!applicant_id || !element) {
      toast.error("Your profile is still loading. Please try again.");
      return;
    }

    toast("Generating PDF...");

    // Templates styled with Tailwind need their CSS and fonts sent along; the
    // others are fully inline-styled.
    const usesTailwind = TAILWIND_TEMPLATE_IDS.has(templateId);
    const styles = usesTailwind
      ? `<style>${await collectFontCss(element)}\n${collectCss(element)}</style>`
      : "";
    const content = usesTailwind ? cloneWithInlineSpacing(element) : element;

    const html = `<!DOCTYPE html>
<html>
  <head><meta charset="utf-8" /></head>
  <body>${styles}${content.outerHTML}</body>
</html>`;

    generateCv(
      {
        template: html,
        name: finalFileName,
        applicantId: Number(applicant_id),
        watermark: withWatermark,
        // useLogoLoader already returns base64 data URLs, which the PDF
        // renderer can use without reaching the frontend.
        logoBase64: logoSrc ?? "",
        // Only needed when the PDF is watermarked.
        watermarkBase64: withWatermark ? (watermarkSrc ?? "") : "",
      },
      {
        onSuccess: async (result) => {
          await downloadFile(result, finalFileName);

          toast.success("PDF downloaded");

          // Fire-and-forget: a failed count shouldn't affect the download
          if (selectedMeta) {
            incrementDownload({
              template_id: selectedMeta.id,
              template_name: selectedMeta.name,
            });
          }
        },
        onError: (error) => {
          toast.error(getErrorMessage(error));
        },
      },
    );
  };

  // Download handlers
  const handleDownloadClick = () => {
    setShowModal(true);
  };

  const handlePayPerDownload = (plan: PaymentPlan) => {
    setShowModal(false);

    setPaymentPlan({
      id: plan.id,
      name: plan.name,
      price: plan.price,
      period: `/ ${Math.floor(plan.duration_days / 30)} month(s)`,
    });

    setOpenPaymentModal(true);
  };

  return (
    <>
      <div>
        <Button variant="secondary" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft />
          Back
        </Button>
      </div>

      <div className="flex justify-between">
        <div>
          <span className="hidden sm:block text-sm sm:text-base text-Blue font-bold">
            {selectedMeta?.name}
          </span>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Eye size={16} /> {selectedViewCount}
            </span>
            <span className="flex items-center gap-2">
              <Download size={16} /> {selectedDownloadCount}
            </span>
          </div>
        </div>

        <div className="flex gap-4">
          <Button
            onClick={handleDownloadClick}
            disabled={isDownloading}
            className="bg-Blue hover:bg-blue-900"
          >
            <Download className="mr-1" />
            {isDownloading ? "Generating…" : "Download"}
          </Button>
        </div>
      </div>

      <div>
        {/* Scaled A4 visible preview */}
        <div className="mx-auto w-full max-w-[1000px]">
          <MultiPageA4Preview
            containerRef={previewRef}
            shadow={true}
            watermark={true}
            logoSrc={logoSrc ?? undefined}
            watermarkSrc={watermarkSrc ?? undefined}
          >
            {SelectedComponent && <SelectedComponent profile={profile} />}
          </MultiPageA4Preview>
        </div>

        {/* Hidden off-screen render — used only for PDF generation */}
        {SelectedComponent && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "-9999px",
              top: 0,
              zIndex: -1,
            }}
          >
            <MultiPageA4Download containerRef={downloadRef}>
              <SelectedComponent profile={profile} />
            </MultiPageA4Download>
          </div>
        )}
      </div>

      <DownloadModal
        open={showModal}
        onClose={() => setShowModal(false)}
        subscriptionStatus={subscriptionStatus}
        onDownloadFree={() => downloadCv(true)}
        onDownloadPro={() => downloadCv(false)}
        onPayPerDownload={handlePayPerDownload}
        subscriptionPlans={subscriptionPlans}
        pdfName={pdfName}
        setPdfName={setPdfName}
      />

      <PaymentModal
        open={openPaymentModal}
        onClose={() => setOpenPaymentModal(false)}
        plan={paymentPlan}
        onSuccess={() => downloadCv(true)}
      />
    </>
  );
};

export default PreviewTemplate;

import { useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  Users,
  Briefcase,
  Banknote,
  Calendar,
  Share,
  CopyIcon,
  ExternalLink,
  FolderDown,
} from "lucide-react";
import { FaFacebook, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { toast } from "sonner";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import { BASE_URL, DEFAULT_IMG, IMG_BASE } from "@/config";
import { getErrorMessage } from "@/utils/axios-helpers";
import { useJobDetails, useSaveJob } from "@/hooks/jobs";

import LoadingState from "@/components/loading-state";
import CheckCompleteProfile from "../../profile/components/CheckCompleteProfile";

import {
  downloadBlob,
  generateJobPdf,
  getJobPdfFileName,
  shareJobPdf,
} from "@/lib/jobPdf";
import { capitalizeText } from "@/utils/helpers";

interface JobDetailsProps {
  jobId: number;
}

const JobDetails = ({ jobId }: JobDetailsProps) => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const isLoggedIn = Boolean(token);

  const { data: job, isLoading } = useJobDetails(jobId);

  const { mutate: saveJobMutate } = useSaveJob();

  const [profileComplete, setProfileComplete] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const pdfCache = useRef<{
    jobId: number | null;
    promise: Promise<Blob> | null;
  }>({ jobId: null, promise: null });

  const isExpired = job?.status === "Expired";

  const numberOfApplications = job?.job_email
    ? (job?.total_non_user_applicants ?? 0)
    : (job?.total_applicants ?? 0);

  const logo = job?.client?.logo;
  const primaryLogo = logo ? `${BASE_URL}/${logo}` : DEFAULT_IMG;
  const secondaryLogo = logo ? `${IMG_BASE}/${logo}` : DEFAULT_IMG;

  const shareTitle = `Job Opening: ${
    job?.position?.name
  } at ${job?.client?.name ?? ""}`;

  const shareLink = `${job?.position?.name}`;

  const encodedTitle = encodeURIComponent(shareTitle);
  const encodedLink = encodeURIComponent(shareLink);
  const shareUrl = `${window.location.origin}/jobs?search=${encodedLink}`;
  const encodedUrl = encodeURIComponent(shareUrl);

  const handleApply = () => {
    if (!job) return;

    // Email applications
    if (job.job_email) {
      navigate(
        isLoggedIn ? "/app/external-applications/email" : "/jobs/email",
        {
          state: { jobId: job.id },
        },
      );
      return;
    }

    // External applications
    if (job.job_external_url) {
      window.open(job.job_external_url.external_url, "_blank");
      return;
    }

    // Require authentication
    if (!isLoggedIn) {
      navigate("/login", {
        state: {
          from: `/app/jobs?jobId=${jobId}`,
        },
      });
      return;
    }

    // Profile completion check still loading
    if (profileComplete === null) {
      toast.info("Checking your profile. Please try again shortly.");
      return;
    }

    // Profile is incomplete
    if (!profileComplete) {
      setShowProfileModal(true);
      return;
    }

    // Profile complete — proceed with application
    navigate(`/app/jobs/${jobId}/apply`);
  };

  const handleSaveJob = () => {
    if (!isLoggedIn) {
      navigate("/login");
    }

    saveJobMutate(
      {
        job_id: job.id,
      },
      {
        onSuccess: (res) => {
          toast.success(res?.message ?? "Job saved");
        },
        onError: (err) => {
          toast.error(getErrorMessage(err));
        },
      },
    );
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);

      toast.success("Link copied");
    } catch (error) {
      console.error(error);
      toast.error("Unable to copy the job link");
    }
  };

  /* ---------- PDF ---------- */

  // Build the PDF once per job and reuse it. Started when the Share menu opens,
  // so it's usually ready by the time the user taps "Share PDF" (browsers only
  // allow navigator.share shortly after a tap, so we want no long wait).
  const getPdf = () => {
    const cached = pdfCache.current;
    if (cached.jobId === job.id && cached.promise) return cached.promise;

    const promise = generateJobPdf(job, { shareUrl, shareTitle });
    promise.catch(() => {
      pdfCache.current = { jobId: null, promise: null };
    });
    pdfCache.current = { jobId: job.id, promise };
    return promise;
  };

  const handleMenuOpenChange = (open: boolean) => {
    if (open) getPdf().catch(() => {});
  };

  const handleDownloadPdf = async () => {
    setPdfBusy(true);
    try {
      const blob = await getPdf();
      downloadBlob(blob, getJobPdfFileName(job));
    } catch (error) {
      console.error(error);
      toast.error("Unable to generate the PDF");
    } finally {
      setPdfBusy(false);
    }
  };

  const handleSharePdf = async () => {
    setPdfBusy(true);
    try {
      const blob = await getPdf();
      const result = await shareJobPdf(blob, getJobPdfFileName(job), {
        title: shareTitle,
        text: `${shareTitle}\n${shareUrl}`,
      });
      if (result === "downloaded") {
        toast.info(
          "Sharing files isn't supported here, so the PDF was downloaded",
        );
      }
    } catch (error) {
      console.error(error);
      toast.error("Unable to share the PDF");
    } finally {
      setPdfBusy(false);
    }
  };

  if (isLoading) {
    return <LoadingState />;
  }

  return (
    <div className="space-y-4 my-5">
      {/* Header */}
      <div className="flex gap-4 items-center">
        <div className="w-[120px] h-[75px] flex items-center justify-center">
          <img
            key={primaryLogo}
            src={primaryLogo}
            alt={job?.client?.name || "Company Logo"}
            className="max-h-full max-w-full object-contain"
            onError={({ currentTarget: img }) => {
              const attempted = img.getAttribute("src");

              if (attempted === DEFAULT_IMG) return;

              img.src =
                attempted === primaryLogo && secondaryLogo !== primaryLogo
                  ? secondaryLogo
                  : DEFAULT_IMG;
            }}
          />
        </div>
        <div className="text-start">
          <h2 className="font-semibold text-lg">
            {capitalizeText(job?.position?.name)}
          </h2>
          <p className="text-sm text-muted-foreground">{job?.client?.name}</p>
        </div>
      </div>

      <Separator />

      {/* Top Stats */}
      <div className="grid grid-cols-3 text-start gap-4">
        <div className="flex gap-1 items-center text-sm">
          <Eye size={16} className="text-orange-500" />
          <span>{job?.statistics?.[0]?.job_views ?? 0}</span>
          <span>Views</span>
        </div>

        <div className="flex gap-1 items-center text-sm">
          <Users size={16} className="text-orange-500" />
          <span>{numberOfApplications}</span>
          <span>Applicants</span>
        </div>

        <div className="flex gap-1 items-center text-sm">
          <Briefcase size={16} className="text-orange-500" />
          <span>{job?.job_type?.name}</span>
        </div>

        <div className="flex gap-1 items-center text-sm">
          <Banknote size={16} className="text-orange-500" />
          <span>
            {job.entry_salary || job.exit_salary
              ? `${job.entry_salary ?? 0} - ${job.exit_salary}`
              : "Negotiable"}
          </span>
        </div>

        <div className="flex gap-1 items-center text-sm">
          <Calendar size={16} className="text-orange-500" />
          <span>{new Date(job.dead_line).toDateString() ?? "Deadline"}</span>
        </div>
      </div>

      <Separator />

      {/* Details */}
      <div className="space-y-4 text-sm">
        <Section title="Reporting Structure">
          {job.report_to?.[0]?.report_to && (
            <Item label="Report To" value={job.report_to?.[0].report_to} />
          )}
          {job.report_to?.[0]?.supervises && (
            <Item label="Supervision" value={job.report_to?.[0].supervises} />
          )}
          {job.report_to?.[0]?.interacts_with && (
            <Item
              label="Interacts With"
              value={job.report_to?.[0].interacts_with}
            />
          )}
        </Section>

        <Section title="Job Requirements">
          {job.position_level?.name && (
            <Item label="Job Level" value={job.position_level?.name} />
          )}
          {job.gender?.name && <Item label="Gender" value={job.gender?.name} />}
          {job.years_experience && (
            <Item label="Experience" value={`${job.years_experience} Years`} />
          )}
        </Section>
      </div>

      <Separator />

      {/* Duties */}
      <div>
        <h3 className="font-semibold mb-2">Main Duties</h3>
        <div
          className="prose prose-sm max-w-none
                 prose-headings:font-semibold
                 prose-ul:list-disc
                 prose-ul:pl-6 dark:text-white"
          dangerouslySetInnerHTML={{
            __html: job.requirements?.[0]?.main_duties,
          }}
        />
      </div>

      <div>
        <h3 className="font-semibold mb-2">Other Requirements</h3>
        <div
          className="prose prose-sm max-w-none
                 prose-headings:font-semibold
                 prose-ul:list-disc
                 prose-ul:pl-6 dark:text-white"
          dangerouslySetInnerHTML={{
            __html: job.other_requirements?.[0]?.other_requirement,
          }}
        />
      </div>

      <Separator />

      {/* Social + Actions */}
      <div className="flex justify-between items-center gap-4">
        <div className="flex gap-2">
          {isExpired ? null : (
            <>
              <Button
                onClick={handleApply}
                className=" bg-Blue hover:bg-blue-900"
              >
                Apply Now
              </Button>

              <Button
                variant="outline"
                className=""
                onClick={isLoggedIn ? handleSaveJob : () => navigate("/login")}
              >
                Save Job
              </Button>
            </>
          )}
        </div>

        {isExpired ? null : (
          <DropdownMenu onOpenChange={handleMenuOpenChange}>
            <DropdownMenuTrigger
              render={<Button variant="outline" className="rounded-full" />}
            >
              <Share /> Share
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuItem
                  onClick={handleCopyLink}
                  className="cursor-pointer"
                >
                  <CopyIcon size={16} />
                  <span>Copy Link</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FaWhatsapp color="#25D366" />
                  <a
                    href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
                    target="_blank"
                  >
                    WhatsApp
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FaLinkedin color="#0077b5" />
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                    target="_blank"
                  >
                    Linkedin
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FaFacebook color="#3b5998" />
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                    target="_blank"
                  >
                    Facebook
                  </a>
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuGroup>
                <DropdownMenuItem
                  onClick={handleSharePdf}
                  disabled={pdfBusy}
                  className="cursor-pointer"
                >
                  <ExternalLink size={16} />
                  <span>Share as PDF</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={handleDownloadPdf}
                  disabled={pdfBusy}
                  className="cursor-pointer"
                >
                  <FolderDown size={16} />
                  <span>Download PDF</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {isLoggedIn && (
        <CheckCompleteProfile
          showProfileCompleteModal={showProfileModal}
          setShowProfileCompleteModal={setShowProfileModal}
          setProfileComplete={setProfileComplete}
        />
      )}
    </div>
  );
};

const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <div>
    <h3 className="font-semibold mb-2">{title}</h3>
    <div className="space-y-1">{children}</div>
  </div>
);

const Item = ({ label, value }: { label: string; value: string }) => (
  <div className="grid grid-cols-3">
    <span className="font-medium">{label}:</span>
    <span className="col-span-2 text-muted-foreground">{value}</span>
  </div>
);

export default JobDetails;

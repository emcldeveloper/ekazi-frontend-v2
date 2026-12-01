import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useForm, type FieldErrors } from "react-hook-form";
import { toast } from "sonner";
import {
  Building2,
  Download,
  ExternalLink,
  FilePenLine,
  User,
  Zap,
} from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

import type { Applicant } from "@/@types/profile/profile";
import type { CoverLetterContent } from "@/@types/cover-letter";
import { useCVData } from "@/context/TemplatesContext";
import {
  useCVNormalized,
  useGenerateCoverLetter,
  useLogoLoader,
} from "@/hooks/cv";
import { getErrorMessage } from "@/utils/axios-helpers";

import { A4_W } from "../cv_builder/data/constants";
import CoverLetterTemplate1 from "./templates/CoverLetterTemplate1";
import {
  DEFAULT_RECIPIENT_TITLE,
  toFileName,
  toParagraphs,
  todayAsInputValue,
} from "./utils";

/* -------------------------------------------------------------------------- */
/* Form model                                                                 */
/* -------------------------------------------------------------------------- */

interface CoverLetterFormValues {
  letterName: string;
  date: string;
  recipientName: string;
  recipientTitle: string;
  company: string;
  companyAddress: string;
  position: string;
  opening: string;
  body: string;
  closing: string;
}

type FieldName = keyof CoverLetterFormValues;
type StepId = "details" | "recipient" | "content";
type Tone = "Professional" | "Confident" | "Friendly";

const STEPS: {
  id: StepId;
  title: string;
  description: string;
  icon: typeof User;
  required: FieldName[];
}[] = [
  {
    id: "details",
    title: "Your details",
    description:
      "Pulled from your eKazi profile. Name the file so you can find it later.",
    icon: User,
    required: [],
  },
  {
    id: "recipient",
    title: "Recipient",
    description: "Who you are writing to.",
    icon: Building2,
    required: ["company"],
  },
  {
    id: "content",
    title: "Letter content",
    description: "The role and the paragraphs of your letter.",
    icon: FilePenLine,
    required: ["position", "opening", "body", "closing"],
  },
];

const REQUIRED_FIELDS = STEPS.flatMap((step) => step.required);

const TONES: Tone[] = ["Professional", "Confident", "Friendly"];

function draftParagraphs(
  tone: Tone,
  position: string,
  company: string,
): Pick<CoverLetterFormValues, "opening" | "body" | "closing"> {
  const role = position.trim();
  const employer = company.trim() || "your organisation";

  const drafts: Record<
    Tone,
    Pick<CoverLetterFormValues, "opening" | "body" | "closing">
  > = {
    Professional: {
      opening: `I am writing to express my interest in the ${role} position at ${employer}. I would welcome the opportunity to contribute my skills and experience to your team.`,
      body: `In my previous roles, I have developed the experience needed to take on the responsibilities of this position. I work carefully, communicate clearly and take ownership of my results.\n\nBeyond my technical skills, I bring a strong work ethic and a willingness to keep learning, and I am keen to apply these strengths at ${employer}.`,
      closing: `Thank you for considering my application. I look forward to the possibility of discussing how my skills and experience align with your needs.`,
    },
    Confident: {
      opening: `I am applying for the ${role} position at ${employer} because I am confident that I can make a strong contribution to your team.`,
      body: `I bring relevant experience, sound judgement and a commitment to delivering results. I learn quickly, solve problems independently and hold my work to a high standard.\n\nI am ready to bring that same approach to ${employer} from day one.`,
      closing: `I would welcome the opportunity to show you what I can bring to this role. Thank you for your time, and I look forward to speaking with you.`,
    },
    Friendly: {
      opening: `I was excited to see the ${role} opening at ${employer}, and I would love to be considered for the position.`,
      body: `I enjoy working with others, learning new things and taking pride in what I do. My experience has taught me how to work well within a team.\n\nI would be glad to bring that energy and curiosity to ${employer}.`,
      closing: `Thank you for reading my application. I would be happy to talk more about the role and how I can help, and I hope to hear from you soon.`,
    },
  };

  return drafts[tone];
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

const CreateCoverLetter = () => {
  const { data: applicant, isLoading: isProfileLoading } = useCVData() as {
    data?: Applicant;
    isLoading: boolean;
  };
  const profile = useCVNormalized(applicant);
  const applicantId = applicant?.applicant_id;
  const fullName = profile.fullName === "—" ? "" : profile.fullName;

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    setValue,
    setFocus,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<CoverLetterFormValues>({
    defaultValues: {
      letterName: "",
      date: todayAsInputValue(),
      recipientName: "",
      recipientTitle: DEFAULT_RECIPIENT_TITLE,
      company: "",
      companyAddress: "",
      position: "",
      opening: "",
      body: "",
      closing: "",
    },
  });

  const [activeStep, setActiveStep] = useState<StepId>("details");
  const [tone, setTone] = useState<Tone>("Professional");
  const [isReplaceDialogOpen, setIsReplaceDialogOpen] = useState(false);

  const { mutate: generateCoverLetter, isPending: isGenerating } =
    useGenerateCoverLetter();

  // Downscaled to roughly its rendered size (footer logo ~14px tall) so the
  // PDF request payload stays small.
  const logoSrc = useLogoLoader("/assets/logos/logo.png", 120);

  // Unscaled off-screen render whose HTML is sent to the PDF service.
  const downloadRef = useRef<HTMLDivElement>(null);

  const values = watch();

  const letter = useMemo<CoverLetterContent>(
    () => ({
      sender: {
        fullName,
        location: profile.location,
        phone: profile.phone,
        email: profile.email,
      },
      date: values.date,
      recipientName: values.recipientName,
      recipientTitle: values.recipientTitle,
      company: values.company,
      companyAddress: values.companyAddress,
      position: values.position,
      paragraphs: toParagraphs(values.opening, values.body, values.closing),
    }),
    [
      fullName,
      profile.location,
      profile.phone,
      profile.email,
      values.date,
      values.recipientName,
      values.recipientTitle,
      values.company,
      values.companyAddress,
      values.position,
      values.opening,
      values.body,
      values.closing,
    ],
  );

  const isFilled = (name: FieldName) => values[name].trim().length > 0;
  const filledCount = REQUIRED_FIELDS.filter(isFilled).length;
  const percent = Math.round((filledCount / REQUIRED_FIELDS.length) * 100);

  const required = (label: string) => ({
    validate: (value: string) => value.trim().length > 0 || `${label} is required`,
  });

  const goToField = (name: FieldName) => {
    const step = STEPS.find((item) => item.required.includes(name));
    if (step) setActiveStep(step.id);
    window.requestAnimationFrame(() => setFocus(name));
  };

  const onInvalid = (formErrors: FieldErrors<CoverLetterFormValues>) => {
    const firstMissing = REQUIRED_FIELDS.find((name) => formErrors[name]);
    if (firstMissing) goToField(firstMissing);
  };

  const onDownload = (formValues: CoverLetterFormValues) => {
    const element = downloadRef.current;
    if (!applicantId || !element) {
      toast.error("Your profile is still loading. Please try again.");
      return;
    }

    const fallbackName = `${fullName || "My"} Cover Letter`;
    const fileName = toFileName(
      formValues.letterName || fallbackName,
      "Cover_Letter",
    );

    toast("Generating PDF...");

    const html = `<!DOCTYPE html>
<html>
  <head><meta charset="utf-8" /></head>
  <body>${element.outerHTML}</body>
</html>`;

    generateCoverLetter(
      {
        template: html,
        name: fileName,
        applicantId: Number(applicantId),
        watermark: false,
        logoBase64: logoSrc ?? "",
        watermarkBase64: "",
      },
      {
        onSuccess: (result) => {
          if (typeof result === "string") {
            window.open(result, "_blank");
          } else {
            const url = window.URL.createObjectURL(result);
            const link = document.createElement("a");
            link.href = url;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
          }

          toast.success("PDF downloaded");
        },
        onError: (error) => toast.error(getErrorMessage(error)),
      },
    );
  };

  const applyDraft = () => {
    const { position, company } = getValues();
    const draft = draftParagraphs(tone, position, company);

    (Object.keys(draft) as (keyof typeof draft)[]).forEach((name) => {
      setValue(name, draft[name], { shouldDirty: true });
    });
    clearErrors(["opening", "body", "closing"]);
  };

  const handleDraft = () => {
    if (!isFilled("position")) {
      setError("position", {
        message: "Add the position first so we can draft your letter",
      });
      setFocus("position");
      return;
    }

    if (isFilled("opening") || isFilled("body") || isFilled("closing")) {
      setIsReplaceDialogOpen(true);
      return;
    }

    applyDraft();
  };

  const renderInput = (
    name: FieldName,
    label: string,
    options: {
      placeholder?: string;
      type?: string;
      isRequired?: boolean;
      description?: string;
    } = {},
  ) => {
    const error = errors[name];

    return (
      <Field data-invalid={Boolean(error)}>
        <FieldLabel htmlFor={name}>
          {label}
          {options.isRequired && <span aria-hidden="true">*</span>}
        </FieldLabel>
        <Input
          id={name}
          type={options.type ?? "text"}
          placeholder={options.placeholder}
          aria-invalid={Boolean(error)}
          aria-required={options.isRequired}
          {...register(
            name,
            options.isRequired ? required(label) : undefined,
          )}
        />
        {options.description && (
          <FieldDescription>{options.description}</FieldDescription>
        )}
        <FieldError errors={[error]} />
      </Field>
    );
  };

  const renderParagraph = (
    name: FieldName,
    label: string,
    placeholder: string,
    rows: number,
    description?: string,
  ) => {
    const error = errors[name];

    return (
      <Field data-invalid={Boolean(error)}>
        <FieldLabel htmlFor={name}>
          {label}
          <span aria-hidden="true">*</span>
        </FieldLabel>
        <Textarea
          id={name}
          rows={rows}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-required
          {...register(name, required(label))}
        />
        {description && <FieldDescription>{description}</FieldDescription>}
        <FieldError errors={[error]} />
      </Field>
    );
  };

  const stepIndex = STEPS.findIndex((step) => step.id === activeStep);
  const previousStep = STEPS[stepIndex - 1];
  const nextStep = STEPS[stepIndex + 1];

  const profileRows = [
    { label: "Full name", value: fullName },
    { label: "Location", value: profile.location },
    { label: "Phone", value: profile.phone },
    { label: "Email", value: profile.email },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-Blue">
            Build your cover letter
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Fill in the form and download your letter as a PDF.
          </p>
        </div>
        <Button
          type="button"
          onClick={handleSubmit(onDownload, onInvalid)}
          disabled={isGenerating || isProfileLoading}
        >
          {isGenerating ? (
            <Spinner />
          ) : (
            <Download aria-hidden="true" />
          )}
          {isGenerating ? "Generating..." : "Download PDF"}
        </Button>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        {/* Form */}
        <section
          aria-label="Cover letter form"
          className="space-y-5 rounded-xl border border-border bg-background p-5 sm:p-6"
        >
          <Progress value={percent}>
            <ProgressLabel>Required fields completed</ProgressLabel>
            <ProgressValue />
          </Progress>

          <Tabs
            value={activeStep}
            onValueChange={(value) => setActiveStep(value as StepId)}
          >
            <TabsList>
              {STEPS.map(({ id, title, icon: Icon }) => (
                <TabsTrigger key={id} value={id}>
                  <Icon aria-hidden="true" />
                  {title}
                </TabsTrigger>
              ))}
            </TabsList>

            {STEPS.map((step) => (
              <TabsContent key={step.id} value={step.id} keepMounted>
                <div className="space-y-5 pt-3">
                  <div>
                    <h2 className="text-lg font-semibold">{step.title}</h2>
                    <p className="mt-1 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>

                  {step.id === "details" && (
                    <FieldGroup>
                      <div className="rounded-lg border border-border p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-medium">From your profile</p>
                          <Button
                            variant="link"
                            size="sm"
                            nativeButton={false}
                            render={
                              <Link
                                to="/app/profile"
                                target="_blank"
                                rel="noopener noreferrer"
                              />
                            }
                          >
                            Edit in profile
                            <ExternalLink aria-hidden="true" />
                          </Button>
                        </div>
                        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                          {profileRows.map(({ label, value }) => (
                            <div key={label} className="min-w-0">
                              <dt className="text-xs text-muted-foreground">
                                {label}
                              </dt>
                              <dd className="break-words font-medium">
                                {isProfileLoading
                                  ? "Loading..."
                                  : value || "Not set"}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      {renderInput("letterName", "File name", {
                        placeholder: `${fullName || "My"} Cover Letter`,
                        description: "Used as the PDF file name.",
                      })}
                      {renderInput("date", "Date", { type: "date" })}
                    </FieldGroup>
                  )}

                  {step.id === "recipient" && (
                    <FieldGroup>
                      {renderInput("recipientName", "Recipient name", {
                        placeholder: "e.g. Jane Mushi",
                        description:
                          'Leave blank to open with "Dear Sir/Madam,".',
                      })}
                      {renderInput("recipientTitle", "Recipient title", {
                        placeholder: DEFAULT_RECIPIENT_TITLE,
                      })}
                      {renderInput("company", "Company", {
                        placeholder: "e.g. Exact Manpower Consulting Ltd",
                        isRequired: true,
                      })}
                      {renderInput("companyAddress", "Company address", {
                        placeholder: "e.g. Dar es Salaam, Tanzania",
                      })}
                    </FieldGroup>
                  )}

                  {step.id === "content" && (
                    <FieldGroup>
                      {renderInput("position", "Position applying for", {
                        placeholder: "e.g. Frontend Developer",
                        isRequired: true,
                      })}

                      <div className="space-y-3 rounded-lg border border-border p-4">
                        <p className="font-medium">Draft with a tone</p>
                        <div
                          role="group"
                          aria-label="Letter tone"
                          className="flex flex-wrap gap-2"
                        >
                          {TONES.map((option) => (
                            <Button
                              key={option}
                              type="button"
                              size="sm"
                              variant={tone === option ? "default" : "outline"}
                              aria-pressed={tone === option}
                              onClick={() => setTone(option)}
                            >
                              {option}
                            </Button>
                          ))}
                        </div>
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={handleDraft}
                        >
                          <Zap aria-hidden="true" />
                          Generate paragraphs
                        </Button>
                        <p className="text-xs text-muted-foreground">
                          This is a starting point. Add your own experience and
                          achievements before you send it.
                        </p>
                      </div>

                      {renderParagraph(
                        "opening",
                        "Opening paragraph",
                        "Introduce yourself and the role you are applying for.",
                        4,
                      )}
                      {renderParagraph(
                        "body",
                        "Experience and fit",
                        "Highlight relevant experience, skills and achievements.",
                        8,
                        "Leave a blank line between paragraphs to start a new one.",
                      )}
                      {renderParagraph(
                        "closing",
                        "Closing paragraph",
                        "Thank them and invite next steps.",
                        4,
                      )}
                    </FieldGroup>
                  )}
                </div>
              </TabsContent>
            ))}
          </Tabs>

          <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
            {previousStep ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => setActiveStep(previousStep.id)}
              >
                Back
              </Button>
            ) : (
              <span />
            )}

            {nextStep ? (
              <Button type="button" onClick={() => setActiveStep(nextStep.id)}>
                Next: {nextStep.title}
              </Button>
            ) : (
              <Button
                type="button"
                onClick={handleSubmit(onDownload, onInvalid)}
                disabled={isGenerating || isProfileLoading}
              >
                {isGenerating ? <Spinner /> : <Download aria-hidden="true" />}
                Download PDF
              </Button>
            )}
          </div>
        </section>

        {/* Preview */}
        <section
          aria-label="Letter preview"
          className="min-w-0 space-y-3 lg:sticky lg:top-6"
        >
          <p className="text-sm font-medium">Live preview</p>
          <div className="rounded-xl bg-muted p-3 sm:p-6">
            <div className="shadow-lg">
              <CoverLetterTemplate1 letter={letter} />
            </div>
          </div>
        </section>
      </div>

      {/* Hidden off-screen render — used only for PDF generation */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 -left-[9999px] -z-10"
      >
        <div ref={downloadRef}>
          <CoverLetterTemplate1 letter={letter} width={A4_W} />
        </div>
      </div>

      <AlertDialog
        open={isReplaceDialogOpen}
        onOpenChange={setIsReplaceDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Replace your paragraphs?</AlertDialogTitle>
            <AlertDialogDescription>
              The new draft will replace what you've written in all three
              fields.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep my text</AlertDialogCancel>
            <AlertDialogAction onClick={applyDraft}>
              Replace paragraphs
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default CreateCoverLetter;

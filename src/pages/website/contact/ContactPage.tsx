import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";

import HomeLayout from "@/layouts/HomeLayout";
import { useContactUs } from "@/hooks/contact";
import type { ContactPayload } from "@/@types/contact";
import { getErrorMessage } from "@/utils/axios-helpers";
import {
  ADDRESS_LINES,
  EMAIL,
  HOTLINES,
  MAP_EMBED_URL,
  MAP_URL,
  toTel,
} from "./contactInfo";

/* ------------------------------------------------------------------ */
/* Static content                                                      */
/* ------------------------------------------------------------------ */

const EMAIL_PATTERN = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

const IconChip = ({ icon: Icon }: { icon: LucideIcon }) => (
  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-Orange/10 text-Orange">
    <Icon className="size-5" aria-hidden />
  </span>
);

const linkClass =
  "w-fit text-base text-muted-foreground underline-offset-4 hover:text-foreground hover:underline";

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const ContactPage = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactPayload>();

  const { mutate: sendMessage, isPending } = useContactUs();

  const onSubmit = (data: ContactPayload) => {
    sendMessage(data, {
      onSuccess: (res) => {
        toast.success(res?.message ?? "Message sent successfully!");
        reset();
      },
      onError: (err) => {
        toast.error(getErrorMessage(err));
      },
    });
  };

  return (
    <HomeLayout>
      <main className="bg-background text-foreground">
        {/* ===== HEADER ===== */}
        <section className="relative isolate overflow-hidden bg-linear-to-br from-slate-50 via-white to-orange-50/60">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-Orange/20 blur-3xl" />
            <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-Blue/10 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.35) 1px, transparent 0)",
                backgroundSize: "28px 28px",
                maskImage:
                  "radial-gradient(ellipse at center, black 40%, transparent 75%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse at center, black 40%, transparent 75%)",
              }}
            />
          </div>

          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
            <div className="max-w-2xl">
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-Blue sm:text-4xl lg:text-5xl">
                Contact <span className="text-Orange">Us</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base text-muted-foreground">
                Whether you're looking for your next role, hiring for your team
                or just have a question about eKazi, our team is ready to help.
              </p>
            </div>
          </div>
        </section>

        {/* ===== DETAILS + FORM ===== */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid items-start gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
            {/* Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Send us a message</CardTitle>
                <CardDescription>
                  Fill in the form and we'll get back to you at the email
                  address you provide.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form
                  id="contact-form"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                >
                  <FieldGroup>
                    <Field data-invalid={!!errors.name || undefined}>
                      <FieldLabel htmlFor="contact-page-name">
                        Full name
                      </FieldLabel>
                      <Input
                        id="contact-page-name"
                        autoComplete="name"
                        placeholder="Your full name"
                        aria-invalid={!!errors.name}
                        {...register("name", {
                          required: "Enter your name",
                        })}
                      />
                      <FieldError errors={[errors.name]} />
                    </Field>

                    <Field data-invalid={!!errors.email || undefined}>
                      <FieldLabel htmlFor="contact-page-email">
                        Email
                      </FieldLabel>
                      <Input
                        id="contact-page-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        aria-invalid={!!errors.email}
                        {...register("email", {
                          required: "Enter your email address",
                          pattern: {
                            value: EMAIL_PATTERN,
                            message: "Enter a valid email address",
                          },
                        })}
                      />
                      <FieldError errors={[errors.email]} />
                    </Field>

                    <Field data-invalid={!!errors.message || undefined}>
                      <FieldLabel htmlFor="contact-page-message">
                        Message
                      </FieldLabel>
                      <Textarea
                        id="contact-page-message"
                        rows={6}
                        placeholder="How can we help?"
                        aria-invalid={!!errors.message}
                        {...register("message", {
                          required: "Write your message",
                          minLength: {
                            value: 10,
                            message: "Your message is a little short",
                          },
                        })}
                      />
                      <FieldDescription>
                        Include any job, account or company details that will
                        help us answer faster.
                      </FieldDescription>
                      <FieldError errors={[errors.message]} />
                    </Field>
                  </FieldGroup>
                </form>
              </CardContent>

              <CardFooter>
                <Button
                  type="submit"
                  form="contact-form"
                  size="lg"
                  disabled={isPending}
                >
                  {isPending ? (
                    <>
                      <Spinner data-icon="inline-start" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send message
                      <ArrowRight data-icon="inline-end" />
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>

            {/* Contact details */}
            <div className="flex flex-col gap-4">
              <Card>
                <CardContent>
                  <div className="flex gap-4">
                    <IconChip icon={Phone} />
                    <div className="flex flex-col gap-1">
                      <h2 className="font-semibold text-xl">Call us</h2>
                      {HOTLINES.map((n) => (
                        <a key={n} href={toTel(n)} className={linkClass}>
                          {n}
                        </a>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <div className="flex gap-4">
                    <IconChip icon={Mail} />
                    <div className="flex flex-col gap-1">
                      <h2 className="font-semibold text-xl">Email us</h2>
                      <a href={`mailto:${EMAIL}`} className={linkClass}>
                        {EMAIL}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <div className="flex gap-4">
                    <IconChip icon={MapPin} />
                    <div className="flex flex-col gap-1">
                      <h2 className="font-semibold text-xl">
                        Visit our office
                      </h2>
                      <address className="text-sm not-italic leading-relaxed text-muted-foreground">
                        {ADDRESS_LINES.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                      <a
                        href={MAP_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex w-fit items-center gap-1 text-sm font-medium text-Orange underline-offset-4 hover:underline"
                      >
                        Get directions
                        <ArrowUpRight className="size-4" aria-hidden />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* ===== MAP ===== */}
        <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:pb-16">
          <div className="overflow-hidden rounded-xl border border-border">
            <iframe
              title="eKazi office location on Google Maps"
              src={MAP_EMBED_URL}
              className="h-80 w-full border-0 sm:h-96"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>
    </HomeLayout>
  );
};

export default ContactPage;

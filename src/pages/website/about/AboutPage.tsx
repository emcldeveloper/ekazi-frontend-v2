import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Check,
  Users,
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
import { Button } from "@/components/ui/button";

import HomeLayout from "@/layouts/HomeLayout";

// Where employers sign in to post jobs and manage applicants.
const EMPLOYER_REGISTER_URL = "https://recruitment.ekazi.co.tz/register";

/* ------------------------------------------------------------------ */
/* Static content                                                      */
/* ------------------------------------------------------------------ */

const audiences: {
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  cta: { label: string; to?: string; href?: string };
}[] = [
  {
    title: "For job seekers",
    description:
      "Everything you need to discover roles, present yourself well and keep track of your search.",
    icon: Users,
    features: [
      "Browse and apply for jobs from trusted employers",
      "Build a professional CV and cover letter for free",
      "Get matched with jobs that fit your profile",
      "Track every application in one dashboard",
      "Estimate your take-home pay with the salary calculator",
    ],
    cta: { label: "Create a free account", to: "/register" },
  },
  {
    title: "For employers",
    description:
      "A recruitment management platform that brings your whole hiring workflow into one place.",
    icon: Building2,
    features: [
      "Post jobs and reach qualified candidates",
      "Screen and shortlist with applicant tracking",
      "Search resumes and featured candidates",
      "Collaborate with your hiring team",
      "Get support from experienced recruitment consultants",
    ],
    cta: { label: "Start hiring", href: EMPLOYER_REGISTER_URL },
  },
];

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

const IconChip = ({ icon: Icon }: { icon: LucideIcon }) => (
  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-Orange/10 text-Orange">
    <Icon className="size-5" aria-hidden />
  </span>
);

const SectionHeading = ({ title, text }: { title: string; text?: string }) => (
  <div className="max-w-2xl">
    <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
      {title}
    </h2>
    {text && <p className="mt-3 text-muted-foreground">{text}</p>}
  </div>
);

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const AboutPage = () => {
  return (
    <HomeLayout>
      <main className="bg-background text-foreground">
        {/* ===== HERO ===== */}
        <section className="relative isolate overflow-hidden bg-linear-to-br from-muted via-background to-Orange/5">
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
                  "radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)",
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
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-Blue dark:text-foreground sm:text-4xl lg:text-5xl">
                About <span className="text-Orange">Us</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base text-muted-foreground">
                Recruitment platform that connects job seekers with employers.
              </p>
            </div>
          </div>
        </section>

        {/* ===== STORY ===== */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-20">
          <div className="flex flex-col gap-6">
            <SectionHeading title="Our company" />
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                eKazi is a modern online recruitment platform built for
                Tanzania&apos;s job market. We bring employers and job seekers
                together in one place, with a special focus on Small and Medium
                Enterprises (SMEs), where every hire counts and an efficient
                hiring process drives business growth.
              </p>
              <p>
                Our mission is to help SMEs get the best results from their
                hiring. Employers can post jobs, screen and shortlist
                applicants, search resumes and work with their hiring team from
                a single dashboard, with support from experienced recruitment
                consultants. Job seekers can find opportunities from trusted
                employers, build a professional CV and cover letter for free,
                and track every application.
              </p>
              <p>
                eKazi grew out of years of hands-on recruitment experience in
                Tanzania, and it is backed by a team based in Dar es Salaam. The
                platform is available 24/7 from anywhere in the world, on any
                device, so recruitment and job hunting can happen whenever it
                suits you.
              </p>
            </div>
          </div>
        </section>

        {/* ===== WHO WE SERVE ===== */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-20">
          <SectionHeading
            title="One platform, two sides of the hiring story"
            text="Whether you're searching for work or building a team, eKazi gives you the tools to move forward."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {audiences.map(({ title, description, icon, features, cta }) => (
              <Card key={title}>
                <CardHeader>
                  <IconChip icon={icon} />
                  <CardTitle>{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-Orange"
                          aria-hidden
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  {cta.to ? (
                    <Button nativeButton={false} render={<Link to={cta.to} />}>
                      {cta.label}
                      <ArrowRight data-icon="inline-end" />
                    </Button>
                  ) : (
                    <Button
                      nativeButton={false}
                      render={
                        <a href={cta.href} target="_blank" rel="noreferrer" />
                      }
                    >
                      {cta.label}
                      <ArrowRight data-icon="inline-end" />
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </HomeLayout>
  );
};

export default AboutPage;

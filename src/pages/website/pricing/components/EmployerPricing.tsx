import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Building2,
  Check,
  Crown,
  Rocket,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import ComparePlans from "./ComparePlans";
import type { CompareGroup } from "./ComparePlans";

type Plan = {
  id: number;
  title: string;
  type: string;
  icon: LucideIcon;
  popular: boolean;
  price: string;
  subtitle: string;
  button: string;
  features: string[];
};

const plans: Plan[] = [
  {
    id: 1,
    title: "Basic",
    type: "basic",
    icon: Rocket,
    popular: false,
    price: "100,000",
    subtitle: "For small businesses and startups",
    button: "Get Started",
    features: [
      "Access to job seeker resumes",
      "Basic employer dashboard",
      "Job post analytics (views, applications)",
      "Post up to 10 job listings per month",
    ],
  },
  {
    id: 2,
    title: "Standard",
    type: "standard",
    icon: Sparkles,
    popular: true,
    price: "150,000",
    subtitle: "For medium-sized businesses",
    button: "Get Started",
    features: [
      "Post up to 50 job listings per month",
      "Advanced resume search & filters",
      "Applicant tracking system (ATS)",
      "Email alerts for applicants",
      "Job post analytics",
    ],
  },
  {
    id: 3,
    title: "Premium",
    type: "premium",
    icon: Crown,
    popular: false,
    price: "300,000",
    subtitle: "For large corporations",
    button: "Get Started",
    features: [
      "Top-tier resume database",
      "Advanced candidate matching",
      "Comprehensive analytics",
      "Custom recruitment tools",
      "Dedicated account manager",
      "Email alerts for applicants",
      "Premium job listing placement",
      "Unlimited job postings",
    ],
  },
  {
    id: 4,
    title: "Enterprise",
    type: "enterprise",
    icon: Building2,
    popular: false,
    price: "500,000",
    subtitle: "For enterprise companies",
    button: "Get Started",
    features: [
      "Advanced analytics & reporting",
      "API access & integrations",
      "Custom branding & white-label",
      "Dedicated support team",
      "Tailored recruitment solutions",
      "Full job portal feature access",
    ],
  },
];

// Columns follow the order of `plans`: Basic, Standard, Premium, Enterprise.
const compareGroups: CompareGroup[] = [
  {
    title: "Job postings",
    rows: [
      {
        feature: "Job listings per month",
        values: ["Up to 10", "Up to 50", "Unlimited", "Unlimited"],
      },
      {
        feature: "Premium job listing placement",
        values: [false, false, true, true],
      },
      {
        feature: "Job post analytics",
        values: [
          "Views & applications",
          true,
          "Comprehensive",
          "Advanced & reporting",
        ],
      },
    ],
  },
  {
    title: "Candidates",
    rows: [
      {
        feature: "Resume database access",
        values: [true, true, "Top-tier", "Full access"],
      },
      {
        feature: "Advanced resume search & filters",
        values: [false, true, true, true],
      },
      {
        feature: "Advanced candidate matching",
        values: [false, false, true, true],
      },
      {
        feature: "Email alerts for applicants",
        values: [false, true, true, true],
      },
    ],
  },
  {
    title: "Hiring tools",
    rows: [
      {
        feature: "Employer dashboard",
        values: ["Basic", true, true, true],
      },
      {
        feature: "Applicant tracking system (ATS)",
        values: [false, true, true, true],
      },
      {
        feature: "Custom recruitment tools",
        values: [false, false, true, "Tailored solutions"],
      },
      {
        feature: "API access & integrations",
        values: [false, false, false, true],
      },
      {
        feature: "Custom branding & white-label",
        values: [false, false, false, true],
      },
    ],
  },
  {
    title: "Support",
    rows: [
      {
        feature: "Dedicated support",
        values: [false, false, "Account manager", "Support team"],
      },
    ],
  },
];

const EmployerPricing = () => {
  return (
    <>
      <div className="grid gap-8 pt-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6 xl:items-center">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const featured = plan.popular;

          return (
            <div
              key={plan.id}
              className={`group relative flex h-full flex-col rounded-3xl bg-white p-7 text-left text-gray-900 transition-all duration-300 ${
                featured
                  ? "ring-2 ring-Blue shadow-2xl shadow-Blue/20 xl:-my-4 xl:py-11"
                  : "ring-1 ring-gray-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-Blue/10 hover:ring-Blue/30"
              }`}
            >
              {/* Popular badge */}
              {featured && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-Orange px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-Orange/40">
                  <Sparkles className="h-3.5 w-3.5" />
                  Most Popular
                </span>
              )}

              <div className="relative flex flex-1 flex-col">
                {/* Header */}
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                      featured
                        ? "bg-Blue/10 text-Blue"
                        : "bg-Orange/10 text-Orange"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold">{plan.title}</h3>
                </div>

                <p className="mt-3 text-sm text-gray-500">{plan.subtitle}</p>

                {/* Price */}
                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-sm font-semibold text-gray-500">
                    TZS
                  </span>
                  <span className="text-2xl md:3xl font-bold tracking-tight">
                    {plan.price}
                  </span>
                </div>

                {/* Divider */}
                <div className="my-6 h-px w-full bg-gray-100" />

                {/* Features */}
                <ul className="flex-1 space-y-3.5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm"
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          featured
                            ? "bg-Orange text-white"
                            : "bg-Blue/10 text-Blue"
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  onClick={() =>
                    (window.location.href = `https://recruitment.ekazi.co.tz/register?plan=${plan.id}`)
                  }
                  className={`group/btn mt-8 h-12 w-full rounded-full text-base font-semibold transition-all duration-300 ${
                    featured
                      ? "bg-Orange text-white shadow-lg shadow-Orange/30 hover:bg-Orange hover:brightness-110"
                      : "bg-Blue/10 text-Blue hover:bg-Blue hover:text-white"
                  }`}
                >
                  {plan.button}
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <ComparePlans
        description="See exactly what each plan includes and pick the one that fits your hiring needs."
        plans={plans.map((plan) => ({
          name: plan.title,
          price: plan.price,
          popular: plan.popular,
        }))}
        groups={compareGroups}
      />
    </>
  );
};

export default EmployerPricing;

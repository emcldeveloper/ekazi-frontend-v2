import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import { BASE_URL, IMG_BASE } from "@/config";
import { buildLocation, clean, getAddress } from "./employer-utils";

interface EmployerCardProps {
  employer: any;
}

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

/** Tries the current host, then the legacy one, then falls back to initials. */
const EmployerLogo = ({ name, logo }: { name: string; logo?: string }) => {
  const [attempt, setAttempt] = useState(0);
  const sources = logo
    ? [`${BASE_URL}/${logo}`, `${IMG_BASE.replace(/\/$/, "")}/${logo}`]
    : [];
  const src = sources[attempt];

  if (!src) {
    return (
      <div
        aria-hidden="true"
        className="flex size-16 shrink-0 items-center justify-center rounded-xl border border-border bg-muted text-lg font-semibold text-muted-foreground"
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    // White in both themes: most logos are drawn for a white background.
    <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white">
      <img
        src={src}
        alt=""
        loading="lazy"
        onError={() => setAttempt((current) => current + 1)}
        className="size-full object-contain p-1.5"
      />
    </div>
  );
};

const EmployerCard = ({ employer }: EmployerCardProps) => {
  const name = clean(employer.client_name) ?? "Unnamed employer";
  // The last word stays with the verified tick so the tick never wraps alone.
  const words = name.split(" ");
  const lastWord = words.pop();
  const industry = clean(employer.industry?.industry_name);
  const location = buildLocation(getAddress(employer));

  return (
    <Card>
      <div className="flex flex-1 flex-col gap-5 px-6">
        <div className="flex items-center gap-4">
          <EmployerLogo name={name} logo={employer.logo} />

          <div className="min-w-0 flex-1">
            <h3 className="text-base leading-snug font-semibold sm:text-lg">
              {words.length > 0 && `${words.join(" ")} `}
              <span className="whitespace-nowrap">
                {lastWord}
                {Boolean(employer.is_verified) && (
                  <BadgeCheck
                    role="img"
                    aria-label="Verified employer"
                    className="ml-1.5 inline size-4 align-[-0.125em] text-primary"
                  />
                )}
              </span>
            </h3>
            {industry && (
              <p className="mt-1 truncate text-muted-foreground" title={industry}>
                {industry}
              </p>
            )}
          </div>
        </div>

        {/* Pinned to the bottom so cards in the same row line up */}
        <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-4">
          <p className="flex min-w-0 items-center gap-1.5 text-muted-foreground">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            <span className="min-w-0 break-words">
              {location || "No location listed"}
            </span>
          </p>

          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={
              <Link
                to={`/employers/${employer.id}`}
                aria-label={`View profile of ${name}`}
              />
            }
          >
            View profile
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default EmployerCard;

import {
  Award,
  BookOpenCheck,
  BriefcaseBusiness,
  GraduationCap,
  Globe2,
  Heart,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import {
  clean,
  cleanLabel,
  displayDate,
  unique,
  dutiesFor,
} from "./components/template-utils";
import type { CVTemplateProps } from "./components/template-utils";

const FALLBACK_PHOTO = "https://placehold.co/400x400?text=Photo";
const GOLD = "#e4a23c";

export default function Template85({ profile: cvData }: CVTemplateProps) {
  const name = clean(cvData.fullName) || "Your Name";
  const photo = cvData.profileImgUrl || FALLBACK_PHOTO;
  const summary = unique([cvData.summary, cvData.objective]).join("\n\n");
  const location = clean(cvData.location);
  const contacts = [
    { Icon: Phone, label: "Phone", value: clean(cvData.phone) },
    { Icon: Mail, label: "Email", value: clean(cvData.email) },
    { Icon: MapPin, label: "Location", value: location },
    {
      Icon: Heart,
      label: "Marital status",
      value: clean(cvData.marital_status),
    },
  ].filter((item) => item.value);
  const skills = unique([
    ...(cvData.knowledges || []).map((item) => item?.name),
    ...(cvData.softwares || []).map((item) => item?.name),
    ...(cvData.tools || []).map((item) => item?.name),
  ]);
  const cultures = unique((cvData.cultures || []).map((item) => item?.name));
  const strengths = unique(
    (cvData.personalities || []).map((item) => item?.name),
  );
  const experiences = (cvData.experiences || []).filter((item) =>
    [
      item?.position,
      item?.organization,
      item?.dates,
      item?.responsibility,
    ].some((value) => clean(value)),
  );
  const education = (cvData.educations || []).filter((item) =>
    [item?.level, item?.college, item?.dates, item?.course, item?.major].some(
      (value) => clean(value),
    ),
  );
  const references = (cvData.referees || []).filter((item) =>
    [
      item?.fullName,
      item?.position,
      item?.company,
      item?.phone,
      item?.email,
    ].some((value) => clean(value)),
  );
  const awards = (cvData.proficiencies || []).filter((item) =>
    [item?.award, item?.proficiency, item?.organization, item?.dates].some(
      (value) => clean(value),
    ),
  );
  const languages = unique((cvData.languages || []).map((item) => item?.name));
  const trainings = (cvData.trainings || []).filter((item) =>
    [item?.name, item?.institution, item?.dates].some((value) => clean(value)),
  );

  return (
    <div className="min-h-[1020px] w-full bg-[#fff] text-[#303137]">
      <div
        className="min-h-[1020px] px-[12mm] pb-[9mm] pt-[10mm] [font-family:'Agrave_Pro',sans-serif]"
        style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
      >
        <header className="relative px-[8mm] py-[6mm]">
          <div className="absolute bottom-[5mm] left-[39mm] right-0 top-[5mm] bg-[#e9e9e9]" />
          <div className="relative z-10 grid min-h-[40mm] grid-cols-[38mm_minmax(0,1fr)] items-center gap-[7mm]">
            <div className="relative mx-auto h-[34mm] w-[34mm] rotate-45 bg-white p-[2mm] shadow-[0_0_0_1.2mm_white,0_2mm_7mm_rgba(40,40,40,0.16)]">
              <div className="h-full w-full overflow-hidden bg-[#f5f5f5]">
                <img
                  src={photo}
                  alt={`${name} profile`}
                  className="h-full w-full -rotate-45 scale-[1.42] object-cover grayscale"
                  onError={(event) => {
                    event.currentTarget.src = FALLBACK_PHOTO;
                  }}
                />
              </div>
            </div>
            <div className="min-w-0 py-1">
              <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#a87529]">
                Professional profile
              </p>
              <h1 className="mt-1 break-words text-[27px] font-bold leading-[1.05] text-[#303137]">
                {name}
              </h1>
              {clean(cvData.current_position) && (
                <p className="mt-1 text-[14px] text-[#55565b]">
                  {clean(cvData.current_position)}
                </p>
              )}
              {!!contacts.length && (
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  {contacts.map(({ Icon, label, value }, index) => (
                    <div
                      key={`${label}-${index}`}
                      aria-label={label}
                      className="flex min-w-0 items-center gap-1.5 text-[9px] leading-[1.35] text-[#57585d]"
                    >
                      <Icon
                        size={12}
                        className="shrink-0"
                        style={{ color: GOLD }}
                      />
                      <span className="break-all">{value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="mt-[6mm] space-y-[5mm]">
          {summary && (
            <Section number="01" title="About me" icon={UserRound}>
              <p className="whitespace-pre-line text-[11px] leading-[1.45] text-[#55565b]">
                {summary}
              </p>
            </Section>
          )}
          {!!experiences.length && (
            <Section number="02" title="Experience" icon={BriefcaseBusiness}>
              <div className="ml-1 space-y-3 border-l border-[#ead7b9] pl-4">
                {experiences.map((item, index) => (
                  <article
                    key={`${clean(item?.position)}-${index}`}
                    className="relative break-inside-avoid rounded-md bg-[#faf9f7] px-3 py-2.5"
                  >
                    <span className="absolute -left-[21px] top-3 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#e4a23c] shadow-[0_0_0_1px_#e4a23c]" />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <h3 className="text-[15px] font-semibold leading-[1.25]">
                        {clean(item?.position) || "Experience"}
                      </h3>
                      {clean(item?.dates) && (
                        <span className="text-[11px] font-medium text-[#a87529]">
                          {clean(item.dates)}
                        </span>
                      )}
                    </div>
                    {clean(item?.organization) && (
                      <p className="mt-0.5 text-[11px] font-medium text-[#68696e]">
                        {clean(item.organization)}
                      </p>
                    )}
                    {[
                      clean(item?.level),
                      clean(item?.industry),
                      clean(item?.location),
                    ].filter(Boolean).length > 0 && (
                      <p className="text-[10px] text-[#77787c]">
                        {[
                          clean(item?.level),
                          clean(item?.industry),
                          clean(item?.location),
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                    {dutiesFor(item?.responsibility).length > 0 && (
                      <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[11px] leading-[1.4] text-[#62636a] marker:text-[#e4a23c]">
                        {dutiesFor(item?.responsibility).map(
                          (duty, dutyIndex) => (
                            <li key={`${duty}-${dutyIndex}`}>{duty}</li>
                          ),
                        )}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </Section>
          )}

          {!!skills.length && (
            <Section number="03" title="Skills & expertise" icon={Sparkles}>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-[#f5f1ea] px-2.5 py-1 text-[11px] leading-[1.3] text-[#4f5055]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Section>
          )}

          {!!education.length && (
            <Section number="04" title="Education" icon={GraduationCap}>
              <div className="grid grid-cols-2 gap-2.5">
                {education.map((item, index) => (
                  <article
                    key={`${clean(item?.college)}-${index}`}
                    className="break-inside-avoid rounded-md border border-[#eee9e0] px-3 py-2"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                      <h3 className="text-[12px] font-semibold">
                        {clean(item?.level) ||
                          clean(item?.course) ||
                          "Education"}
                      </h3>
                      {clean(item?.dates) && (
                        <span className="text-[10px] text-[#a87529]">
                          {clean(item.dates)}
                        </span>
                      )}
                    </div>
                    {clean(item?.college) && (
                      <p className="mt-0.5 text-[11px] text-[#68696e]">
                        {clean(item.college)}
                      </p>
                    )}
                    {[clean(item?.course), clean(item?.major)].filter(Boolean)
                      .length > 0 && (
                      <p className="text-[10px] text-[#88898d]">
                        {[clean(item?.course), clean(item?.major)]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </Section>
          )}

          {(languages.length > 0 ||
            cultures.length > 0 ||
            strengths.length > 0 ||
            awards.length > 0 ||
            trainings.length > 0) && (
            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-[5mm]">
                {!!languages.length && (
                  <Section number="05" title="Languages" icon={Globe2}>
                    <p className="text-[11px] leading-[1.4] text-[#55565b]">
                      {languages.join(" · ")}
                    </p>
                  </Section>
                )}
                {!!cultures.length && (
                  <Section number="06" title="Culture" icon={Globe2}>
                    <p className="text-[10px] leading-[1.4] text-[#55565b]">
                      {cultures.join(" · ")}
                    </p>
                  </Section>
                )}
                {!!strengths.length && (
                  <Section
                    number="07"
                    title="Personal strengths"
                    icon={Sparkles}
                  >
                    <p className="text-[10px] leading-[1.4] text-[#55565b]">
                      {strengths.join(" · ")}
                    </p>
                  </Section>
                )}
              </div>
              <div className="space-y-[5mm]">
                {!!awards.length && (
                  <Section number="08" title="Awards" icon={Award}>
                    <div className="space-y-1.5">
                      {awards.map((award, index) => {
                        const date = displayDate(award?.dates);
                        return (
                          <article
                            key={`${clean(award?.award || award?.proficiency)}-${index}`}
                            className="text-[11px] leading-[1.35]"
                          >
                            {cleanLabel(award?.award) && (
                              <p className="font-semibold">
                                {cleanLabel(award?.award)}
                              </p>
                            )}
                            {cleanLabel(award?.proficiency) &&
                              cleanLabel(award?.proficiency) !==
                                cleanLabel(award?.award) && (
                                <p className="text-[#55565b]">
                                  {cleanLabel(award?.proficiency)}
                                </p>
                              )}
                            {(date || cleanLabel(award?.organization)) && (
                              <p className="text-[#a87529]">
                                {[date, cleanLabel(award?.organization)]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </p>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  </Section>
                )}
                {!!trainings.length && (
                  <Section number="09" title="Training" icon={BookOpenCheck}>
                    <div className="space-y-1.5">
                      {trainings.map((item, index) => (
                        <article
                          key={`${clean(item?.name)}-${index}`}
                          className="text-[11px] leading-[1.35]"
                        >
                          <p className="font-semibold">
                            {cleanLabel(item?.name)}
                          </p>
                          {cleanLabel(item?.institution) && (
                            <p className="text-[#55565b]">
                              {cleanLabel(item?.institution)}
                            </p>
                          )}
                          {displayDate(item?.dates) && (
                            <p className="text-[#a87529]">
                              {displayDate(item.dates)}
                            </p>
                          )}
                        </article>
                      ))}
                    </div>
                  </Section>
                )}
              </div>
            </div>
          )}

          {!!references.length && (
            <Section number="10" title="References" icon={UserRound}>
              <div className="flex flex-wrap gap-2">
                {references.map((item, index) => (
                  <article
                    key={`${clean(item?.fullName)}-${index}`}
                    className="min-w-[55mm] flex-1 rounded-md bg-[#f7f6f3] px-3 py-2 text-[11px] leading-[1.4]"
                  >
                    <h3 className="font-semibold">
                      {clean(item?.fullName) || "Reference"}
                    </h3>
                    {(clean(item?.position) || clean(item?.company)) && (
                      <p className="text-[#77787c]">
                        {[clean(item?.position), clean(item?.company)]
                          .filter(Boolean)
                          .join(", ")}
                      </p>
                    )}
                    {clean(item?.phone) && (
                      <p className="mt-1">Phone: {clean(item.phone)}</p>
                    )}
                    {clean(item?.email) && (
                      <p className="break-all">Email: {clean(item.email)}</p>
                    )}
                  </article>
                ))}
              </div>
            </Section>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({
  number,
  title,
  icon: Icon,
  children,
}: {
  number: string;
  title: string;
  icon?: LucideIcon;
  children?: ReactNode;
}) {
  return (
    <section>
      <div className="mb-2 flex items-center gap-2">
        <span className="text-[9px] font-semibold tracking-[0.12em] text-[#a87529]">
          {number}
        </span>
        {Icon && <Icon size={16} className="shrink-0 text-[#e4a23c]" />}
        <h2 className="text-[17px] font-semibold leading-none text-[#323339]">
          {title}
        </h2>
        <span className="h-[3px] w-5 rounded-full bg-[#e4a23c]" />
      </div>
      {children}
    </section>
  );
}

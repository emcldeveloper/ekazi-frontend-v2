import {
  Award,
  BookOpenCheck,
  BriefcaseBusiness,
  Globe2,
  GraduationCap,
  Heart,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import {
  clean,
  cleanLabel,
  displayDate,
  unique,
  dutiesFor,
} from "./components/template-utils";
import type { CVTemplateProps } from "./components/template-utils";

const FALLBACK_PHOTO = "https://placehold.co/500x600?text=Photo";

export default function Template73({ profile: cvData }: CVTemplateProps) {
  const name = clean(cvData.fullName) || "Your Name";
  const photo = cvData.profileImgUrl || FALLBACK_PHOTO;
  const summary = unique([cvData.summary, cvData.objective]);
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
  const languages = unique((cvData.languages || []).map((item) => item?.name));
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
    [item?.level, item?.college, item?.course, item?.major, item?.dates].some(
      (value) => clean(value),
    ),
  );
  const trainings = (cvData.trainings || []).filter((item) =>
    [item?.name, item?.institution, item?.dates].some((value) => clean(value)),
  );
  const awards = (cvData.proficiencies || []).filter((item) =>
    [item?.award, item?.proficiency, item?.organization, item?.dates].some(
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

  return (
    <div className="min-h-[1020px] w-full border-[3mm] border-[#222222] bg-white text-[#171719]">
      <div
        className="flex min-h-[996px] flex-col [font-family:'News_Cycle',sans-serif]"
        style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
      >
        <header className="bg-[#fbf9fa] px-[8mm] pb-[6mm] pt-[5mm]">
          {!!contacts.length && (
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[#e6e2e3] pb-2 text-[9px]">
              {contacts.map(({ label, value }, index) => (
                <div
                  key={`${label}-${index}`}
                  className="flex min-w-0 items-center gap-1.5"
                >
                  <span className="font-bold">{label}</span>
                  <span className="break-all text-[#414044]">{value}</span>
                  {index < contacts.length - 1 && (
                    <span className="ml-2 h-3.5 w-px bg-[#d7a47f]" />
                  )}
                </div>
              ))}
            </div>
          )}
          <div className="relative mt-3 grid grid-cols-[minmax(0,1fr)_55mm] gap-x-[6mm] gap-y-0">
            <div className="min-w-0 pt-2">
              <p className="text-[10px] font-bold tracking-[0.18em]">
                Hello there!
              </p>
              <h1 className="mt-1 break-words text-[31px] font-bold uppercase leading-[1.02] tracking-[0.015em]">
                {name}
              </h1>
            </div>
            <div className="relative z-10 row-span-3 h-[63mm] w-[55mm] bg-[#e4e1e2]">
              <img
                src={photo}
                alt={`${name} profile`}
                className="h-full w-full object-cover grayscale"
                onError={(event) => {
                  event.currentTarget.src = FALLBACK_PHOTO;
                }}
              />
            </div>
            {clean(cvData.current_position) && (
              <div className="col-span-2 -mx-[8mm] mt-2 bg-[#f36b21] px-[8mm] py-1.5 text-[15px] font-bold tracking-[0.1em] text-white">
                {clean(cvData.current_position)}
              </div>
            )}
            {!!summary.length && (
              <div className="min-w-0 pt-3 pr-2">
                {summary.map((paragraph, index) => (
                  <p
                    key={`${paragraph.slice(0, 24)}-${index}`}
                    className="mb-2 last:mb-0 text-[11px] leading-[1.45] text-[#363438]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 space-y-[6mm] bg-[#080809] px-[8mm] py-[7mm] text-white">
          {!!skills.length && (
            <section>
              <SectionTitle icon={Sparkles} title="Technical skills" />
              <ul className="mt-3 grid grid-cols-3 gap-x-6 gap-y-2.5">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex min-w-0 items-start gap-2 text-[10px] leading-[1.35] text-white/90"
                  >
                    <span className="mt-[4px] h-2 w-2 shrink-0 rounded-full bg-[#f36b21]" />
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {!!experiences.length && (
            <section>
              <SectionTitle icon={BriefcaseBusiness} title="Job experiences" />
              <div className="mt-3 space-y-3">
                {experiences.map((item, index) => (
                  <article
                    key={`${clean(item?.position)}-${index}`}
                    className="grid break-inside-avoid grid-cols-[58mm_minmax(0,1fr)] gap-x-[7mm] border-b border-white/15 pb-3 last:border-0 last:pb-0"
                  >
                    <div>
                      {clean(item?.dates) && (
                        <p className="text-[10px] font-bold text-[#ff8a4c]">
                          {clean(item.dates)}
                        </p>
                      )}
                      <h3 className="mt-0.5 text-[13px] font-bold leading-[1.25]">
                        {clean(item?.organization) || clean(item?.position)}
                      </h3>
                      {clean(item?.organization) && clean(item?.position) && (
                        <p className="text-[10px] text-white/75">
                          {clean(item.position)}
                        </p>
                      )}
                      {[
                        clean(item?.level),
                        clean(item?.industry),
                        clean(item?.location),
                      ].filter(Boolean).length > 0 && (
                        <p className="mt-1 text-[9px] leading-[1.3] text-white/60">
                          {[
                            clean(item?.level),
                            clean(item?.industry),
                            clean(item?.location),
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      )}
                    </div>
                    {dutiesFor(item?.responsibility).length > 0 && (
                      <ul className="grid grid-cols-2 gap-x-5 gap-y-1 list-disc pl-4 text-[10px] leading-[1.4] text-white/85 marker:text-[#f36b21]">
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
            </section>
          )}

          {(references.length > 0 || languages.length > 0) && (
            <div className="grid grid-cols-[0.9fr_1.1fr] gap-[7mm]">
              {!!references.length && (
                <section>
                  <SectionTitle icon={UserRound} title="References" compact />
                  <div className="mt-3 space-y-2.5">
                    {references.map((item, index) => (
                      <article
                        key={`${clean(item?.fullName)}-${index}`}
                        className="border-l-2 border-[#f36b21] pl-2.5 text-[9px] leading-[1.35]"
                      >
                        <p className="font-bold">{clean(item?.fullName)}</p>
                        <p className="text-white/70">
                          {[clean(item?.position), clean(item?.company)]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                        {[clean(item?.phone), clean(item?.email)].filter(
                          Boolean,
                        ).length > 0 && (
                          <p className="mt-0.5 break-all text-white/85">
                            {[clean(item?.phone), clean(item?.email)]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              )}
              {!!languages.length && (
                <section>
                  <SectionTitle icon={Globe2} title="Languages" compact />
                  <div className="mt-3 flex flex-wrap gap-2">
                    {languages.map((language) => (
                      <span
                        key={language}
                        className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-semibold"
                      >
                        {language}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}

          {(education.length > 0 ||
            trainings.length > 0 ||
            awards.length > 0) && (
            <div className="grid grid-cols-2 gap-[7mm]">
              {!!education.length && (
                <section>
                  <SectionTitle
                    icon={GraduationCap}
                    title="Education"
                    compact
                  />
                  <div className="mt-3 space-y-3">
                    {education.map((item, index) => (
                      <article
                        key={`${clean(item?.college)}-${index}`}
                        className="border-l-2 border-[#f36b21] pl-2.5 text-[9px] leading-[1.35]"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                          <h3 className="text-[11px] font-bold uppercase">
                            {clean(item?.level) || clean(item?.course)}
                          </h3>
                          {clean(item?.dates) && (
                            <span className="text-[9px] font-bold text-[#ff8a4c]">
                              {clean(item.dates)}
                            </span>
                          )}
                        </div>
                        {clean(item?.college) && (
                          <p className="text-white/70">{clean(item.college)}</p>
                        )}
                        {[clean(item?.course), clean(item?.major)].filter(
                          Boolean,
                        ).length > 0 && (
                          <p className="mt-0.5 text-white/85">
                            {[clean(item?.course), clean(item?.major)]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              )}
              {!!trainings.length && (
                <section>
                  <SectionTitle icon={BookOpenCheck} title="Training" compact />
                  <div className="mt-3 space-y-2.5">
                    {trainings.map((item, index) => (
                      <article
                        key={`${clean(item?.name)}-${index}`}
                        className="border-l-2 border-[#f36b21] pl-2.5 text-[9px] leading-[1.35]"
                      >
                        <p className="font-bold">{cleanLabel(item?.name)}</p>
                        {cleanLabel(item?.institution) && (
                          <p className="text-white/70">
                            {cleanLabel(item?.institution)}
                          </p>
                        )}
                        {displayDate(item?.dates) && (
                          <p className="font-bold text-[#ff8a4c]">
                            {displayDate(item.dates)}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              )}
              {!!awards.length && (
                <section>
                  <SectionTitle icon={Award} title="Awards" compact />
                  <div className="mt-3 space-y-2.5">
                    {awards.map((item, index) => (
                      <article
                        key={`${clean(item?.award || item?.proficiency)}-${index}`}
                        className="border-l-2 border-[#f36b21] pl-2.5 text-[9px] leading-[1.35]"
                      >
                        {cleanLabel(item?.award) && (
                          <p className="font-bold">{cleanLabel(item?.award)}</p>
                        )}
                        {cleanLabel(item?.proficiency) &&
                          cleanLabel(item?.proficiency) !==
                            cleanLabel(item?.award) && (
                            <p className="text-white/75">
                              {cleanLabel(item?.proficiency)}
                            </p>
                          )}
                        {cleanLabel(item?.organization) && (
                          <p className="text-white/70">
                            {cleanLabel(item?.organization)}
                          </p>
                        )}
                        {displayDate(item?.dates) && (
                          <p className="font-bold text-[#ff8a4c]">
                            {displayDate(item.dates)}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}

          {(cultures.length > 0 || strengths.length > 0) && (
            <div className="grid grid-cols-2 gap-[7mm] border-t border-white/15 pt-3">
              {!!cultures.length && (
                <section>
                  <SectionTitle icon={Globe2} title="Culture" compact />
                  <p className="mt-2 text-[10px] text-white/80">
                    {cultures.join(" · ")}
                  </p>
                </section>
              )}
              {!!strengths.length && (
                <section>
                  <SectionTitle
                    icon={Sparkles}
                    title="Personal strengths"
                    compact
                  />
                  <p className="mt-2 text-[10px] text-white/80">
                    {strengths.join(" · ")}
                  </p>
                </section>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function SectionTitle({
  icon: Icon,
  title,
  compact = false,
}: {
  icon?: LucideIcon;
  title: string;
  compact?: boolean;
}) {
  return (
    <div className="flex items-center gap-2 border-b border-[#99522e] pb-1.5">
      {Icon && (
        <Icon size={compact ? 15 : 17} className="shrink-0 text-[#ff8a4c]" />
      )}
      <h2
        className={`${compact ? "text-[13px]" : "text-[16px]"} font-bold uppercase tracking-[0.04em] text-white`}
      >
        {title}
      </h2>
      <span className="h-px flex-1 bg-[#99522e]" />
    </div>
  );
}

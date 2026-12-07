import {
  Award,
  BookOpenCheck,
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

export default function Template74({ profile: cvData }: CVTemplateProps) {
  const name = clean(cvData.fullName);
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
  const languages = unique((cvData.languages || []).map((item) => item?.name));
  const cultures = unique((cvData.cultures || []).map((item) => item?.name));
  const strengths = unique(
    (cvData.personalities || []).map((item) => item?.name),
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
    <div className="min-h-[1020px] w-full border border-[#d8d8d8] bg-white text-[#171717]">
      <div
        className="min-h-[1016px] px-[12mm] pb-[8mm] [font-family:'News_Cycle',sans-serif]"
        style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
      >
        <header className="-mx-[12mm] bg-[#171717] px-[12mm] pb-[7mm] pt-[8mm] text-white">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-white/65">
                Curriculum Vitae
              </p>
              <h1 className="break-words text-[32px] font-bold uppercase leading-[1.05] tracking-[0.045em]">
                {name || "Curriculum Vitae"}
              </h1>
              {clean(cvData.current_position) && (
                <p className="mt-2 text-[15px] font-bold tracking-[0.06em] text-white/80">
                  {clean(cvData.current_position)}
                </p>
              )}
            </div>
            {!!contacts.length && (
              <div className="grid min-w-[56mm] grid-cols-1 gap-y-2 border-l border-white/35 pl-4 text-[10px]">
                {contacts.map(({ Icon, label, value }, index) => (
                  <div
                    key={`${label}-${index}`}
                    className="flex min-w-0 items-center gap-2"
                  >
                    <Icon size={13} className="shrink-0 text-white" />
                    <span className="min-w-0 break-all">
                      <span className="mr-1 font-bold">{label}</span>
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </header>

        {!!summary.length && (
          <section className="border-b border-[#d8d8d8] py-[6mm]">
            <SectionTitle icon={UserRound} title="Profile" />
            <div className="mt-3 grid gap-2 text-[11px] leading-[1.55] text-[#333333]">
              {summary.map((paragraph, index) => (
                <p key={`${paragraph.slice(0, 24)}-${index}`}>{paragraph}</p>
              ))}
            </div>
          </section>
        )}

        {!!skills.length && (
          <section className="my-[6mm] bg-[#f1f1f1] px-4 py-4">
            <SectionTitle icon={Sparkles} title="Skills & expertise" />
            <ul className="mt-3 grid grid-cols-2 gap-x-[12mm] gap-y-2.5">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="flex min-w-0 items-start gap-2 text-[11px] leading-[1.4]"
                >
                  <span className="mt-[5px] h-1.5 w-1.5 shrink-0 bg-[#171717]" />
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        )}

        <main className="space-y-[7mm] py-[2mm]">
          {!!experiences.length && (
            <section>
              <SectionTitle title="Work experience" />
              <div className="mt-4 space-y-3">
                {experiences.map((item, index) => (
                  <article
                    key={`${clean(item?.position)}-${index}`}
                    className="break-inside-avoid border-y border-r border-[#dedede] bg-[#fbfbfb] px-3.5 py-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <div className="min-w-0">
                        <h3 className="text-[13px] font-bold uppercase leading-[1.25]">
                          {clean(item?.position) || clean(item?.organization)}
                        </h3>
                        {clean(item?.organization) && clean(item?.position) && (
                          <p className="mt-0.5 text-[11px] font-bold text-[#555555]">
                            {clean(item.organization)}
                          </p>
                        )}
                      </div>
                      {clean(item?.dates) && (
                        <span className="shrink-0 bg-[#ededed] px-2.5 py-1 text-[9px] font-bold leading-[1.3] text-[#444444]">
                          {clean(item.dates)}
                        </span>
                      )}
                    </div>
                    {[
                      clean(item?.level),
                      clean(item?.industry),
                      clean(item?.location),
                    ].filter(Boolean).length > 0 && (
                      <p className="mt-2 border-t border-[#e5e5e5] pt-1.5 text-[10px] text-[#777777]">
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
                      <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1.5">
                        {dutiesFor(item?.responsibility).map(
                          (duty, dutyIndex) => (
                            <li
                              key={`${duty}-${dutyIndex}`}
                              className="flex items-start gap-2 text-[10px] leading-[1.45] text-[#333333]"
                            >
                              <span className="mt-[5px] h-1 w-1 shrink-0 rounded-full bg-[#555555]" />
                              <span>{duty}</span>
                            </li>
                          ),
                        )}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {!!education.length && (
            <section>
              <SectionTitle icon={GraduationCap} title="Education" />
              <div className="mt-3 divide-y divide-[#e1e1e1]">
                {education.map((item, index) => (
                  <article
                    key={`${clean(item?.college)}-${index}`}
                    className="grid grid-cols-[30mm_minmax(0,1fr)] gap-x-4 py-3 first:pt-0 last:pb-0"
                  >
                    <p className="text-[10px] font-bold leading-[1.4] text-[#666666]">
                      {clean(item?.dates)}
                    </p>
                    <div className="min-w-0">
                      <h3 className="text-[12px] font-bold uppercase">
                        {clean(item?.level) || clean(item?.course)}
                      </h3>
                      {clean(item?.college) && (
                        <p className="mt-0.5 text-[11px] text-[#333333]">
                          {clean(item.college)}
                        </p>
                      )}
                      {[clean(item?.course), clean(item?.major)].filter(Boolean)
                        .length > 0 && (
                        <p className="mt-0.5 text-[10px] leading-[1.4] text-[#666666]">
                          {[clean(item?.course), clean(item?.major)]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {(languages.length > 0 ||
            cultures.length > 0 ||
            strengths.length > 0) && (
            <section className="grid grid-cols-3 gap-[6mm] border-y border-[#d8d8d8] py-3">
              {!!languages.length && (
                <div>
                  <SectionTitle icon={Globe2} title="Languages" compact />
                  <p className="mt-2 text-[10px] text-[#333333]">
                    {languages.join(" · ")}
                  </p>
                </div>
              )}
              {!!cultures.length && (
                <div>
                  <SectionTitle icon={Globe2} title="Culture" compact />
                  <p className="mt-2 text-[10px] text-[#333333]">
                    {cultures.join(" · ")}
                  </p>
                </div>
              )}
              {!!strengths.length && (
                <div>
                  <SectionTitle icon={Sparkles} title="Strengths" compact />
                  <p className="mt-2 text-[10px] text-[#333333]">
                    {strengths.join(" · ")}
                  </p>
                </div>
              )}
            </section>
          )}

          {(trainings.length > 0 || awards.length > 0) && (
            <section className="grid grid-cols-2 gap-[10mm]">
              {!!trainings.length && (
                <div>
                  <SectionTitle icon={BookOpenCheck} title="Training" />
                  <div className="mt-3 space-y-3">
                    {trainings.map((item, index) => (
                      <article
                        key={`${clean(item?.name)}-${index}`}
                        className="border-t border-[#d8d8d8] pt-2 text-[10px] leading-[1.45]"
                      >
                        <p className="font-bold">{cleanLabel(item?.name)}</p>
                        {cleanLabel(item?.institution) && (
                          <p className="text-[#555555]">
                            {cleanLabel(item?.institution)}
                          </p>
                        )}
                        {displayDate(item?.dates) && (
                          <p className="mt-0.5 text-[#777777]">
                            {displayDate(item.dates)}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              )}
              {!!awards.length && (
                <div>
                  <SectionTitle icon={Award} title="Awards" />
                  <div className="mt-3 space-y-3">
                    {awards.map((item, index) => (
                      <article
                        key={`${clean(item?.award || item?.proficiency)}-${index}`}
                        className="border-t border-[#d8d8d8] pt-2 text-[10px] leading-[1.45]"
                      >
                        {cleanLabel(item?.award) && (
                          <p className="font-bold">{cleanLabel(item?.award)}</p>
                        )}
                        {cleanLabel(item?.proficiency) &&
                          cleanLabel(item?.proficiency) !==
                            cleanLabel(item?.award) && (
                            <p>{cleanLabel(item?.proficiency)}</p>
                          )}
                        {cleanLabel(item?.organization) && (
                          <p className="text-[#555555]">
                            {cleanLabel(item?.organization)}
                          </p>
                        )}
                        {displayDate(item?.dates) && (
                          <p className="mt-0.5 text-[#777777]">
                            {displayDate(item.dates)}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {!!references.length && (
            <section>
              <SectionTitle icon={UserRound} title="References" />
              <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-3">
                {references.map((item, index) => (
                  <article
                    key={`${clean(item?.fullName)}-${index}`}
                    className="border-t-2 border-[#171717] pt-2 text-[10px] leading-[1.45]"
                  >
                    <p className="font-bold">{clean(item?.fullName)}</p>
                    <p className="text-[#555555]">
                      {[clean(item?.position), clean(item?.company)]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {[clean(item?.phone), clean(item?.email)].filter(Boolean)
                      .length > 0 && (
                      <p className="mt-1 break-all">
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
        </main>
        <div className="mt-[7mm] h-[2mm] bg-[#171717]" />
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
    <div className="flex items-center gap-2.5">
      {Icon && (
        <Icon size={compact ? 14 : 16} className="shrink-0 text-[#222222]" />
      )}
      <h2
        className={`${compact ? "text-[12px]" : "text-[14px]"} shrink-0 font-bold uppercase tracking-[0.08em]`}
      >
        {title}
      </h2>
    </div>
  );
}

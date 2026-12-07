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

const NAVY = "#263f86";
const GOLD = "#ffca05";

export default function Template75({ profile: cvData }: CVTemplateProps) {
  const name = clean(cvData.fullName);
  const photo = cvData.profileImgUrl;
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
    <div className="min-h-[1020px] w-full border border-[#d6d8db] bg-white text-[#191b1e]">
      <div
        className="min-h-[1016px] px-[10mm] pb-[8mm] [font-family:'News_Cycle',sans-serif]"
        style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
      >
        <header className="relative -mx-[10mm] border-b-[3px] border-[#1c2e61] bg-[#263f86] px-[10mm] py-[7mm] text-white">
          <span
            aria-hidden="true"
            className="absolute right-[10mm] top-0 h-[19mm] w-[8mm] bg-[#ffca05]"
          />
          <div className="grid grid-cols-[38mm_minmax(0,1fr)] items-center gap-[7mm]">
            {photo && (
              <img
                src={photo}
                alt={`${name} profile`}
                className="h-[52mm] w-[38mm] border-[3px] border-white/90 object-cover object-center"
                onError={(event) => {
                  event.currentTarget.hidden = true;
                }}
              />
            )}
            <div className={`${photo ? "" : "col-span-2"} min-w-0`}>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/75">
                Professional profile
              </p>
              <h1 className="mt-1 break-words text-[31px] font-bold uppercase leading-[1.02] tracking-[0.02em]">
                {name || "Curriculum Vitae"}
              </h1>
              {clean(cvData.current_position) && (
                <p className="mt-2 text-[14px] font-bold text-white/85">
                  {clean(cvData.current_position)}
                </p>
              )}
            </div>
          </div>
          {!!contacts.length && (
            <div className="mt-5 grid grid-cols-3 gap-x-5 gap-y-2 border-y border-white/40 py-2.5">
              {contacts.map(({ Icon, label, value }, index) => (
                <div
                  key={`${label}-${index}`}
                  className="flex min-w-0 items-start gap-2 text-[10px] leading-[1.35]"
                >
                  <Icon
                    size={13}
                    className="mt-0.5 shrink-0"
                    style={{ color: GOLD }}
                  />
                  <span className="min-w-0 break-all text-white/90">
                    <span className="mr-1 font-bold text-white">{label}</span>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </header>

        {!!summary.length && (
          <section className="border-b border-[#d8dade] py-[5mm]">
            <SectionTitle icon={UserRound} title="Professional summary" />
            <div className="mt-2.5 grid gap-2 text-[10px] leading-[1.5] text-[#363a3e]">
              {summary.map((paragraph, index) => (
                <p key={`${paragraph.slice(0, 24)}-${index}`}>{paragraph}</p>
              ))}
            </div>
          </section>
        )}

        <main className="grid grid-cols-[0.86fr_1.14fr] gap-[8mm] py-[6mm]">
          <div className="min-w-0 space-y-[6mm]">
            {!!education.length && (
              <section>
                <SectionTitle icon={GraduationCap} title="Education" />
                <div className="mt-2.5 space-y-3">
                  {education.map((item, index) => (
                    <article
                      key={`${clean(item?.college)}-${index}`}
                      className="relative border-l-2 border-[#263f86] pl-3 before:absolute before:-left-[4px] before:top-0.5 before:h-1.5 before:w-1.5 before:bg-[#263f86]"
                    >
                      <p className="text-[9px] font-bold text-[#60666d]">
                        {clean(item?.dates)}
                      </p>
                      <h3 className="mt-0.5 text-[11px] font-bold leading-[1.3]">
                        {clean(item?.level) || clean(item?.course)}
                      </h3>
                      {clean(item?.college) && (
                        <p className="text-[10px] leading-[1.35] text-[#42474d]">
                          {clean(item.college)}
                        </p>
                      )}
                      {[clean(item?.course), clean(item?.major)].filter(Boolean)
                        .length > 0 && (
                        <p className="mt-0.5 text-[9px] leading-[1.35] text-[#676c72]">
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

            {!!skills.length && (
              <section>
                <SectionTitle icon={Sparkles} title="Skills & expertise" />
                <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1">
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex min-w-0 items-start gap-2 border-b border-[#e5e7eb] py-1.5 text-[10px] font-bold leading-[1.35] text-[#30343a]"
                    >
                      <span className="mt-[4px] h-1.5 w-1.5 shrink-0 bg-[#ffca05]" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {(languages.length > 0 ||
              cultures.length > 0 ||
              strengths.length > 0) && (
              <section className="space-y-3 border-t border-[#d8dade] pt-3">
                {!!languages.length && (
                  <div>
                    <SectionTitle icon={Globe2} title="Languages" compact />
                    <p className="mt-1.5 text-[10px] text-[#363a3e]">
                      {languages.join(" · ")}
                    </p>
                  </div>
                )}
                {!!cultures.length && (
                  <div>
                    <SectionTitle icon={Globe2} title="Culture" compact />
                    <p className="mt-1.5 text-[10px] text-[#363a3e]">
                      {cultures.join(" · ")}
                    </p>
                  </div>
                )}
                {!!strengths.length && (
                  <div>
                    <SectionTitle
                      icon={Sparkles}
                      title="Personal strengths"
                      compact
                    />
                    <p className="mt-1.5 text-[10px] text-[#363a3e]">
                      {strengths.join(" · ")}
                    </p>
                  </div>
                )}
              </section>
            )}
          </div>

          <div className="min-w-0 space-y-[6mm] border-l border-[#d8dff0] pl-[7mm]">
            {!!experiences.length && (
              <section>
                <SectionTitle
                  icon={BriefcaseBusiness}
                  title="Work experience"
                />
                <div className="mt-3 space-y-4">
                  {experiences.map((item, index) => (
                    <article
                      key={`${clean(item?.position)}-${index}`}
                      className="break-inside-avoid border-b border-[#e1e3e6] pb-3 last:border-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                        <h3 className="text-[12px] font-bold leading-[1.3]">
                          {clean(item?.position) || clean(item?.organization)}
                        </h3>
                        {clean(item?.dates) && (
                          <p className="text-[9px] font-bold text-[#62686f]">
                            {clean(item.dates)}
                          </p>
                        )}
                      </div>
                      {clean(item?.organization) && clean(item?.position) && (
                        <p className="text-[10px] font-bold text-[#4c5157]">
                          {clean(item.organization)}
                        </p>
                      )}
                      {[
                        clean(item?.level),
                        clean(item?.industry),
                        clean(item?.location),
                      ].filter(Boolean).length > 0 && (
                        <p className="mt-0.5 text-[9px] text-[#6c7177]">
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
                        <ul className="mt-1.5 space-y-1">
                          {dutiesFor(item?.responsibility).map(
                            (duty, dutyIndex) => (
                              <li
                                key={`${duty}-${dutyIndex}`}
                                className="flex items-start gap-2 text-[9px] leading-[1.4] text-[#363a3e]"
                              >
                                <span className="mt-[4px] h-1.5 w-1.5 shrink-0 bg-[#263f86]" />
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

            {(trainings.length > 0 || awards.length > 0) && (
              <section className="space-y-4 border-t border-[#d8dade] pt-4">
                {!!trainings.length && (
                  <div>
                    <SectionTitle
                      icon={BookOpenCheck}
                      title="Training"
                      compact
                    />
                    <div className="mt-2 space-y-2">
                      {trainings.map((item, index) => (
                        <article
                          key={`${clean(item?.name)}-${index}`}
                          className="text-[9px] leading-[1.4]"
                        >
                          <p className="font-bold">{cleanLabel(item?.name)}</p>
                          {cleanLabel(item?.institution) && (
                            <p className="text-[#5d6268]">
                              {cleanLabel(item?.institution)}
                            </p>
                          )}
                          {displayDate(item?.dates) && (
                            <p className="text-[#73787e]">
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
                    <SectionTitle icon={Award} title="Awards" compact />
                    <div className="mt-2 space-y-2">
                      {awards.map((item, index) => (
                        <article
                          key={`${clean(item?.award || item?.proficiency)}-${index}`}
                          className="text-[9px] leading-[1.4]"
                        >
                          {cleanLabel(item?.award) && (
                            <p className="font-bold">
                              {cleanLabel(item?.award)}
                            </p>
                          )}
                          {cleanLabel(item?.proficiency) &&
                            cleanLabel(item?.proficiency) !==
                              cleanLabel(item?.award) && (
                              <p>{cleanLabel(item?.proficiency)}</p>
                            )}
                          {cleanLabel(item?.organization) && (
                            <p className="text-[#5d6268]">
                              {cleanLabel(item?.organization)}
                            </p>
                          )}
                          {displayDate(item?.dates) && (
                            <p className="text-[#73787e]">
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
          </div>
        </main>

        {!!references.length && (
          <section className="border-t border-[#d8dade] pt-[5mm]">
            <SectionTitle icon={UserRound} title="References" />
            <div className="mt-2.5 grid grid-cols-3 gap-4">
              {references.map((item, index) => (
                <article
                  key={`${clean(item?.fullName)}-${index}`}
                  className="min-w-0 border-l-2 border-[#c8cbd0] pl-2.5 text-[9px] leading-[1.4]"
                >
                  <p className="font-bold">{clean(item?.fullName)}</p>
                  <p className="text-[#555b62]">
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
        <div className="mt-[6mm] h-[1.5mm] bg-[#263f86]" />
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
        <Icon
          size={compact ? 14 : 16}
          className="shrink-0"
          style={{ color: NAVY }}
        />
      )}
      <h2
        className={`${compact ? "text-[12px]" : "text-[14px]"} shrink-0 font-bold uppercase tracking-[0.08em]`}
      >
        {title}
      </h2>
    </div>
  );
}

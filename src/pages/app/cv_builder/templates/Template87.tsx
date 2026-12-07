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

const FALLBACK_PHOTO = "https://placehold.co/400x400?text=Photo";

export default function Template87({ profile: cvData }: CVTemplateProps) {
  const name = clean(cvData.fullName) || "Your Name";
  const nameParts = name.split(/\s+/);
  const familyName = nameParts.length > 1 ? nameParts.pop() : nameParts[0];
  const givenNames =
    nameParts.length > 1
      ? nameParts.join(" ")
      : nameParts.length === 1 && nameParts[0] !== familyName
        ? nameParts[0]
        : "";
  const photo = cvData.profileImgUrl || FALLBACK_PHOTO;
  const summary = unique([cvData.summary, cvData.objective]).join("\n\n");
  const location = clean(cvData.location);
  const contacts = [
    { Icon: Phone, value: clean(cvData.phone) },
    { Icon: Mail, value: clean(cvData.email) },
    { Icon: MapPin, value: location },
    { Icon: Heart, value: clean(cvData.marital_status) },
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
  const trainings = (cvData.trainings || []).filter((item) =>
    [item?.name, item?.institution, item?.dates].some((value) => clean(value)),
  );

  return (
    <div className="min-h-[1020px] w-full overflow-hidden bg-white text-[#343033]">
      <div
        className="flex min-h-[1020px] flex-col [font-family:'Red_Hat_Display_Variable',sans-serif]"
        style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
      >
        <header className="relative grid grid-cols-[58mm_minmax(0,1fr)] gap-[7mm] px-[10mm] pb-[7mm] pt-[9mm]">
          <div className="absolute left-0 top-[22mm] h-[28mm] w-[53mm] bg-[#e9e6e6]" />
          <div className="absolute right-0 top-[6mm] h-[3mm] w-[38mm] rounded-l-full bg-[#343434]" />
          <div className="absolute right-0 top-[8mm] h-[7mm] w-[45mm] rounded-l-full bg-[#ff5a00]" />
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="relative h-[43mm] w-[43mm] rounded-full bg-white p-[1.2mm] shadow-[0_0_0_1mm_#e9e6e6]">
              <img
                src={photo}
                alt={`${name} profile`}
                className="h-full w-full rounded-full object-cover"
                onError={(event) => {
                  event.currentTarget.src = FALLBACK_PHOTO;
                }}
              />
              <span className="pointer-events-none absolute inset-0 rounded-full border-[1.5mm] border-[#ff5a00] [clip-path:inset(0_0_48%_0)]" />
            </div>
            {givenNames && (
              <p className="mt-2.5 break-words text-[10px] font-medium uppercase leading-tight tracking-[0.28em] text-[#343434]">
                {givenNames}
              </p>
            )}
            <h1
              className={`${givenNames ? "mt-0.5" : "mt-2.5"} break-words text-[25px] font-extrabold uppercase leading-[0.98] tracking-[0.015em] text-[#ff5a00]`}
            >
              {familyName}
            </h1>
            {clean(cvData.current_position) && (
              <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.05em] text-[#565054]">
                {clean(cvData.current_position)}
              </p>
            )}
          </div>
          <div className="min-w-0 pt-[10mm]">
            <SectionHeading icon={UserRound} title="About me" />
            {summary && (
              <p className="mt-3 whitespace-pre-line text-[14px] leading-[1.45] text-[#595459]">
                {summary}
              </p>
            )}
            {(contacts.length > 0 || references.length > 0) && (
              <div className="mt-4 grid grid-cols-[0.8fr_1.2fr] gap-[5mm]">
                {!!contacts.length && (
                  <section className="min-w-0">
                    <SectionHeading title="Contact" compact />
                    <div className="mt-2 space-y-1.5">
                      {contacts.map(({ Icon, value }, index) => (
                        <div
                          key={`${value}-${index}`}
                          className="flex min-w-0 items-center gap-1.5 text-[11px] leading-[1.4]"
                        >
                          <span className="grid h-[5mm] w-[5mm] shrink-0 place-items-center rounded-full bg-[#ff5a00] text-white">
                            <Icon size={10} />
                          </span>
                          <span className="break-all">{value}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
                {!!references.length && (
                  <section className="min-w-0 border-l-2 border-[#d8d3d5] pl-3">
                    <SectionHeading title="References" compact />
                    <div className="mt-2 space-y-1.5">
                      {references.map((item, index) => (
                        <article
                          key={`${clean(item?.fullName)}-${index}`}
                          className="text-[11px] leading-[1.35]"
                        >
                          <p className="break-words font-bold uppercase text-[#ff5a00]">
                            {clean(item?.fullName) || "Reference"}
                          </p>
                          <p className="text-[#625d61]">
                            {[clean(item?.position), clean(item?.company)]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                          {[clean(item?.phone), clean(item?.email)].filter(
                            Boolean,
                          ).length > 0 && (
                            <p className="break-all text-[#625d61]">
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
              </div>
            )}
          </div>
        </header>

        {(experiences.length > 0 ||
          education.length > 0 ||
          trainings.length > 0) && (
          <section className="mx-[10mm] grid grid-cols-2 gap-[7mm] rounded-[4mm] bg-[#e9e6e6] px-[7mm] py-[6mm]">
            {(experiences.length > 0 || trainings.length > 0) && (
              <div className="min-w-0">
                {!!experiences.length && (
                  <section>
                    <SectionHeading
                      icon={BriefcaseBusiness}
                      title="Work experience"
                    />
                    <div className="mt-4 space-y-4">
                      {experiences.map((item, index) => (
                        <article
                          key={`${clean(item?.position)}-${index}`}
                          className="break-inside-avoid border-b border-[#d8d3d5] pb-3 last:border-0 last:pb-0"
                        >
                          <h3 className="text-[13px] font-bold uppercase leading-[1.3] text-[#393438]">
                            {clean(item?.position) || "Experience"}
                          </h3>
                          {clean(item?.organization) && (
                            <p className="text-[11px] font-semibold uppercase text-[#6c6469]">
                              {clean(item.organization)}
                            </p>
                          )}
                          {[
                            clean(item?.level),
                            clean(item?.industry),
                            clean(item?.location),
                          ].filter(Boolean).length > 0 && (
                            <p className="mt-0.5 text-[9px] text-[#6c6469]">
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
                            <ul className="mt-1.5 list-disc space-y-1 pl-3.5 text-[11px] leading-[1.4] text-[#5d575b] marker:text-[#ff5a00]">
                              {dutiesFor(item?.responsibility).map(
                                (duty, dutyIndex) => (
                                  <li key={`${duty}-${dutyIndex}`}>{duty}</li>
                                ),
                              )}
                            </ul>
                          )}
                          {clean(item?.dates) && (
                            <p className="mt-1.5 text-right text-[11px] font-bold uppercase text-[#ff5a00]">
                              {clean(item.dates)}
                            </p>
                          )}
                        </article>
                      ))}
                    </div>
                  </section>
                )}
                {!!trainings.length && (
                  <div className="mt-4 border-t border-[#d8d3d5] pt-3">
                    <SectionHeading icon={BookOpenCheck} title="Training" />
                    <div className="mt-3 space-y-2.5">
                      {trainings.map((item, index) => (
                        <article
                          key={`${clean(item?.name)}-${index}`}
                          className="border-l-2 border-[#ff5a00] pl-2.5 text-[10px] leading-[1.35]"
                        >
                          <p className="font-bold uppercase">
                            {cleanLabel(item?.name)}
                          </p>
                          {cleanLabel(item?.institution) && (
                            <p className="text-[#6c6469]">
                              {cleanLabel(item?.institution)}
                            </p>
                          )}
                          {displayDate(item?.dates) && (
                            <p className="font-semibold text-[#ff5a00]">
                              {displayDate(item.dates)}
                            </p>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
            {!!education.length && (
              <div className="min-w-0 border-l-2 border-[#6a6267] pl-[6mm]">
                <SectionHeading icon={GraduationCap} title="Education" />
                <div className="mt-4 space-y-4">
                  {education.map((item, index) => (
                    <article
                      key={`${clean(item?.college)}-${index}`}
                      className="break-inside-avoid border-b border-[#d8d3d5] pb-3 last:border-0 last:pb-0"
                    >
                      <h3 className="text-[13px] font-bold uppercase leading-[1.3] text-[#393438]">
                        {clean(item?.level) ||
                          clean(item?.course) ||
                          "Education"}
                      </h3>
                      {clean(item?.college) && (
                        <p className="text-[11px] font-semibold uppercase text-[#6c6469]">
                          {clean(item.college)}
                        </p>
                      )}
                      {[clean(item?.course), clean(item?.major)].filter(Boolean)
                        .length > 0 && (
                        <p className="mt-1 text-[11px] leading-[1.4] text-[#5d575b]">
                          {[clean(item?.course), clean(item?.major)]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      )}
                      {clean(item?.dates) && (
                        <p className="mt-1.5 text-[11px] font-bold uppercase text-[#ff5a00]">
                          {clean(item.dates)}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {(skills.length > 0 ||
          languages.length > 0 ||
          cultures.length > 0 ||
          strengths.length > 0 ||
          awards.length > 0) && (
          <div className="mt-[3mm]">
            <footer className="mx-[10mm] mb-[4mm] grid min-h-[40mm] grid-cols-3 gap-[5mm] rounded-[3mm] bg-[#ff5a00] px-[7mm] py-[5mm] text-white">
              {!!skills.length && (
                <section className="min-w-0">
                  <FooterHeading
                    icon={BriefcaseBusiness}
                    title="Skills & tools"
                  />
                  <ul className="mt-2.5 space-y-1.5 text-[12px] leading-[1.4] text-white">
                    {skills.map((skill) => (
                      <li key={skill} className="flex gap-2">
                        <span className="mt-[1px] font-bold text-white">•</span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {(languages.length > 0 ||
                cultures.length > 0 ||
                strengths.length > 0) && (
                <section className="min-w-0 border-l border-white/70 pl-[5mm]">
                  {!!languages.length && (
                    <>
                      <FooterHeading icon={Globe2} title="Languages" />
                      <ul className="mt-2.5 space-y-1.5 text-[12px] font-semibold uppercase tracking-[0.04em] text-white">
                        {languages.map((language) => (
                          <li key={language}>{language}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {!!cultures.length && (
                    <div className="mt-3 border-t border-white/35 pt-2">
                      <FooterHeading icon={Globe2} title="Culture" />
                      <ul className="mt-1.5 space-y-1 text-[10px] text-white">
                        {cultures.map((culture) => (
                          <li key={culture}>{culture}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {!!strengths.length && (
                    <div className="mt-3 border-t border-white/35 pt-2">
                      <FooterHeading
                        icon={Sparkles}
                        title="Personal strengths"
                      />
                      <ul className="mt-1.5 space-y-1 text-[10px] text-white">
                        {strengths.map((strength) => (
                          <li key={strength}>{strength}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>
              )}
              {!!awards.length && (
                <section className="min-w-0 border-l border-white/70 pl-[5mm]">
                  <FooterHeading icon={Award} title="Awards" />
                  <ul className="mt-2.5 space-y-2 text-[12px] leading-[1.35] text-white">
                    {awards.map((award, index) => (
                      <li
                        key={`${clean(award?.award || award?.proficiency)}-${index}`}
                        className="flex items-start gap-1.5"
                      >
                        <Award
                          size={13}
                          className="mt-0.5 shrink-0 text-white"
                        />
                        <span>
                          {cleanLabel(award?.award) && (
                            <strong className="block text-white">
                              {cleanLabel(award?.award)}
                            </strong>
                          )}
                          {cleanLabel(award?.proficiency) &&
                            cleanLabel(award?.proficiency) !==
                              cleanLabel(award?.award) && (
                              <span className="block">
                                {cleanLabel(award?.proficiency)}
                              </span>
                            )}
                          {cleanLabel(award?.organization) && (
                            <span className="block">
                              {cleanLabel(award?.organization)}
                            </span>
                          )}
                          {displayDate(award?.dates) && (
                            <span className="mt-0.5 block font-semibold">
                              {displayDate(award.dates)}
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </footer>
            <div className="h-[2mm] bg-[#ff5a00]" />
            <div className="h-[4mm] bg-[#343434]" />
          </div>
        )}
      </div>
    </div>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  compact = false,
}: {
  icon?: LucideIcon;
  title: string;
  compact?: boolean;
}) {
  return (
    <h2
      className={`flex items-center gap-2 font-bold uppercase text-[#383337] ${compact ? "text-[12px] tracking-[0.04em]" : "text-[16px] tracking-[0.06em]"}`}
    >
      {Icon && (
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#ff5a00] text-white">
          <Icon size={13} />
        </span>
      )}
      {title}
    </h2>
  );
}

function FooterHeading({
  icon: Icon,
  title,
}: {
  icon?: LucideIcon;
  title: string;
}) {
  return (
    <h2 className="flex items-center gap-2 text-[16px] font-extrabold uppercase tracking-[0.08em] text-white">
      {Icon && (
        <Icon size={16} strokeWidth={2.2} className="shrink-0 text-white" />
      )}
      {title}
    </h2>
  );
}

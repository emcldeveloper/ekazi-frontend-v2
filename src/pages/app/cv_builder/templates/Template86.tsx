import {
  Award,
  BookOpenCheck,
  Globe2,
  GraduationCap,
  Heart,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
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
const NAVY = "#59081c";

export default function Template86({ profile: cvData }: CVTemplateProps) {
  const name = clean(cvData.fullName) || "Your Name";
  const photo = cvData.profileImgUrl || FALLBACK_PHOTO;
  const summary = unique([cvData.summary, cvData.objective]).join("\n\n");
  const location = clean(cvData.location);
  const contacts = [
    { Icon: Phone, value: clean(cvData.phone) },
    { Icon: Mail, value: clean(cvData.email) },
    { Icon: MapPin, value: location },
    { Icon: Heart, value: clean(cvData.marital_status) },
  ].filter((item) => item.value);
  const knowledge = unique((cvData.knowledges || []).map((item) => item?.name));
  const software = unique([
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
    <div className="min-h-[1020px] w-full bg-white text-[#59081c]">
      <div
        className="flex min-h-[1020px] flex-col [font-family:'Cabin_Variable',sans-serif]"
        style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
      >
        <header className="px-[16mm] pb-[7mm] pt-[7mm] text-center">
          <div className="mx-auto h-[34mm] w-[34mm] overflow-hidden rounded-full bg-[#f5f5f5] ring-[1.5mm] ring-[#f5f5f5] ring-offset-[1.5mm] ring-offset-white">
            <img
              src={photo}
              alt={`${name} profile`}
              className="h-full w-full object-cover"
              onError={(event) => {
                event.currentTarget.src = FALLBACK_PHOTO;
              }}
            />
          </div>
          <p className="mt-[5mm] text-[8px] font-semibold uppercase tracking-[0.3em] text-[#59081c]">
            Professional profile
          </p>
          <h1 className="mt-1 break-words text-[30px] font-bold uppercase leading-[1.05] tracking-[0.08em] text-[#59081c]">
            {name}
          </h1>
          {clean(cvData.current_position) && (
            <p className="mt-1 text-[18px] font-bold italic leading-tight text-[#59081c]">
              {clean(cvData.current_position)}
            </p>
          )}
          {summary && (
            <p className="mx-auto mt-[4mm] max-w-[164mm] whitespace-pre-line text-[11px] leading-[1.45] text-[#555555]">
              {summary}
            </p>
          )}
        </header>

        {(contacts.length > 0 || languages.length > 0) && (
          <section className="order-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 px-[8mm] py-[4mm]">
            {contacts.map(({ Icon, value }, index) => (
              <div
                key={`${value}-${index}`}
                className="flex min-w-0 items-center gap-2 text-[#59081c]"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#59081c]">
                  <Icon size={12} className="text-white" />
                </span>
                <span className="break-all text-[10px] leading-[1.35]">
                  {value}
                </span>
              </div>
            ))}
            {languages.map((language) => (
              <div
                key={language}
                className="flex items-center gap-2 text-[10px] font-semibold text-[#59081c]"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#59081c]">
                  <Globe2 size={12} className="text-white" />
                </span>
                <span>{language}</span>
              </div>
            ))}
          </section>
        )}

        {!!experiences.length && (
          <section className="order-3 bg-white px-[8mm] py-[4mm] text-[#333333]">
            <BlockTitle color={NAVY}>Work experience</BlockTitle>
            <div className="relative mt-3 space-y-3 before:absolute before:bottom-2 before:left-[31mm] before:top-2 before:w-px before:bg-[#eadde0]">
              {experiences.map((item, index) => (
                <article
                  key={`${clean(item?.position)}-${index}`}
                  className="relative grid break-inside-avoid grid-cols-[31mm_minmax(0,1fr)] gap-x-[5mm] pb-2 last:pb-0"
                >
                  <div className="relative pr-2 pt-0.5 text-right">
                    <span className="absolute -right-[1.5mm] top-1.5 z-10 h-[3mm] w-[3mm] rounded-full border-[1.2mm] border-white bg-[#59081c] shadow-[0_0_0_1px_#eadde0]" />
                    {clean(item?.dates) && (
                      <p className="text-[8px] font-semibold leading-[1.35] text-[#59081c]">
                        {clean(item.dates)}
                      </p>
                    )}
                  </div>
                  <div className="min-w-0 border-b border-[#eee9ea] pb-2 last:border-0 last:pb-0">
                    <h3 className="text-[12px] font-bold leading-[1.25] text-[#333333]">
                      {clean(item?.position) || "Experience"}
                    </h3>
                    {clean(item?.organization) && (
                      <p className="mt-0.5 text-[9px] font-semibold text-[#6b555b]">
                        {clean(item.organization)}
                      </p>
                    )}
                    {[
                      clean(item?.level),
                      clean(item?.industry),
                      clean(item?.location),
                    ].filter(Boolean).length > 0 && (
                      <p className="mt-0.5 text-[8px] text-[#777777]">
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
                      <ul className="mt-1.5 list-disc space-y-0.5 pl-3.5 text-[9px] leading-[1.35] text-[#4b4b4b] marker:text-[#59081c]">
                        {dutiesFor(item?.responsibility).map(
                          (duty, dutyIndex) => (
                            <li key={`${duty}-${dutyIndex}`}>{duty}</li>
                          ),
                        )}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {!!education.length && (
          <section className="order-2 bg-white px-[8mm] py-[4mm]">
            <BlockTitle color={NAVY}>Education</BlockTitle>
            <div className="mt-3 space-y-2.5">
              {education.map((item, index) => (
                <article
                  key={`${clean(item?.college)}-${index}`}
                  className="break-inside-avoid rounded-md border border-[#59081c] bg-[#59081c] px-3 py-2 text-white shadow-[0_2px_6px_rgba(89,8,28,0.16)]"
                >
                  <div className="flex min-w-0 items-start gap-2.5">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/15 text-white">
                      <GraduationCap size={14} strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-1">
                        <h3 className="text-[12px] font-semibold leading-[1.25] text-white">
                          {clean(item?.level) ||
                            clean(item?.course) ||
                            "Education"}
                        </h3>
                        {clean(item?.dates) && (
                          <span className="rounded-full bg-white/15 px-2 py-0.5 text-[8px] font-medium text-white">
                            {clean(item.dates)}
                          </span>
                        )}
                      </div>
                      {clean(item?.college) && (
                        <p className="mt-1 text-[10px] font-medium text-white/90">
                          {clean(item.college)}
                        </p>
                      )}
                      {[clean(item?.course), clean(item?.major)].filter(Boolean)
                        .length > 0 && (
                        <p className="mt-0.5 text-[9px] leading-[1.35] text-white/75">
                          {[clean(item?.course), clean(item?.major)]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {(knowledge.length > 0 ||
          software.length > 0 ||
          cultures.length > 0 ||
          strengths.length > 0) && (
          <section className="order-4 grid grid-cols-2 gap-[8mm] border-t border-[#eadde0] bg-white px-[8mm] py-[4mm] text-[#333333]">
            {!!knowledge.length && (
              <div>
                <BlockTitle color={NAVY}>Skills</BlockTitle>
                <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
                  {knowledge.map((skill) => (
                    <span
                      key={skill}
                      className="flex min-w-0 items-start gap-1.5 text-[9px] leading-[1.35] text-[#444444]"
                    >
                      <i className="mt-[3px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#59081c]" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {!!software.length && (
              <div>
                <BlockTitle color={NAVY}>Software & tools</BlockTitle>
                <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
                  {software.map((item) => (
                    <span
                      key={item}
                      className="flex min-w-0 items-start gap-1.5 text-[9px] leading-[1.35] text-[#444444]"
                    >
                      <i className="mt-[3px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#59081c]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {(cultures.length > 0 || strengths.length > 0) && (
              <div className="col-span-2 grid grid-cols-2 gap-[8mm] border-t border-[#eadde0] pt-3">
                {!!cultures.length && (
                  <div>
                    <BlockTitle color={NAVY}>Culture</BlockTitle>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {cultures.map((culture) => (
                        <span
                          key={culture}
                          className="rounded-full bg-[#f7eef0] px-2.5 py-1 text-[9px] text-[#444444]"
                        >
                          {culture}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {!!strengths.length && (
                  <div>
                    <BlockTitle color={NAVY}>Personal strengths</BlockTitle>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {strengths.map((strength) => (
                        <span
                          key={strength}
                          className="rounded-full bg-[#f7eef0] px-2.5 py-1 text-[9px] text-[#444444]"
                        >
                          {strength}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {(awards.length > 0 ||
          references.length > 0 ||
          trainings.length > 0) && (
          <section className="order-5 grid grid-cols-2 gap-[8mm] border-t border-[#eadde0] bg-white px-[8mm] py-[4mm]">
            {!!awards.length && (
              <div>
                <BlockTitle color={NAVY}>Awards</BlockTitle>
                <div className="mt-2 space-y-2">
                  {awards.map((award, index) => {
                    const date = displayDate(award?.dates);
                    return (
                      <article
                        key={`${clean(award?.award || award?.proficiency)}-${index}`}
                        className="flex gap-2 border-l-2 border-[#59081c] py-1 pl-2.5 text-[10px] leading-[1.35]"
                      >
                        <span className="mt-0.5 shrink-0 text-[#59081c]">
                          <Award size={13} />
                        </span>
                        <div className="min-w-0">
                          {cleanLabel(award?.award) && (
                            <p className="font-bold text-[#333333]">
                              {cleanLabel(award?.award)}
                            </p>
                          )}
                          {cleanLabel(award?.proficiency) &&
                            cleanLabel(award?.proficiency) !==
                              cleanLabel(award?.award) && (
                              <p className="mt-0.5 text-[#555555]">
                                {cleanLabel(award?.proficiency)}
                              </p>
                            )}
                          {cleanLabel(award?.organization) && (
                            <p className="mt-0.5 text-[#666666]">
                              {cleanLabel(award?.organization)}
                            </p>
                          )}
                          {date && (
                            <p className="mt-0.5 text-[8px] font-semibold uppercase tracking-wide text-[#59081c]">
                              {date}
                            </p>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
            {!!trainings.length && (
              <div>
                <BlockTitle color={NAVY}>Training</BlockTitle>
                <div className="mt-2 space-y-2">
                  {trainings.map((item, index) => (
                    <article
                      key={`${clean(item?.name)}-${index}`}
                      className="flex gap-2 border-l-2 border-[#59081c] bg-[#f7f7f7] px-2.5 py-2 text-[9px] leading-[1.35]"
                    >
                      <BookOpenCheck
                        size={13}
                        className="mt-0.5 shrink-0 text-[#59081c]"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-[#333333]">
                          {cleanLabel(item?.name)}
                        </p>
                        {cleanLabel(item?.institution) && (
                          <p className="text-[#666666]">
                            {cleanLabel(item?.institution)}
                          </p>
                        )}
                        {displayDate(item?.dates) && (
                          <p className="mt-0.5 font-medium text-[#59081c]">
                            {displayDate(item.dates)}
                          </p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
            {!!references.length && (
              <div>
                <BlockTitle color={NAVY}>References</BlockTitle>
                <div className="mt-2 space-y-2">
                  {references.map((item, index) => (
                    <article
                      key={`${clean(item?.fullName)}-${index}`}
                      className="flex gap-2.5 border-b border-[#eee8e9] py-2 last:border-0"
                    >
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#59081c] text-[8px] font-bold uppercase text-white">
                        {clean(item?.fullName)
                          .split(/\s+/)
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("") || "R"}
                      </span>
                      <div className="min-w-0 text-[9px] leading-[1.35]">
                        <p className="font-bold text-[#333333]">
                          {clean(item?.fullName) || "Reference"}
                        </p>
                        <p className="mt-0.5 text-[#666666]">
                          {[clean(item?.position), clean(item?.company)]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                        {[clean(item?.phone), clean(item?.email)].filter(
                          Boolean,
                        ).length > 0 && (
                          <p className="mt-1 break-all font-medium text-[#59081c]">
                            {[clean(item?.phone), clean(item?.email)]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}

function BlockTitle({
  children,
  color,
}: {
  children?: ReactNode;
  color?: string;
}) {
  return (
    <h2
      className="text-[15px] font-bold uppercase leading-none tracking-[0.045em]"
      style={{ color }}
    >
      {children}
    </h2>
  );
}

import {
  Award,
  CalendarDays,
  Languages as LanguagesIcon,
  Heart,
  Mail,
  MapPin,
  Phone,
  Star,
  UsersRound,
} from "lucide-react";
import type { ReactNode } from "react";

import {
  clean,
  cleanLabel,
  displayDate,
  unique,
  dutiesFor,
  tidy,
  uniqueTidy,
} from "./components/template-utils";
import type { CVTemplateProps } from "./components/template-utils";

const NAVY = "#0f2f7a";
const ORANGE = "#f36f21";
const TEXT = "#2f3440";
const MUTED = "#5f6673";

export default function Template84({ profile: cvData }: CVTemplateProps) {
  const name = clean(cvData.fullName);
  const position = tidy(cvData.current_position);
  const photo = cvData.profileImgUrl;
  const summary = unique([cvData.summary, cvData.objective]);
  const location = clean(cvData.location);
  const contacts = [
    { Icon: Phone, value: clean(cvData.phone) },
    { Icon: Mail, value: clean(cvData.email) },
    { Icon: MapPin, value: location },
  ].filter((item) => item.value);
  const skills = uniqueTidy([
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
  const languages = uniqueTidy(
    (cvData.languages || []).map((item) => item?.name),
  );
  const cultures = uniqueTidy(
    (cvData.cultures || []).map((item) => item?.name),
  );
  const strengths = uniqueTidy(
    (cvData.personalities || []).map((item) => item?.name),
  );
  const maritalStatus = tidy(cvData.marital_status);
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
  const personal = [
    { Icon: Star, label: "Strengths", value: strengths.join(", ") },
    { Icon: UsersRound, label: "Culture", value: cultures.join(", ") },
    { Icon: Heart, label: "Marital Status", value: maritalStatus },
  ].filter((item) => item.value);

  return (
    <div
      className="min-h-[1020px] w-full bg-white px-[11mm] py-[10mm] [font-family:'Manrope_Variable',sans-serif]"
      style={{
        color: TEXT,
        printColorAdjust: "exact",
        WebkitPrintColorAdjust: "exact",
      }}
    >
      <header
        className="flex items-center justify-between gap-6 border-b pb-[6mm]"
        style={{ borderColor: "#e4e7ec" }}
      >
        <div className="min-w-0 flex-1">
          <h1
            className="break-words text-[31px] font-extrabold leading-[1.05] tracking-[-0.02em]"
            style={{ color: NAVY }}
          >
            {name || "Curriculum Vitae"}
          </h1>
          {position && (
            <p
              className="mt-1.5 text-[13px] font-semibold leading-[1.3]"
              style={{ color: ORANGE }}
            >
              {position}
            </p>
          )}
          {!!contacts.length && (
            <ul
              className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[10px] font-medium"
              style={{ color: TEXT }}
            >
              {contacts.map((item) => (
                <li
                  key={item.value}
                  className="flex min-w-0 items-center gap-1.5"
                >
                  <span
                    className="grid h-[20px] w-[20px] shrink-0 place-items-center rounded-full"
                    style={{ backgroundColor: "#fff1e8", color: ORANGE }}
                  >
                    <item.Icon size={10} strokeWidth={2.3} />
                  </span>
                  <span className="break-all">{item.value}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        {photo && (
          <img
            src={photo}
            alt={`${name} profile`}
            className="h-[27mm] w-[27mm] shrink-0 rounded-full border-[3px] border-white object-cover object-top shadow-[0_0_0_2px_#0f2f7a]"
            onError={(event) => {
              event.currentTarget.hidden = true;
            }}
          />
        )}
      </header>

      <div className="mt-[6mm] grid grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] gap-x-[9mm]">
        <div className="min-w-0 space-y-[6mm]">
          {!!summary.length && (
            <Section title="Summary">
              <div className="space-y-1.5 text-[10px] leading-[1.5]">
                {summary.map((paragraph, index) => (
                  <p key={`${paragraph.slice(0, 24)}-${index}`}>{paragraph}</p>
                ))}
              </div>
            </Section>
          )}

          {!!experiences.length && (
            <Section title="Experience">
              <div className="divide-y divide-[#eceef2] [&>*]:py-3 [&>*:first-child]:pt-0 [&>*:last-child]:pb-0">
                {experiences.map((item, index) => {
                  const duties = dutiesFor(item?.responsibility);
                  const meta = [tidy(item?.level), tidy(item?.industry)]
                    .filter(Boolean)
                    .join(" · ");
                  return (
                    <article
                      key={`${clean(item?.position)}-${index}`}
                      className="break-inside-avoid"
                    >
                      <h3
                        className="text-[12.5px] font-bold leading-[1.3]"
                        style={{ color: NAVY }}
                      >
                        {tidy(item?.position) || tidy(item?.organization)}
                      </h3>
                      <div className="mt-0.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                        <p
                          className="text-[11px] font-semibold"
                          style={{ color: ORANGE }}
                        >
                          {tidy(item?.position) ? tidy(item?.organization) : ""}
                        </p>
                        <MetaRow
                          date={clean(item?.dates)}
                          place={tidy(item?.location)}
                        />
                      </div>
                      {meta && (
                        <p
                          className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.06em]"
                          style={{ color: "#8a909b" }}
                        >
                          {meta}
                        </p>
                      )}
                      {!!duties.length && (
                        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[9.5px] leading-[1.5] marker:text-[#f36f21]">
                          {duties.map((duty, dutyIndex) => (
                            <li key={`${duty}-${dutyIndex}`}>{duty}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  );
                })}
              </div>
            </Section>
          )}

          {!!references.length && (
            <Section title="Referees">
              <div className="grid grid-cols-2 gap-2.5">
                {references.map((item, index) => (
                  <article
                    key={`${clean(item?.fullName)}-${index}`}
                    className="min-w-0 break-inside-avoid rounded-[6px] border border-[#e4e7ec] px-3 py-2.5 text-[9px] leading-[1.5]"
                  >
                    <h3
                      className="text-[10.5px] font-bold"
                      style={{ color: NAVY }}
                    >
                      {tidy(item?.fullName)}
                    </h3>
                    {[tidy(item?.position), tidy(item?.company)].filter(Boolean)
                      .length > 0 && (
                      <p
                        className="mb-1 font-semibold"
                        style={{ color: ORANGE }}
                      >
                        {[tidy(item?.position), tidy(item?.company)]
                          .filter(Boolean)
                          .join(", ")}
                      </p>
                    )}
                    {clean(item?.phone) && (
                      <p
                        className="flex items-center gap-1.5"
                        style={{ color: MUTED }}
                      >
                        <Phone size={9} className="shrink-0" />
                        {clean(item.phone)}
                      </p>
                    )}
                    {clean(item?.email) && (
                      <p
                        className="flex min-w-0 items-center gap-1.5"
                        style={{ color: MUTED }}
                      >
                        <Mail size={9} className="shrink-0" />
                        <span className="break-all">{clean(item.email)}</span>
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </Section>
          )}
        </div>

        <div className="min-w-0 space-y-[6mm]">
          {!!skills.length && (
            <Section title="Skills">
              <ul className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-[5px] px-2.5 py-[4px] text-[9.5px] font-semibold leading-[1.3]"
                    style={{ backgroundColor: "#eef2fb", color: NAVY }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {!!awards.length && (
            <Section title="Key Achievements">
              <div className="space-y-3">
                {awards.map((item, index) => {
                  const award = tidy(cleanLabel(item?.award));
                  const detail = tidy(cleanLabel(item?.proficiency));
                  const org = tidy(cleanLabel(item?.organization));
                  const date = displayDate(item?.dates);
                  return (
                    <article
                      key={`${award || detail}-${index}`}
                      className="flex break-inside-avoid gap-3"
                    >
                      <span
                        className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full"
                        style={{ backgroundColor: "#fff1e8", color: ORANGE }}
                      >
                        <Award size={14} />
                      </span>
                      <div className="min-w-0">
                        <h3
                          className="text-[10.5px] font-bold leading-[1.4]"
                          style={{ color: NAVY }}
                        >
                          {detail || award}
                        </h3>
                        {[org, date].filter(Boolean).length > 0 && (
                          <p
                            className="mt-0.5 text-[9px]"
                            style={{ color: MUTED }}
                          >
                            {[org, date].filter(Boolean).join(" · ")}
                          </p>
                        )}
                        {award && detail && award !== detail && (
                          <span
                            className="mt-1 inline-block rounded-full px-2 py-[1px] text-[7.5px] font-bold uppercase tracking-[0.1em]"
                            style={{
                              backgroundColor: "#fff1e8",
                              color: ORANGE,
                            }}
                          >
                            {award}
                          </span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </Section>
          )}

          {!!education.length && (
            <Section title="Education">
              <div className="space-y-3">
                {education.map((item, index) => {
                  const title = tidy(item?.level) || tidy(item?.course);
                  const detail = [tidy(item?.course), tidy(item?.major)]
                    .filter(Boolean)
                    .join(" · ");
                  return (
                    <article
                      key={`${clean(item?.college)}-${index}`}
                      className="break-inside-avoid"
                    >
                      <h3
                        className="text-[11.5px] font-bold leading-[1.3]"
                        style={{ color: NAVY }}
                      >
                        {title}
                      </h3>
                      {tidy(item?.college) && (
                        <p
                          className="text-[10px] font-semibold leading-[1.35]"
                          style={{ color: ORANGE }}
                        >
                          {tidy(item.college)}
                        </p>
                      )}
                      {detail && detail !== title && (
                        <p className="mt-0.5 text-[9.5px] leading-[1.4]">
                          {detail}
                        </p>
                      )}
                      <MetaRow date={clean(item?.dates)} className="mt-0.5" />
                    </article>
                  );
                })}
              </div>
            </Section>
          )}

          {!!trainings.length && (
            <Section title="Training / Courses">
              <div className="space-y-2.5">
                {trainings.map((item, index) => (
                  <article
                    key={`${clean(item?.name)}-${index}`}
                    className="break-inside-avoid"
                  >
                    <h3
                      className="text-[10.5px] font-bold leading-[1.35]"
                      style={{ color: NAVY }}
                    >
                      {tidy(cleanLabel(item?.name))}
                    </h3>
                    {[
                      tidy(cleanLabel(item?.institution)),
                      displayDate(item?.dates),
                    ].filter(Boolean).length > 0 && (
                      <p
                        className="mt-0.5 text-[9px] font-medium leading-[1.4]"
                        style={{ color: ORANGE }}
                      >
                        {[
                          tidy(cleanLabel(item?.institution)),
                          displayDate(item?.dates),
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </Section>
          )}

          {!!languages.length && (
            <Section title="Languages">
              <ul className="flex flex-wrap gap-2">
                {languages.map((language) => (
                  <li
                    key={language}
                    className="flex items-center gap-2 rounded-full border border-[#e4e7ec] py-1 pl-1 pr-3.5 text-[10px] font-semibold"
                    style={{ color: NAVY }}
                  >
                    <span
                      className="grid h-[20px] w-[20px] place-items-center rounded-full text-white"
                      style={{ backgroundColor: NAVY }}
                    >
                      <LanguagesIcon size={10} />
                    </span>
                    {language}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {!!personal.length && (
            <Section title="Personal">
              <ul className="space-y-2">
                {personal.map((item) => (
                  <li key={item.label} className="flex items-center gap-2.5">
                    <span
                      className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full"
                      style={{ backgroundColor: "#fff1e8", color: ORANGE }}
                    >
                      <item.Icon size={12} />
                    </span>
                    <div className="min-w-0 text-[10px] leading-[1.3]">
                      <p
                        className="text-[8.5px] uppercase tracking-[0.08em]"
                        style={{ color: MUTED }}
                      >
                        {item.label}
                      </p>
                      <p className="font-semibold" style={{ color: NAVY }}>
                        {item.value}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section>
      <h2
        className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em]"
        style={{ color: NAVY }}
      >
        {title}
        <span
          aria-hidden="true"
          className="mt-1.5 block h-[2px]"
          style={{
            background: `linear-gradient(to right, ${ORANGE} 0 10mm, #e4e7ec 10mm)`,
          }}
        />
      </h2>
      {children}
    </section>
  );
}

function MetaRow({
  date,
  place,
  className = "",
}: {
  date?: string;
  place?: string;
  className?: string;
}) {
  if (!date && !place) return null;
  return (
    <p
      className={`${className} flex flex-wrap items-center gap-x-3 text-[9.5px]`}
      style={{ color: MUTED }}
    >
      {date && (
        <span className="flex items-center gap-1">
          <CalendarDays size={10} className="shrink-0" />
          {date}
        </span>
      )}
      {place && (
        <span className="flex items-center gap-1">
          <MapPin size={10} className="shrink-0" />
          {place}
        </span>
      )}
    </p>
  );
}

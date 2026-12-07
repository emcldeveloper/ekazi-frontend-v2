import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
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

const DARK = "#2a2c33";
const AMBER = "#f9ab00";
const AMBER_TEXT = "#a86f00";
const PANEL = "#efefef";

export default function Template82({ profile: cvData }: CVTemplateProps) {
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
    { label: "Languages", items: languages },
    { label: "Strengths", items: strengths },
    { label: "Culture", items: cultures },
    {
      label: "Marital Status",
      items: [tidy(cvData.marital_status)].filter(Boolean),
    },
  ].filter((group) => group.items.length);

  return (
    <div
      className="flex min-h-[1020px] w-full flex-col bg-white text-[#2a2c33] [font-family:'Montserrat_Variable',sans-serif]"
      style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
    >
      <header
        className={`grid min-h-[96mm] ${photo ? "grid-cols-[minmax(0,47%)_minmax(0,53%)]" : "grid-cols-1"}`}
      >
        <div
          className="flex flex-col justify-center px-[15mm] py-[12mm] text-white"
          style={{ backgroundColor: DARK }}
        >
          <h1 className="break-words text-[30px] font-bold leading-[1.08]">
            {name || "Curriculum Vitae"}
          </h1>
          <span
            aria-hidden="true"
            className="mt-3 block h-[2px] w-[10mm] bg-white"
          />
          {position && (
            <p
              className="mt-4 text-[11.5px] font-semibold uppercase leading-[1.35] tracking-[0.04em]"
              style={{ color: AMBER }}
            >
              {position}
            </p>
          )}
          {!!summary.length && (
            <div className="mt-3 space-y-1.5 text-[8.5px] leading-[1.6] text-white/85">
              {summary.map((paragraph, index) => (
                <p key={`${paragraph.slice(0, 24)}-${index}`}>{paragraph}</p>
              ))}
            </div>
          )}
          {!!contacts.length && (
            <div className="mt-5 space-y-2 text-[9px] font-medium">
              {contacts.map((item) => (
                <p
                  key={item.value}
                  className="flex min-w-0 items-center gap-2.5"
                  style={{ color: AMBER }}
                >
                  <span
                    className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full"
                    style={{ backgroundColor: "rgba(249,171,0,0.14)" }}
                  >
                    <item.Icon size={10} strokeWidth={2.2} />
                  </span>
                  <span className="min-w-0 break-all">{item.value}</span>
                </p>
              ))}
            </div>
          )}
        </div>
        {photo && (
          <div
            className="relative overflow-hidden"
            style={{ backgroundColor: AMBER }}
          >
            <img
              src={photo}
              alt={`${name} profile`}
              className="absolute inset-0 h-full w-full object-cover object-top"
              onError={(event) => {
                event.currentTarget.hidden = true;
              }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[18%]"
              style={{
                background: `linear-gradient(to top, ${AMBER}d9 0%, transparent 100%)`,
              }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-[2.5mm]"
              style={{ backgroundColor: AMBER }}
            />
          </div>
        )}
      </header>

      <main className="flex-1 space-y-[6mm] px-[15mm] py-[11mm]">
        {!!education.length && (
          <Section label="Education">
            {education.map((item, index) => {
              const title = tidy(item?.level) || tidy(item?.course);
              const detail = [tidy(item?.course), tidy(item?.major)]
                .filter(Boolean)
                .join(" · ");
              return (
                <Entry
                  key={`${clean(item?.college)}-${index}`}
                  title={title}
                  subtitle={tidy(item?.college)}
                  date={clean(item?.dates)}
                >
                  {detail && detail !== title && <p>{detail}</p>}
                </Entry>
              );
            })}
          </Section>
        )}

        {!!experiences.length && (
          <Section label="Experience">
            {experiences.map((item, index) => {
              const duties = dutiesFor(item?.responsibility);
              const meta = [tidy(item?.level), tidy(item?.industry)]
                .filter(Boolean)
                .join(" · ");
              const company = tidy(item?.position)
                ? [tidy(item?.organization), tidy(item?.location)]
                    .filter(Boolean)
                    .join(", ")
                : tidy(item?.location);
              return (
                <Entry
                  key={`${clean(item?.position)}-${index}`}
                  title={tidy(item?.position) || tidy(item?.organization)}
                  subtitle={company}
                  date={clean(item?.dates)}
                >
                  {meta && (
                    <p className="text-[8.5px] font-medium uppercase tracking-[0.06em] text-[#8b8d94]">
                      {meta}
                    </p>
                  )}
                  {!!duties.length && (
                    <ul className="mt-1 space-y-0.5">
                      {duties.map((duty, dutyIndex) => (
                        <li key={`${duty}-${dutyIndex}`} className="flex gap-2">
                          <span
                            className="mt-[5px] h-[4px] w-[4px] shrink-0"
                            style={{ backgroundColor: AMBER }}
                          />
                          <span>{duty}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Entry>
              );
            })}
          </Section>
        )}

        {!!skills.length && (
          <Section label="Skills">
            <ul className="columns-3 gap-x-6 text-[10px] font-medium leading-[1.35]">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="mb-2.5 flex break-inside-avoid gap-2"
                >
                  <span
                    className="mt-[4px] h-[5px] w-[5px] shrink-0"
                    style={{ backgroundColor: AMBER }}
                  />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {!!trainings.length && (
          <Section label="Training">
            {trainings.map((item, index) => (
              <Entry
                key={`${clean(item?.name)}-${index}`}
                title={tidy(cleanLabel(item?.name))}
                subtitle={tidy(cleanLabel(item?.institution))}
                date={displayDate(item?.dates)}
              />
            ))}
          </Section>
        )}

        {!!awards.length && (
          <Section label="Awards">
            {awards.map((item, index) => {
              const award = tidy(cleanLabel(item?.award));
              const detail = tidy(cleanLabel(item?.proficiency));
              const date = displayDate(item?.dates);
              const badge = award && detail && award !== detail ? award : "";
              return (
                <Entry
                  key={`${award || detail}-${index}`}
                  title={detail || award}
                  subtitle={tidy(cleanLabel(item?.organization))}
                  date={date || badge}
                  plainDate={!date && !!badge}
                />
              );
            })}
          </Section>
        )}

        {!!personal.length && (
          <Section label="Personal">
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {personal.map((group) => (
                <div key={group.label}>
                  <p className="text-[9px] font-bold uppercase tracking-[0.08em]">
                    {group.label}
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {group.items.map((value) => (
                      <span
                        key={value}
                        className="bg-white px-2.5 py-[3px] text-[9px] font-medium shadow-[inset_0_-2px_0_#f9ab00]"
                      >
                        {value}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {!!references.length && (
          <Section label="Referees">
            <div className="grid grid-cols-3 gap-3">
              {references.map((item, index) => (
                <article
                  key={`${clean(item?.fullName)}-${index}`}
                  className="min-w-0 break-inside-avoid border-l-[3px] bg-white px-3 py-2.5 text-[9px] leading-[1.5] text-[#55575e]"
                  style={{ borderColor: AMBER }}
                >
                  <h3 className="text-[10px] font-bold text-[#2a2c33]">
                    {tidy(item?.fullName)}
                  </h3>
                  {[tidy(item?.position), tidy(item?.company)].filter(Boolean)
                    .length > 0 && (
                    <p className="font-medium">
                      {[tidy(item?.position), tidy(item?.company)]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  )}
                  {clean(item?.phone) && (
                    <p className="mt-1 flex items-center gap-1.5">
                      <Phone
                        size={9}
                        className="shrink-0"
                        style={{ color: AMBER }}
                      />
                      {clean(item.phone)}
                    </p>
                  )}
                  {clean(item?.email) && (
                    <p className="flex min-w-0 items-center gap-1.5">
                      <Mail
                        size={9}
                        className="shrink-0"
                        style={{ color: AMBER }}
                      />
                      <span className="break-all">{clean(item.email)}</span>
                    </p>
                  )}
                </article>
              ))}
            </div>
          </Section>
        )}
      </main>
    </div>
  );
}

function Section({ label, children }: { label: string; children?: ReactNode }) {
  return (
    <section className="grid grid-cols-[11mm_minmax(0,1fr)_1px] gap-x-[7mm]">
      <div
        className="relative flex min-h-[38mm] items-center justify-center py-4 text-white"
        style={{ backgroundColor: DARK }}
      >
        <h2 className="rotate-180 whitespace-nowrap text-[12.5px] font-medium uppercase tracking-[0.12em] [writing-mode:vertical-rl]">
          {label}
        </h2>
      </div>
      <div
        className="min-w-0 px-[8mm] py-[7mm]"
        style={{ backgroundColor: PANEL }}
      >
        <div className="divide-y divide-[#dcdcdc] [&>*]:py-3.5 [&>*:first-child]:pt-0 [&>*:last-child]:pb-0">
          {children}
        </div>
      </div>
      <span
        aria-hidden="true"
        className="w-px"
        style={{ backgroundColor: DARK }}
      />
    </section>
  );
}

function Entry({
  title,
  subtitle,
  date,
  plainDate = false,
  children,
}: {
  title: string;
  subtitle?: string;
  date?: string;
  plainDate?: boolean;
  children?: ReactNode;
}) {
  const longTitle = (title || "").length > 40;
  return (
    <article className="break-inside-avoid">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3
            className={`text-[10.5px] font-bold leading-[1.35] ${longTitle ? "" : "uppercase tracking-[0.03em]"}`}
          >
            {title}
          </h3>
          {subtitle && (
            <p
              className="mt-0.5 text-[9.5px] font-semibold leading-[1.35]"
              style={{ color: AMBER_TEXT }}
            >
              {subtitle}
            </p>
          )}
        </div>
        {date && (
          <p
            className={`mt-[1px] flex shrink-0 items-center gap-1 whitespace-nowrap px-2 py-[3px] text-[8.5px] font-semibold ${plainDate ? "uppercase tracking-[0.08em] text-white" : "bg-white"}`}
            style={plainDate ? { backgroundColor: DARK } : undefined}
          >
            {!plainDate && <CalendarDays size={9} style={{ color: AMBER }} />}
            {date}
          </p>
        )}
      </div>
      {children && (
        <div className="mt-1.5 text-[9px] leading-[1.55] text-[#55575e]">
          {children}
        </div>
      )}
    </article>
  );
}

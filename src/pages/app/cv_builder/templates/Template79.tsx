import { Mail, MapPin, Phone } from "lucide-react";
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

const INK = "#262626";
const SERIF = "[font-family:'Cinzel_Variable',serif]";

export default function Template79({ profile: cvData }: CVTemplateProps) {
  const name = clean(cvData.fullName);
  const position = tidy(cvData.current_position);
  const photo = cvData.profileImgUrl;
  const summary = unique([cvData.summary, cvData.objective]);
  const location = clean(cvData.location);
  const contacts = [
    { Icon: Phone, label: "Phone", value: clean(cvData.phone) },
    { Icon: Mail, label: "Email", value: clean(cvData.email) },
  ].filter((item) => item.value);
  const footerItems = [{ Icon: MapPin, value: location }].filter(
    (item) => item.value,
  );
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
      className="flex min-h-[1020px] w-full flex-col bg-white text-[#2b2b2b] [font-family:'Inter_Variable',sans-serif]"
      style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
    >
      <div className="flex-1 px-[15mm] pb-[10mm] pt-[13mm]">
        <header>
          <h1
            className={`${SERIF} break-words text-[34px] font-semibold leading-[1.05] tracking-[0.01em]`}
            style={{ color: INK }}
          >
            {name || "Curriculum Vitae"}
          </h1>
          <div className="mt-1.5 flex items-end gap-x-[5mm]">
            {position && (
              <p className="max-w-[60%] text-[13px] font-light leading-[1.3] text-[#3a3a3a]">
                {position}
              </p>
            )}
            <span
              aria-hidden="true"
              className="mb-[5px] h-px min-w-[30mm] flex-1"
              style={{ backgroundColor: INK }}
            />
          </div>
          {!!contacts.length && (
            <div className="ml-[50mm] mt-3 flex flex-wrap justify-end gap-x-[11mm] gap-y-2">
              {contacts.map((item) => (
                <div
                  key={item.label}
                  className="flex min-w-0 items-center gap-2"
                >
                  <item.Icon
                    size={17}
                    strokeWidth={2}
                    className="shrink-0"
                    style={{ color: INK }}
                  />
                  <div className="min-w-0 leading-[1.2]">
                    <p
                      className={`${SERIF} text-[10.5px] font-semibold`}
                      style={{ color: INK }}
                    >
                      {item.label}
                    </p>
                    <p className="break-all text-[9.5px] text-[#444]">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </header>

        {(photo || summary.length > 0) && (
          <div className="ml-[50mm] mt-[9mm] grid grid-cols-[24mm_minmax(0,1fr)] items-start gap-[6mm]">
            {photo ? (
              <img
                src={photo}
                alt={`${name} profile`}
                className="h-[24mm] w-[24mm] rounded-full bg-[#eee] object-cover object-top ring-1 ring-[#262626] ring-offset-[3px]"
                onError={(event) => {
                  event.currentTarget.hidden = true;
                }}
              />
            ) : (
              <span />
            )}
            {!!summary.length && (
              <div>
                <h2
                  className={`${SERIF} text-[13px] font-semibold`}
                  style={{ color: INK }}
                >
                  Profile
                </h2>
                <div className="mt-2 space-y-1.5 text-[9.5px] leading-[1.5] text-[#6b6b6b]">
                  {summary.map((paragraph, index) => (
                    <p key={`${paragraph.slice(0, 24)}-${index}`}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {!!experiences.length && (
          <Section title="Work Experience">
            {experiences.map((item, index) => {
              const duties = dutiesFor(item?.responsibility);
              const meta = [tidy(item?.level), tidy(item?.industry)]
                .filter(Boolean)
                .join(" · ");
              return (
                <Entry
                  key={`${clean(item?.position)}-${index}`}
                  date={clean(item?.dates)}
                  side={[tidy(item?.organization), tidy(item?.location)]}
                  title={tidy(item?.position) || tidy(item?.organization)}
                >
                  {meta && (
                    <p className="text-[9px] font-medium uppercase tracking-[0.06em] text-[#8a8a8a]">
                      {meta}
                    </p>
                  )}
                  {!!duties.length && (
                    <ul className="mt-1 space-y-0.5">
                      {duties.map((duty, dutyIndex) => (
                        <li
                          key={`${duty}-${dutyIndex}`}
                          className="flex gap-1.5"
                        >
                          <span className="mt-[6px] h-[3px] w-[3px] shrink-0 rounded-full bg-[#8a8a8a]" />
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

        {!!education.length && (
          <Section title="Education">
            {education.map((item, index) => {
              const title = tidy(item?.level) || tidy(item?.course);
              const detail = [tidy(item?.course), tidy(item?.major)]
                .filter(Boolean)
                .join(" · ");
              return (
                <Entry
                  key={`${clean(item?.college)}-${index}`}
                  date={clean(item?.dates)}
                  side={[tidy(item?.college)]}
                  title={title}
                >
                  {detail && detail !== title && <p>{detail}</p>}
                </Entry>
              );
            })}
          </Section>
        )}

        {!!trainings.length && (
          <Section title="Training">
            {trainings.map((item, index) => (
              <Entry
                key={`${clean(item?.name)}-${index}`}
                date={displayDate(item?.dates)}
                side={[tidy(cleanLabel(item?.institution))]}
                title={tidy(cleanLabel(item?.name))}
              />
            ))}
          </Section>
        )}

        {!!awards.length && (
          <Section title="Awards">
            {awards.map((item, index) => {
              const award = tidy(cleanLabel(item?.award));
              const detail = tidy(cleanLabel(item?.proficiency));
              return (
                <Entry
                  key={`${award || detail}-${index}`}
                  date={displayDate(item?.dates)}
                  side={[tidy(cleanLabel(item?.organization))]}
                  title={detail || award}
                >
                  {award && detail && award !== detail && (
                    <span
                      className={`${SERIF} inline-block border px-2 py-[1px] text-[8.5px] font-semibold`}
                      style={{ borderColor: INK, color: INK }}
                    >
                      {award}
                    </span>
                  )}
                </Entry>
              );
            })}
          </Section>
        )}

        {!!skills.length && (
          <Section title="Skills">
            <ul className="columns-3 gap-x-5 text-[9.5px] leading-[1.4] text-[#555]">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="mb-1.5 flex break-inside-avoid gap-1.5"
                >
                  <span
                    className="mt-[6px] h-[3px] w-[3px] shrink-0 rounded-full"
                    style={{ backgroundColor: INK }}
                  />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {!!personal.length && (
          <Section title="Personal">
            <div className="space-y-2">
              {personal.map((group) => (
                <div
                  key={group.label}
                  className="grid grid-cols-[30mm_minmax(0,1fr)] gap-x-[6mm] text-[9.5px] leading-[1.45]"
                >
                  <p
                    className={`${SERIF} pt-[2px] text-[10.5px] font-semibold`}
                    style={{ color: INK }}
                  >
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((value) => (
                      <span
                        key={value}
                        className="rounded-full border border-[#cfcfcf] px-2.5 py-[2px] text-[9px] text-[#555]"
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
          <Section title="References">
            <div className="grid grid-cols-3 gap-x-4 gap-y-4">
              {references.map((item, index) => (
                <article
                  key={`${clean(item?.fullName)}-${index}`}
                  className="min-w-0 break-inside-avoid border-l border-[#262626] pl-3 text-[9px] leading-[1.45]"
                >
                  <h3
                    className={`${SERIF} text-[11px] font-semibold`}
                    style={{ color: INK }}
                  >
                    {tidy(item?.fullName)}
                  </h3>
                  {[tidy(item?.position), tidy(item?.company)].filter(Boolean)
                    .length > 0 && (
                    <p className="font-medium text-[#555]">
                      {[tidy(item?.position), tidy(item?.company)]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  )}
                  {clean(item?.phone) && (
                    <p className="mt-1 flex items-center gap-1.5 text-[#6b6b6b]">
                      <Phone size={9} className="shrink-0" />
                      {clean(item.phone)}
                    </p>
                  )}
                  {clean(item?.email) && (
                    <p className="flex min-w-0 items-center gap-1.5 text-[#6b6b6b]">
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

      <footer
        className="flex min-h-[15mm] shrink-0 flex-wrap items-center justify-center gap-x-6 gap-y-1 px-[15mm] py-3 text-[9px] font-medium uppercase tracking-[0.1em] text-white"
        style={{ backgroundColor: INK }}
      >
        {footerItems.map((item, index) => (
          <span key={item.value} className="flex items-center gap-x-6">
            {index > 0 && (
              <span aria-hidden="true" className="h-3 w-px bg-white/35" />
            )}
            <span className="flex items-center gap-2">
              <item.Icon size={12} className="shrink-0 text-white/80" />
              {item.value}
            </span>
          </span>
        ))}
      </footer>
    </div>
  );
}

function Section({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="mt-[8mm] grid grid-cols-[44mm_minmax(0,1fr)] gap-x-[6mm]">
      <div>
        <h2
          className={`${SERIF} pt-[1px] text-[15px] font-semibold leading-[1.25]`}
          style={{ color: INK }}
        >
          {title}
        </h2>
        <span
          aria-hidden="true"
          className="mt-2 block h-[2px] w-[9mm]"
          style={{ backgroundColor: INK }}
        />
      </div>
      <div className="min-w-0 border-t pt-4" style={{ borderColor: INK }}>
        <div className="divide-y divide-dashed divide-[#dcdcdc] [&>*]:py-3.5 [&>*:first-child]:pt-0 [&>*:last-child]:pb-0">
          {children}
        </div>
      </div>
    </section>
  );
}

function Entry({
  date,
  side = [],
  title,
  children,
}: {
  date?: string;
  side?: string[];
  title: string;
  children?: ReactNode;
}) {
  const sideLines = side.filter(Boolean);
  return (
    <article className="grid break-inside-avoid grid-cols-[30mm_minmax(0,1fr)] gap-x-[6mm]">
      <div className="min-w-0">
        {date && (
          <p
            className={`${SERIF} text-[11px] leading-[1.3]`}
            style={{ color: INK }}
          >
            {date}
          </p>
        )}
        {sideLines.map((line, index) => (
          <p
            key={`${line}-${index}`}
            className="mt-1 text-[9px] font-medium leading-[1.35] text-[#6b6b6b]"
          >
            {line}
          </p>
        ))}
      </div>
      <div className="min-w-0">
        {title && (
          <h3
            className={
              title.length > 45
                ? "text-[10.5px] font-semibold leading-[1.4]"
                : `${SERIF} text-[12px] font-semibold leading-[1.3]`
            }
            style={{ color: INK }}
          >
            {title}
          </h3>
        )}
        {children && (
          <div className="mt-1 text-[9.5px] leading-[1.5] text-[#6b6b6b]">
            {children}
          </div>
        )}
      </div>
    </article>
  );
}

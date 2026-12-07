import {
  Award,
  BookOpenCheck,
  CalendarDays,
  Check,
  Heart,
  Languages,
  Mail,
  MapPin,
  Phone,
  Star,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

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

const NAVY = "#1d3557";
const TEAL = "#2a9d8f";
const TEAL_TEXT = "#1f7a6f";
const SOFT = "#f3f6fa";

export default function Template81({ profile: cvData }: CVTemplateProps) {
  const name = clean(cvData.fullName);
  const position = tidy(cvData.current_position);
  const photo = cvData.profileImgUrl;
  const summary = unique([cvData.summary, cvData.objective]);
  const location = clean(cvData.location);
  const contacts = [
    { Icon: Phone, label: "Phone", value: clean(cvData.phone) },
    { Icon: Mail, label: "Email", value: clean(cvData.email) },
    { Icon: MapPin, label: "Location", value: location },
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

  const sections = [
    summary.length && {
      key: "profile",
      title: "Profile",
      body: (
        <div className="space-y-1.5 text-[9.5px] leading-[1.7] text-[#4a5568]">
          {summary.map((paragraph, index) => (
            <p key={`${paragraph.slice(0, 24)}-${index}`}>{paragraph}</p>
          ))}
        </div>
      ),
    },
    experiences.length && {
      key: "experience",
      title: "Work Experience",
      body: (
        <div className="space-y-3">
          {experiences.map((item, index) => {
            const duties = dutiesFor(item?.responsibility);
            const company = tidy(item?.position)
              ? [tidy(item?.organization), tidy(item?.location)]
                  .filter(Boolean)
                  .join(", ")
              : tidy(item?.location);
            const meta = [tidy(item?.level), tidy(item?.industry)]
              .filter(Boolean)
              .join(" · ");
            return (
              <article
                key={`${clean(item?.position)}-${index}`}
                className="break-inside-avoid rounded-[4px] px-4 py-3.5"
                style={{ backgroundColor: SOFT }}
              >
                <EntryHead
                  date={clean(item?.dates)}
                  title={tidy(item?.position) || tidy(item?.organization)}
                  subtitle={company}
                  meta={meta}
                />
                {!!duties.length && (
                  <ul className="mt-2 space-y-1 text-[9px] leading-[1.5] text-[#4a5568]">
                    {duties.map((duty, dutyIndex) => (
                      <li key={`${duty}-${dutyIndex}`} className="flex gap-2">
                        <Check
                          size={10}
                          strokeWidth={3}
                          className="mt-[2px] shrink-0"
                          style={{ color: TEAL }}
                        />
                        <span>{duty}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      ),
    },
    education.length && {
      key: "education",
      title: "Education",
      body: (
        <div className="divide-y divide-[#e3e8ef]">
          {education.map((item, index) => {
            const title = tidy(item?.level) || tidy(item?.course);
            const detail = [tidy(item?.course), tidy(item?.major)]
              .filter(Boolean)
              .join(" · ");
            return (
              <article
                key={`${clean(item?.college)}-${index}`}
                className="break-inside-avoid py-3 first:pt-0 last:pb-0"
              >
                <EntryHead
                  date={clean(item?.dates)}
                  title={title}
                  subtitle={tidy(item?.college)}
                />
                {detail && detail !== title && (
                  <p className="mt-1 text-[9px] leading-[1.5] text-[#4a5568]">
                    {detail}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      ),
    },
    skills.length && {
      key: "skills",
      title: "Skills",
      body: (
        <ul className="flex flex-wrap gap-1.5">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border px-3 py-[4px] text-[9px] font-medium leading-[1.3]"
              style={{
                borderColor: `${TEAL}66`,
                color: NAVY,
                backgroundColor: `${TEAL}0f`,
              }}
            >
              {skill}
            </li>
          ))}
        </ul>
      ),
    },
    languages.length && {
      key: "languages",
      title: "Languages",
      body: (
        <ul className="flex flex-wrap gap-2">
          {languages.map((language) => (
            <li
              key={language}
              className="flex items-center gap-2 rounded-full py-1 pl-1 pr-4 text-[10px] font-semibold text-white"
              style={{ backgroundColor: NAVY }}
            >
              <span
                className="grid h-[20px] w-[20px] place-items-center rounded-full"
                style={{ backgroundColor: TEAL }}
              >
                <Languages size={11} />
              </span>
              {language}
            </li>
          ))}
        </ul>
      ),
    },
    trainings.length && {
      key: "training",
      title: "Training",
      body: (
        <div className="space-y-2">
          {trainings.map((item, index) => (
            <ListRow
              key={`${clean(item?.name)}-${index}`}
              icon={BookOpenCheck}
              title={tidy(cleanLabel(item?.name))}
              subtitle={tidy(cleanLabel(item?.institution))}
              date={displayDate(item?.dates)}
            />
          ))}
        </div>
      ),
    },
    awards.length && {
      key: "awards",
      title: "Awards",
      body: (
        <div className="space-y-2">
          {awards.map((item, index) => {
            const award = tidy(cleanLabel(item?.award));
            const detail = tidy(cleanLabel(item?.proficiency));
            return (
              <ListRow
                key={`${award || detail}-${index}`}
                icon={Award}
                title={detail || award}
                subtitle={tidy(cleanLabel(item?.organization))}
                date={displayDate(item?.dates)}
                badge={award && detail && award !== detail ? award : ""}
              />
            );
          })}
        </div>
      ),
    },
    personal.length && {
      key: "personal",
      title: "Personal",
      body: (
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {personal.map((item) => (
            <div key={item.label} className="flex items-center gap-2.5">
              <span
                className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full"
                style={{ backgroundColor: `${TEAL}1a`, color: TEAL_TEXT }}
              >
                <item.Icon size={12} />
              </span>
              <div>
                <p className="text-[7.5px] font-bold uppercase tracking-[0.14em] text-[#8a94a6]">
                  {item.label}
                </p>
                <p
                  className="text-[10px] font-semibold"
                  style={{ color: NAVY }}
                >
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    references.length && {
      key: "referees",
      title: "Referees",
      body: (
        <div className="grid grid-cols-3 gap-2.5">
          {references.map((item, index) => (
            <article
              key={`${clean(item?.fullName)}-${index}`}
              className="min-w-0 break-inside-avoid rounded-[4px] px-3 py-3 text-[8.5px] leading-[1.55] text-[#4a5568]"
              style={{ backgroundColor: SOFT }}
            >
              <h3 className="text-[10px] font-bold" style={{ color: NAVY }}>
                {tidy(item?.fullName)}
              </h3>
              {[tidy(item?.position), tidy(item?.company)].filter(Boolean)
                .length > 0 && (
                <p className="font-semibold" style={{ color: TEAL_TEXT }}>
                  {[tidy(item?.position), tidy(item?.company)]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              )}
              {clean(item?.phone) && (
                <p className="mt-1.5 flex items-center gap-1.5">
                  <Phone
                    size={9}
                    className="shrink-0"
                    style={{ color: TEAL }}
                  />
                  {clean(item.phone)}
                </p>
              )}
              {clean(item?.email) && (
                <p className="flex min-w-0 items-center gap-1.5">
                  <Mail size={9} className="shrink-0" style={{ color: TEAL }} />
                  <span className="break-all">{clean(item.email)}</span>
                </p>
              )}
            </article>
          ))}
        </div>
      ),
    },
  ].filter((section) => section !== 0);

  return (
    <div
      className="flex min-h-[1020px] w-full flex-col bg-white [font-family:'Plus_Jakarta_Sans_Variable',sans-serif]"
      style={{
        color: NAVY,
        printColorAdjust: "exact",
        WebkitPrintColorAdjust: "exact",
      }}
    >
      <header
        className="relative px-[14mm] pt-[12mm] text-center text-white"
        style={{
          backgroundColor: NAVY,
          paddingBottom: photo ? "24mm" : "10mm",
        }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[1.5mm]"
          style={{ backgroundColor: TEAL }}
        />
        <p className="text-[8.5px] font-semibold uppercase tracking-[0.32em] text-white/60">
          Curriculum Vitae
        </p>
        <h1 className="mt-2 break-words text-[30px] font-extrabold leading-[1.1] tracking-[-0.01em]">
          {name || "Curriculum Vitae"}
        </h1>
        {position && (
          <p
            className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: "#8fd8cf" }}
          >
            {position}
          </p>
        )}
      </header>

      {photo && (
        <div className="relative z-10 -mt-[19mm] flex justify-center">
          <img
            src={photo}
            alt={`${name} profile`}
            className="h-[36mm] w-[36mm] rounded-full border-[5px] border-white object-cover object-top shadow-[0_6px_18px_rgba(15,30,60,0.25)]"
            onError={(event) => {
              event.currentTarget.hidden = true;
            }}
          />
        </div>
      )}

      {!!contacts.length && (
        <ul
          className="mx-[14mm] mt-5 flex flex-wrap justify-center gap-x-8 gap-y-2 border-b pb-5"
          style={{ borderColor: "#e3e8ef" }}
        >
          {contacts.map((item) => (
            <li
              key={item.label}
              className="flex min-w-0 items-center gap-2 text-[9.5px] font-medium"
            >
              <span
                className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full text-white"
                style={{ backgroundColor: TEAL }}
              >
                <item.Icon size={11} strokeWidth={2.3} />
              </span>
              <span className="break-all">{item.value}</span>
            </li>
          ))}
        </ul>
      )}

      <main className="flex-1 space-y-[7mm] px-[14mm] pb-[10mm] pt-[7mm]">
        {sections.map((section, index) => (
          <section key={section.key}>
            <h2 className="mb-3 flex items-baseline gap-3">
              <span
                className="text-[18px] font-extrabold leading-none"
                style={{ color: TEAL }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[12.5px] font-bold uppercase tracking-[0.16em]">
                {section.title}
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 self-center"
                style={{ backgroundColor: "#dfe5ee" }}
              />
            </h2>
            {section.body}
          </section>
        ))}
      </main>

      <footer
        aria-hidden="true"
        className="h-[5mm] shrink-0"
        style={{
          background: `linear-gradient(to right, ${NAVY} 0 75%, ${TEAL} 75%)`,
        }}
      />
    </div>
  );
}

function EntryHead({
  date,
  title,
  subtitle,
  meta,
}: {
  date?: string;
  title: string;
  subtitle?: string;
  meta?: string;
}) {
  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[11px] font-bold leading-[1.35]">{title}</h3>
          {subtitle && (
            <p
              className="text-[9.5px] font-semibold leading-[1.4]"
              style={{ color: TEAL_TEXT }}
            >
              {subtitle}
            </p>
          )}
        </div>
        {date && (
          <p className="flex shrink-0 items-center gap-1 whitespace-nowrap pt-[2px] text-[8.5px] font-semibold text-[#64748b]">
            <CalendarDays size={10} style={{ color: TEAL }} />
            {date}
          </p>
        )}
      </div>
      {meta && (
        <p className="mt-0.5 text-[8px] font-semibold uppercase tracking-[0.08em] text-[#8a94a6]">
          {meta}
        </p>
      )}
    </div>
  );
}

function ListRow({
  icon: Icon,
  title,
  subtitle,
  date,
  badge,
}: {
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
  date?: string;
  badge?: string;
}) {
  return (
    <article
      className="flex break-inside-avoid items-start gap-3 rounded-[4px] border px-3 py-2.5"
      style={{ borderColor: "#e3e8ef" }}
    >
      {Icon && (
        <span
          className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full text-white"
          style={{ backgroundColor: NAVY }}
        >
          <Icon size={12} />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[10px] font-bold leading-[1.4]">{title}</h3>
          {date && (
            <p className="flex shrink-0 items-center gap-1 whitespace-nowrap text-[8.5px] font-semibold text-[#64748b]">
              <CalendarDays size={10} style={{ color: TEAL }} />
              {date}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {subtitle && (
            <p
              className="text-[9px] font-semibold"
              style={{ color: TEAL_TEXT }}
            >
              {subtitle}
            </p>
          )}
          {badge && (
            <span
              className="rounded-full px-2 py-[1px] text-[7.5px] font-bold uppercase tracking-[0.1em] text-white"
              style={{ backgroundColor: TEAL }}
            >
              {badge}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

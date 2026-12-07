import {
  Award,
  BookOpenCheck,
  BriefcaseBusiness,
  CalendarDays,
  CircleCheck,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserRound,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import {
  clean,
  cleanLabel,
  displayDate,
  unique,
  dutiesFor,
  tidy,
  uniqueTidy,
  initials,
} from "./components/template-utils";
import type { CVTemplateProps } from "./components/template-utils";

const SLATE = "#1e293b";
const GOLD = "#b08d57";
const GOLD_TEXT = "#8a6a3a";
const MUTED = "#5b6474";
const RULE = "#e5e7eb";
const HEADING = "[font-family:'Red_Hat_Display_Variable',sans-serif]";

export default function Template83({ profile: cvData }: CVTemplateProps) {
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
    { label: "Languages", value: languages.join(", ") },
    { label: "Strengths", value: strengths.join(", ") },
    { label: "Culture", value: cultures.join(", ") },
    { label: "Marital Status", value: tidy(cvData.marital_status) },
  ].filter((item) => item.value);

  return (
    <div
      className="flex min-h-[1020px] w-full flex-col bg-white [font-family:'Plus_Jakarta_Sans_Variable',sans-serif]"
      style={{
        color: SLATE,
        printColorAdjust: "exact",
        WebkitPrintColorAdjust: "exact",
      }}
    >
      <span
        aria-hidden="true"
        className="block h-[2mm] shrink-0"
        style={{
          background: `linear-gradient(to right, ${SLATE} 0 82%, ${GOLD} 82%)`,
        }}
      />

      <header
        className="flex items-center gap-[7mm] border-b px-[15mm] pb-[8mm] pt-[11mm]"
        style={{ borderColor: RULE }}
      >
        {photo ? (
          <img
            src={photo}
            alt={`${name} profile`}
            className="h-[34mm] w-[30mm] shrink-0 rounded-[6px] object-cover object-top shadow-[0_0_0_1px_#e5e7eb,6px_6px_0_0_#b08d57]"
            onError={(event) => {
              event.currentTarget.hidden = true;
            }}
          />
        ) : (
          <div
            className={`${HEADING} grid h-[30mm] w-[30mm] shrink-0 place-items-center rounded-[6px] text-[26px] font-bold text-white`}
            style={{ backgroundColor: SLATE }}
          >
            {initials(name)}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h1
            className={`${HEADING} break-words text-[30px] font-extrabold leading-[1.05] tracking-[-0.01em]`}
          >
            {name || "Curriculum Vitae"}
          </h1>
          {position && (
            <p
              className="mt-1.5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em]"
              style={{ color: GOLD_TEXT }}
            >
              <span
                aria-hidden="true"
                className="h-[2px] w-[8mm]"
                style={{ backgroundColor: GOLD }}
              />
              {position}
            </p>
          )}
          {!!contacts.length && (
            <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2">
              {contacts.map((item) => (
                <li
                  key={item.label}
                  className="flex min-w-0 items-center gap-2 text-[9.5px]"
                >
                  <span
                    className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-[5px]"
                    style={{ backgroundColor: "#f1f5f9", color: SLATE }}
                  >
                    <item.Icon size={11} strokeWidth={2.2} />
                  </span>
                  <span className="min-w-0 break-all font-medium">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      <main className="flex-1 space-y-[6.5mm] px-[15mm] pb-[10mm] pt-[7mm]">
        {!!summary.length && (
          <Section icon={UserRound} title="Professional Summary">
            <div
              className="space-y-1.5 border-l-[3px] bg-[#f8fafc] px-4 py-3 text-[9.5px] leading-[1.7]"
              style={{ borderColor: GOLD, color: MUTED }}
            >
              {summary.map((paragraph, index) => (
                <p key={`${paragraph.slice(0, 24)}-${index}`}>{paragraph}</p>
              ))}
            </div>
          </Section>
        )}

        {!!experiences.length && (
          <Section icon={BriefcaseBusiness} title="Work Experience">
            <div className="divide-y" style={{ borderColor: RULE }}>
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
                    className="break-inside-avoid py-3.5 first:pt-0 last:pb-0"
                    style={{ borderColor: RULE }}
                  >
                    <EntryHead
                      title={tidy(item?.position) || tidy(item?.organization)}
                      subtitle={company}
                      date={clean(item?.dates)}
                      meta={meta}
                    />
                    {!!duties.length && (
                      <ul
                        className="mt-2 space-y-1 text-[9px] leading-[1.55]"
                        style={{ color: MUTED }}
                      >
                        {duties.map((duty, dutyIndex) => (
                          <li
                            key={`${duty}-${dutyIndex}`}
                            className="flex gap-2"
                          >
                            <span
                              className="mt-[6px] h-[4px] w-[4px] shrink-0 rounded-full"
                              style={{ backgroundColor: GOLD }}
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
          </Section>
        )}

        {!!education.length && (
          <Section icon={GraduationCap} title="Education">
            <div className="divide-y" style={{ borderColor: RULE }}>
              {education.map((item, index) => {
                const title = tidy(item?.level) || tidy(item?.course);
                const detail = [tidy(item?.course), tidy(item?.major)]
                  .filter(Boolean)
                  .join(" · ");
                return (
                  <article
                    key={`${clean(item?.college)}-${index}`}
                    className="break-inside-avoid py-3 first:pt-0 last:pb-0"
                    style={{ borderColor: RULE }}
                  >
                    <EntryHead
                      title={title}
                      subtitle={tidy(item?.college)}
                      date={clean(item?.dates)}
                    />
                    {detail && detail !== title && (
                      <p
                        className="mt-1 text-[9px] leading-[1.55]"
                        style={{ color: MUTED }}
                      >
                        {detail}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </Section>
        )}

        {!!skills.length && (
          <Section icon={Sparkles} title="Core Skills">
            <ul className="grid grid-cols-3 gap-x-5 gap-y-2 text-[9.5px] font-medium leading-[1.35]">
              {skills.map((skill) => (
                <li key={skill} className="flex gap-1.5">
                  <CircleCheck
                    size={11}
                    className="mt-[1px] shrink-0"
                    style={{ color: GOLD }}
                  />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {!!trainings.length && (
          <Section icon={BookOpenCheck} title="Training & Certifications">
            <div className="space-y-2.5">
              {trainings.map((item, index) => (
                <EntryHead
                  key={`${clean(item?.name)}-${index}`}
                  title={tidy(cleanLabel(item?.name))}
                  subtitle={tidy(cleanLabel(item?.institution))}
                  date={displayDate(item?.dates)}
                  small
                />
              ))}
            </div>
          </Section>
        )}

        {!!awards.length && (
          <Section icon={Award} title="Awards">
            <div className="space-y-2.5">
              {awards.map((item, index) => {
                const award = tidy(cleanLabel(item?.award));
                const detail = tidy(cleanLabel(item?.proficiency));
                return (
                  <EntryHead
                    key={`${award || detail}-${index}`}
                    title={detail || award}
                    subtitle={tidy(cleanLabel(item?.organization))}
                    date={displayDate(item?.dates)}
                    badge={award && detail && award !== detail ? award : ""}
                    small
                  />
                );
              })}
            </div>
          </Section>
        )}

        {!!personal.length && (
          <Section icon={UserRound} title="Personal Details">
            <dl
              className="grid grid-cols-4 overflow-hidden rounded-[6px] border"
              style={{ borderColor: RULE }}
            >
              {personal.map((item, index) => (
                <div
                  key={item.label}
                  className={`px-3 py-2.5 ${index > 0 ? "border-l" : ""}`}
                  style={{ borderColor: RULE }}
                >
                  <dt
                    className="text-[7.5px] font-bold uppercase tracking-[0.14em]"
                    style={{ color: GOLD_TEXT }}
                  >
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-[10px] font-semibold">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Section>
        )}

        {!!references.length && (
          <Section icon={UsersRound} title="Referees">
            <div className="grid grid-cols-3 gap-3">
              {references.map((item, index) => (
                <article
                  key={`${clean(item?.fullName)}-${index}`}
                  className="min-w-0 break-inside-avoid rounded-[6px] border px-3 py-2.5 text-[8.5px] leading-[1.55]"
                  style={{ borderColor: RULE, color: MUTED }}
                >
                  <h3
                    className={`${HEADING} text-[11px] font-bold`}
                    style={{ color: SLATE }}
                  >
                    {tidy(item?.fullName)}
                  </h3>
                  {[tidy(item?.position), tidy(item?.company)].filter(Boolean)
                    .length > 0 && (
                    <p className="font-semibold" style={{ color: GOLD_TEXT }}>
                      {[tidy(item?.position), tidy(item?.company)]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  )}
                  {clean(item?.phone) && (
                    <p className="mt-1.5 flex items-center gap-1.5">
                      <Phone size={9} className="shrink-0" />
                      {clean(item.phone)}
                    </p>
                  )}
                  {clean(item?.email) && (
                    <p className="flex min-w-0 items-center gap-1.5">
                      <Mail size={9} className="shrink-0" />
                      <span className="break-all">{clean(item.email)}</span>
                    </p>
                  )}
                </article>
              ))}
            </div>
          </Section>
        )}
      </main>

      <footer
        className="flex h-[10mm] shrink-0 items-center justify-between px-[15mm] text-[8px] font-semibold uppercase tracking-[0.18em] text-white/75"
        style={{ backgroundColor: SLATE }}
      >
        <span>{name}</span>
        <span
          aria-hidden="true"
          className="h-[2px] w-[12mm]"
          style={{ backgroundColor: GOLD }}
        />
      </footer>
    </div>
  );
}

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon?: LucideIcon;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section>
      <h2
        className={`${HEADING} mb-3 flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.14em]`}
      >
        {Icon && (
          <span
            className="grid h-[24px] w-[24px] shrink-0 place-items-center rounded-full text-white"
            style={{ backgroundColor: SLATE }}
          >
            <Icon size={12} strokeWidth={2.2} />
          </span>
        )}
        {title}
        <span
          aria-hidden="true"
          className="h-px flex-1"
          style={{ backgroundColor: RULE }}
        />
      </h2>
      {children}
    </section>
  );
}

function EntryHead({
  title,
  subtitle,
  date,
  meta,
  badge,
  small = false,
}: {
  title: string;
  subtitle?: string;
  date?: string;
  meta?: string;
  badge?: string;
  small?: boolean;
}) {
  return (
    <div className="break-inside-avoid">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3
            className={`${small ? "text-[10px]" : `${HEADING} text-[12px]`} font-bold leading-[1.35]`}
          >
            {title}
          </h3>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            {subtitle && (
              <p
                className="text-[9.5px] font-semibold leading-[1.4]"
                style={{ color: GOLD_TEXT }}
              >
                {subtitle}
              </p>
            )}
            {badge && (
              <span
                className="rounded-full px-2 py-[1px] text-[7.5px] font-bold uppercase tracking-[0.1em] text-white"
                style={{ backgroundColor: SLATE }}
              >
                {badge}
              </span>
            )}
          </div>
        </div>
        {date && (
          <p
            className="mt-[2px] flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 py-[2px] text-[8.5px] font-semibold"
            style={{ borderColor: RULE, color: MUTED }}
          >
            <CalendarDays size={9} style={{ color: GOLD }} />
            {date}
          </p>
        )}
      </div>
      {meta && (
        <p className="mt-0.5 text-[8px] font-semibold uppercase tracking-[0.08em] text-[#94a3b8]">
          {meta}
        </p>
      )}
    </div>
  );
}

import {
  Award,
  BookOpenCheck,
  BriefcaseBusiness,
  CalendarDays,
  GraduationCap,
  Heart,
  Languages,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Star,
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

const DARK = "#24262d";
const AMBER = "#f5a500";
const AMBER_TEXT = "#a86f00";

export default function Template80({ profile: cvData }: CVTemplateProps) {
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

  return (
    <div
      className="flex min-h-[1020px] w-full flex-col bg-white text-[#24262d] [font-family:'Montserrat_Variable',sans-serif]"
      style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
    >
      <header
        className="relative px-[14mm] pb-[8mm] pt-[11mm] text-center text-white"
        style={{ backgroundColor: DARK }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2.5mm]"
          style={{ backgroundColor: AMBER }}
        />
        <div className="flex justify-center">
          {photo ? (
            <div
              className="rounded-full p-[3px]"
              style={{ backgroundColor: AMBER }}
            >
              <img
                src={photo}
                alt={`${name} profile`}
                className="h-[34mm] w-[34mm] rounded-full border-[3px] object-cover object-top"
                style={{ borderColor: DARK }}
                onError={(event) => {
                  event.currentTarget.hidden = true;
                }}
              />
            </div>
          ) : (
            <div
              className="grid h-[34mm] w-[34mm] place-items-center rounded-full text-[26px] font-bold"
              style={{ backgroundColor: AMBER, color: DARK }}
            >
              {initials(name)}
            </div>
          )}
        </div>
        <h1 className="mt-4 break-words text-[28px] font-bold leading-[1.1] tracking-[-0.01em]">
          {name || "Curriculum Vitae"}
        </h1>
        {position && (
          <p
            className="mt-2.5 inline-block px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]"
            style={{ backgroundColor: AMBER, color: DARK }}
          >
            {position}
          </p>
        )}
        {!!contacts.length && (
          <ul className="mt-5 flex flex-wrap justify-center gap-x-7 gap-y-2 border-t border-white/10 pt-4">
            {contacts.map((item) => (
              <li
                key={item.label}
                className="flex min-w-0 items-center gap-2 text-[9.5px] text-white/90"
              >
                <span
                  className="grid h-[20px] w-[20px] shrink-0 place-items-center rounded-full"
                  style={{ backgroundColor: AMBER, color: DARK }}
                >
                  <item.Icon size={10} strokeWidth={2.4} />
                </span>
                <span className="break-all">{item.value}</span>
              </li>
            ))}
          </ul>
        )}
      </header>

      <main className="flex-1 px-[14mm] pb-[10mm] pt-[2mm]">
        {!!summary.length && (
          <MainSection icon={UserRound} title="Profile">
            <div className="space-y-1.5 text-[9.5px] leading-[1.65] text-[#55575e]">
              {summary.map((paragraph, index) => (
                <p key={`${paragraph.slice(0, 24)}-${index}`}>{paragraph}</p>
              ))}
            </div>
          </MainSection>
        )}

        {!!experiences.length && (
          <MainSection icon={BriefcaseBusiness} title="Work Experience">
            <Timeline>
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
                  <TimelineItem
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
                          <li
                            key={`${duty}-${dutyIndex}`}
                            className="flex gap-2"
                          >
                            <span
                              className="mt-[5px] h-[4px] w-[4px] shrink-0 rotate-45"
                              style={{ backgroundColor: AMBER }}
                            />
                            <span>{duty}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </TimelineItem>
                );
              })}
            </Timeline>
          </MainSection>
        )}

        {!!education.length && (
          <MainSection icon={GraduationCap} title="Education">
            <Timeline>
              {education.map((item, index) => {
                const title = tidy(item?.level) || tidy(item?.course);
                const detail = [tidy(item?.course), tidy(item?.major)]
                  .filter(Boolean)
                  .join(" · ");
                return (
                  <TimelineItem
                    key={`${clean(item?.college)}-${index}`}
                    title={title}
                    subtitle={tidy(item?.college)}
                    date={clean(item?.dates)}
                  >
                    {detail && detail !== title && <p>{detail}</p>}
                  </TimelineItem>
                );
              })}
            </Timeline>
          </MainSection>
        )}

        {!!skills.length && (
          <MainSection icon={Sparkles} title="Skills">
            <ul className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-1.5 rounded-[3px] border border-[#e2e2e5] bg-[#f6f6f7] px-2.5 py-1 text-[9px] font-medium leading-[1.3]"
                >
                  <span
                    className="h-[5px] w-[5px] shrink-0 rounded-full"
                    style={{ backgroundColor: AMBER }}
                  />
                  {skill}
                </li>
              ))}
            </ul>
          </MainSection>
        )}

        {!!languages.length && (
          <MainSection icon={Languages} title="Languages">
            <ul className="flex flex-wrap gap-2.5">
              {languages.map((language) => (
                <li
                  key={language}
                  className="flex min-w-[42mm] items-center gap-2.5 rounded-[3px] border border-[#e2e2e5] py-1.5 pl-1.5 pr-4"
                >
                  <span
                    className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-[3px] text-[9px] font-bold"
                    style={{ backgroundColor: DARK, color: AMBER }}
                  >
                    {language.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="text-[10px] font-semibold">{language}</span>
                </li>
              ))}
            </ul>
          </MainSection>
        )}

        {!!trainings.length && (
          <MainSection icon={BookOpenCheck} title="Training">
            <div className="grid grid-cols-2 gap-2.5">
              {trainings.map((item, index) => (
                <Card
                  key={`${clean(item?.name)}-${index}`}
                  title={tidy(cleanLabel(item?.name))}
                  subtitle={tidy(cleanLabel(item?.institution))}
                  date={displayDate(item?.dates)}
                />
              ))}
            </div>
          </MainSection>
        )}

        {!!awards.length && (
          <MainSection icon={Award} title="Awards">
            <div className="grid grid-cols-2 gap-2.5">
              {awards.map((item, index) => {
                const award = tidy(cleanLabel(item?.award));
                const detail = tidy(cleanLabel(item?.proficiency));
                return (
                  <Card
                    key={`${award || detail}-${index}`}
                    title={detail || award}
                    subtitle={tidy(cleanLabel(item?.organization))}
                    date={displayDate(item?.dates)}
                    badge={award && detail && award !== detail ? award : ""}
                  />
                );
              })}
            </div>
          </MainSection>
        )}

        {(strengths.length > 0 || cultures.length > 0 || maritalStatus) && (
          <MainSection icon={Heart} title="Personal">
            <div className="grid grid-cols-3 gap-2.5">
              {!!strengths.length && (
                <PersonalItem
                  icon={Star}
                  label="Strengths"
                  value={strengths.join(", ")}
                />
              )}
              {!!cultures.length && (
                <PersonalItem
                  icon={UsersRound}
                  label="Culture"
                  value={cultures.join(", ")}
                />
              )}
              {maritalStatus && (
                <PersonalItem
                  icon={Heart}
                  label="Marital Status"
                  value={maritalStatus}
                />
              )}
            </div>
          </MainSection>
        )}

        {!!references.length && (
          <MainSection icon={UsersRound} title="Referees">
            <div className="grid grid-cols-3 gap-2.5">
              {references.map((item, index) => (
                <article
                  key={`${clean(item?.fullName)}-${index}`}
                  className="min-w-0 break-inside-avoid rounded-[3px] border border-[#e2e2e5] border-t-[3px] px-3 py-2.5 text-[8.5px] leading-[1.5] text-[#55575e]"
                  style={{ borderTopColor: AMBER }}
                >
                  <h3 className="text-[10px] font-bold text-[#24262d]">
                    {tidy(item?.fullName)}
                  </h3>
                  {[tidy(item?.position), tidy(item?.company)].filter(Boolean)
                    .length > 0 && (
                    <p className="font-semibold" style={{ color: AMBER_TEXT }}>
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
          </MainSection>
        )}
      </main>

      <footer
        aria-hidden="true"
        className="h-[6mm] shrink-0"
        style={{ backgroundColor: DARK, boxShadow: `inset 0 2px 0 ${AMBER}` }}
      />
    </div>
  );
}

function PersonalItem({
  icon: Icon,
  label,
  value,
}: {
  icon?: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2.5 rounded-[3px] bg-[#f6f6f7] px-3 py-2.5">
      {Icon && (
        <span
          className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full"
          style={{ backgroundColor: DARK }}
        >
          <Icon size={11} style={{ color: AMBER }} />
        </span>
      )}
      <div className="min-w-0">
        <p className="text-[7.5px] font-bold uppercase tracking-[0.14em] text-[#8b8d94]">
          {label}
        </p>
        <p className="text-[9.5px] font-semibold">{value}</p>
      </div>
    </div>
  );
}

function MainSection({
  icon: Icon,
  title,
  children,
}: {
  icon?: LucideIcon;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="mt-[7mm]">
      <h2 className="mb-3.5 flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.1em]">
        {Icon && (
          <span
            className="grid h-[24px] w-[24px] shrink-0 place-items-center text-white"
            style={{ backgroundColor: DARK }}
          >
            <Icon size={12} strokeWidth={2.2} style={{ color: AMBER }} />
          </span>
        )}
        {title}
        <span
          aria-hidden="true"
          className="h-[2px] flex-1"
          style={{
            background: `linear-gradient(to right, ${AMBER} 0 14mm, #e7e7e9 14mm)`,
          }}
        />
      </h2>
      {children}
    </section>
  );
}

function Timeline({ children }: { children?: ReactNode }) {
  return (
    <div
      className="relative ml-[5px] space-y-4 border-l-2 pl-[6mm]"
      style={{ borderColor: "#e7e7e9" }}
    >
      {children}
    </div>
  );
}

function TimelineItem({
  title,
  subtitle,
  date,
  children,
}: {
  title: string;
  subtitle?: string;
  date?: string;
  children?: ReactNode;
}) {
  return (
    <article className="relative break-inside-avoid">
      <span
        aria-hidden="true"
        className="absolute -left-[calc(6mm+7px)] top-[2px] h-[12px] w-[12px] rounded-full border-[3px] bg-white"
        style={{ borderColor: AMBER }}
      />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[10.5px] font-bold leading-[1.35]">{title}</h3>
          {subtitle && (
            <p
              className="text-[9.5px] font-semibold leading-[1.35]"
              style={{ color: AMBER_TEXT }}
            >
              {subtitle}
            </p>
          )}
        </div>
        {date && (
          <p
            className="mt-[1px] flex shrink-0 items-center gap-1 whitespace-nowrap rounded-[2px] px-2 py-[3px] text-[8px] font-semibold text-white"
            style={{ backgroundColor: DARK }}
          >
            <CalendarDays size={9} style={{ color: AMBER }} />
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

function Card({
  title,
  subtitle,
  date,
  badge,
}: {
  title: string;
  subtitle?: string;
  date?: string;
  badge?: string;
}) {
  return (
    <article
      className="min-w-0 break-inside-avoid border-l-[3px] bg-[#f6f6f7] px-3 py-2.5 text-[9px] leading-[1.45]"
      style={{ borderColor: AMBER }}
    >
      <h3 className="font-bold text-[#24262d]">{title}</h3>
      {subtitle && (
        <p className="font-semibold" style={{ color: AMBER_TEXT }}>
          {subtitle}
        </p>
      )}
      {(date || badge) && (
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          {date && (
            <span className="flex items-center gap-1 text-[8px] font-semibold text-[#55575e]">
              <CalendarDays size={9} style={{ color: AMBER }} />
              {date}
            </span>
          )}
          {badge && (
            <span
              className="px-1.5 py-[1px] text-[7.5px] font-bold uppercase tracking-[0.1em] text-white"
              style={{ backgroundColor: DARK }}
            >
              {badge}
            </span>
          )}
        </div>
      )}
    </article>
  );
}

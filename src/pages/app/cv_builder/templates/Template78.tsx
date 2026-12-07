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
import { useId } from "react";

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

const DARK = "#2e1311";
const ACCENT = "#b98a6c";
const MUTED = "#7a5a4a";
const LINE = "#e6d8ce";
const TINT = "#faf6f3";
const HEADING = "[font-family:'Work_Sans_Variable',sans-serif]";

export default function Template78({ profile: cvData }: CVTemplateProps) {
  const name = clean(cvData.fullName);
  const position = tidy(cvData.current_position);
  const photo = cvData.profileImgUrl;
  const summary = unique([cvData.summary, cvData.objective]);
  const location = clean(cvData.location);
  const contacts = [
    { Icon: Mail, value: clean(cvData.email) },
    { Icon: Phone, value: clean(cvData.phone) },
    { Icon: MapPin, value: location },
    { Icon: Heart, value: clean(cvData.marital_status) },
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

  return (
    <div
      className="flex min-h-[1020px] w-full flex-col bg-white text-[#141414] [font-family:'Montserrat_Variable',sans-serif]"
      style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
    >
      <header
        className="grid grid-cols-[62mm_minmax(0,1fr)] items-center gap-[8mm] px-[12mm] py-[10mm] text-white"
        style={{ backgroundColor: DARK }}
      >
        <div className="flex justify-center">
          {photo ? (
            <ScallopPhoto src={photo} alt={`${name} profile`} />
          ) : (
            <ScallopPhoto initials={initials(name)} />
          )}
        </div>
        <div className="min-w-0">
          <h1
            className={`${HEADING} break-words text-[30px] font-bold leading-[1.1]`}
          >
            {name || "Curriculum Vitae"}
          </h1>
          {position && (
            <p
              className={`${HEADING} mt-2 text-[17px] font-semibold leading-[1.25]`}
            >
              {position}
            </p>
          )}
          {!!summary.length && (
            <div className="mt-3 space-y-1.5 text-[10px] leading-[1.45] text-white/90">
              {summary.map((paragraph, index) => (
                <p key={`${paragraph.slice(0, 24)}-${index}`}>{paragraph}</p>
              ))}
            </div>
          )}
          {!!contacts.length && (
            <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2 border-t border-white/20 pt-3 text-[9.5px] text-white/95">
              {contacts.map((item, index) => (
                <span
                  key={`${item.value}-${index}`}
                  className="flex min-w-0 items-center gap-2"
                >
                  <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border border-white/40">
                    <item.Icon
                      size={10}
                      strokeWidth={2.2}
                      style={{ color: "#f3dccb" }}
                    />
                  </span>
                  <span className="min-w-0 break-all">{item.value}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      <main className="grid flex-1 grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-[10mm] px-[12mm] py-[10mm]">
        <div className="min-w-0 space-y-[8mm]">
          {!!education.length && (
            <section>
              <SectionTitle icon={GraduationCap} title="Education" />
              <div className="mt-3 space-y-3">
                {education.map((item, index) => {
                  const subtitle = [tidy(item?.course), tidy(item?.major)]
                    .filter(Boolean)
                    .join(" · ");
                  const title = tidy(item?.level) || tidy(item?.course);
                  return (
                    <article
                      key={`${clean(item?.college)}-${index}`}
                      className="break-inside-avoid text-[10px] leading-[1.55]"
                    >
                      <h3 className="text-[11px] font-bold">{title}</h3>
                      {subtitle && subtitle !== title && (
                        <p className="text-[#3d3532]">{subtitle}</p>
                      )}
                      {tidy(item?.college) && (
                        <p className="font-medium" style={{ color: MUTED }}>
                          {tidy(item.college)}
                        </p>
                      )}
                      {clean(item?.dates) && (
                        <DateLine value={clean(item.dates)} />
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {!!languages.length && (
            <section>
              <SectionTitle icon={Languages} title="Languages" />
              <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[10px]">
                {languages.map((language) => (
                  <p
                    key={language}
                    className="flex items-center gap-2 font-bold"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rotate-45"
                      style={{ backgroundColor: ACCENT }}
                    />
                    {language}
                  </p>
                ))}
              </div>
            </section>
          )}

          {!!skills.length && (
            <section>
              <SectionTitle icon={Sparkles} title="Key Skills" />
              <BulletList items={skills} className="mt-3" columns />
            </section>
          )}

          {!!strengths.length && (
            <section>
              <SectionTitle icon={Star} title="Personal Strengths" />
              <BulletList items={strengths} className="mt-3" />
            </section>
          )}

          {!!cultures.length && (
            <section>
              <SectionTitle icon={UsersRound} title="Culture" />
              <BulletList items={cultures} className="mt-3" />
            </section>
          )}
        </div>

        <div className="min-w-0 space-y-[8mm]">
          {!!experiences.length && (
            <section>
              <SectionTitle
                icon={BriefcaseBusiness}
                title="Professional Experience"
              />
              <div className="mt-3 space-y-4">
                {experiences.map((item, index) => {
                  const title =
                    tidy(item?.position) || tidy(item?.organization);
                  const place = [
                    tidy(item?.position) ? tidy(item?.organization) : "",
                    tidy(item?.location),
                  ]
                    .filter(Boolean)
                    .join(", ");
                  const meta = [tidy(item?.level), tidy(item?.industry)]
                    .filter(Boolean)
                    .join(" · ");
                  const duties = dutiesFor(item?.responsibility);
                  return (
                    <article
                      key={`${clean(item?.position)}-${index}`}
                      className="relative break-inside-avoid pb-0.5 pl-4 text-[10px] leading-[1.45]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-[4px] top-[12px] w-px"
                        style={{ backgroundColor: LINE }}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[3px] h-[9px] w-[9px] rounded-full border-2"
                        style={{ borderColor: DARK, backgroundColor: "#fff" }}
                      />
                      <h3 className="text-[11px] font-bold leading-[1.35]">
                        {title}
                      </h3>
                      {place && (
                        <p className="font-semibold" style={{ color: MUTED }}>
                          {place}
                        </p>
                      )}
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                        {clean(item?.dates) && (
                          <DateLine value={clean(item.dates)} inline />
                        )}
                        {meta && (
                          <span className="text-[9.5px] text-[#6f6460]">
                            {meta}
                          </span>
                        )}
                      </div>
                      {!!duties.length && (
                        <BulletList items={duties} className="mt-1.5" />
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {!!trainings.length && (
            <section>
              <SectionTitle icon={BookOpenCheck} title="Training" />
              <div className="mt-3 space-y-2.5">
                {trainings.map((item, index) => (
                  <article
                    key={`${clean(item?.name)}-${index}`}
                    className="break-inside-avoid rounded-r-[3px] border-l-2 py-1 pl-3 text-[10px] leading-[1.45]"
                    style={{ borderColor: ACCENT, backgroundColor: TINT }}
                  >
                    <h3 className="font-bold">
                      {tidy(cleanLabel(item?.name))}
                    </h3>
                    {cleanLabel(item?.institution) && (
                      <p className="font-medium" style={{ color: MUTED }}>
                        {tidy(cleanLabel(item.institution))}
                      </p>
                    )}
                    {displayDate(item?.dates) && (
                      <DateLine value={displayDate(item.dates)} />
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {!!awards.length && (
            <section>
              <SectionTitle icon={Award} title="Awards" />
              <div className="mt-3 space-y-2.5">
                {awards.map((item, index) => (
                  <article
                    key={`${clean(item?.award || item?.proficiency)}-${index}`}
                    className="break-inside-avoid rounded-r-[3px] border-l-2 py-1 pl-3 text-[10px] leading-[1.45]"
                    style={{ borderColor: ACCENT, backgroundColor: TINT }}
                  >
                    {(() => {
                      const award = tidy(cleanLabel(item?.award));
                      const detail = tidy(cleanLabel(item?.proficiency));
                      const title = detail || award;
                      return (
                        <>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-bold">{title}</h3>
                            {award && award !== title && (
                              <span
                                className="shrink-0 rounded-full px-2 py-[1px] text-[8px] font-semibold uppercase tracking-[0.06em] text-white"
                                style={{ backgroundColor: DARK }}
                              >
                                {award}
                              </span>
                            )}
                          </div>
                          {cleanLabel(item?.organization) && (
                            <p className="font-medium" style={{ color: MUTED }}>
                              {tidy(cleanLabel(item.organization))}
                            </p>
                          )}
                          {displayDate(item?.dates) && (
                            <DateLine value={displayDate(item.dates)} />
                          )}
                        </>
                      );
                    })()}
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>

        {!!references.length && (
          <section className="col-span-full">
            <SectionTitle icon={UserRound} title="References" />
            <div className="mt-3 grid grid-cols-3 gap-4">
              {references.map((item, index) => (
                <article
                  key={`${clean(item?.fullName)}-${index}`}
                  className="min-w-0 break-inside-avoid rounded-[4px] border-t-[3px] p-3 text-[9.5px] leading-[1.45]"
                  style={{ borderColor: DARK, backgroundColor: TINT }}
                >
                  <h3 className="text-[10.5px] font-bold">
                    {tidy(item?.fullName)}
                  </h3>
                  {[tidy(item?.position), tidy(item?.company)].filter(Boolean)
                    .length > 0 && (
                    <p className="mb-1.5 font-medium" style={{ color: MUTED }}>
                      {[tidy(item?.position), tidy(item?.company)]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  )}
                  {clean(item?.phone) && (
                    <IconLine icon={Phone} value={clean(item.phone)} />
                  )}
                  {clean(item?.email) && (
                    <IconLine icon={Mail} value={clean(item.email)} />
                  )}
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="h-[14mm] shrink-0" style={{ backgroundColor: DARK }} />
    </div>
  );
}

function SectionTitle({
  icon: Icon,
  title,
}: {
  icon?: LucideIcon;
  title: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2.5">
        {Icon && (
          <span
            className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full text-white"
            style={{ backgroundColor: DARK }}
          >
            <Icon size={13} strokeWidth={2.2} />
          </span>
        )}
        <h2 className={`${HEADING} text-[18px] font-bold leading-tight`}>
          {title}
        </h2>
      </div>
      <div className="mt-1.5 flex items-center gap-1">
        <span
          className="h-[2px] w-8 rounded-full"
          style={{ backgroundColor: DARK }}
        />
        <span
          className="h-[2px] w-3 rounded-full"
          style={{ backgroundColor: ACCENT }}
        />
      </div>
    </div>
  );
}

function DateLine({
  value,
  inline = false,
}: {
  value: string;
  inline?: boolean;
}) {
  return (
    <p
      className={`${inline ? "" : "mt-0.5"} flex items-center gap-1.5 text-[9.5px] font-semibold text-[#6b5a50]`}
    >
      <CalendarDays size={10} className="shrink-0" style={{ color: ACCENT }} />
      {value}
    </p>
  );
}

function IconLine(props: { icon: LucideIcon; value: string }) {
  const { value } = props;
  return (
    <p className="mt-0.5 flex min-w-0 items-center gap-1.5">
      <props.icon size={10} className="shrink-0" style={{ color: ACCENT }} />
      <span className="min-w-0 break-all">{value}</span>
    </p>
  );
}

function BulletList({
  items,
  className = "",
  columns = false,
}: {
  items: string[];
  className?: string;
  columns?: boolean;
}) {
  return (
    <ul
      className={`${className} ${columns ? "grid grid-cols-2 gap-x-4 gap-y-1" : "space-y-0.5"} pl-1.5 text-[10px] leading-[1.45]`}
    >
      {items.map((item, index) => (
        <li key={`${item}-${index}`} className="flex items-start gap-1.5">
          <span
            className="mt-[5px] h-[5px] w-[5px] shrink-0 rounded-full"
            style={{ backgroundColor: ACCENT }}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const INNER_SCALLOP = scallopPath(50, 50, 40, 12, 8);
const OUTER_SCALLOP = scallopPath(50, 50, 45, 12, 8);

function ScallopPhoto({
  src,
  alt,
  initials: letters,
}: {
  src?: string;
  alt?: string;
  initials?: string;
}) {
  // The preview renders the template several times, so the id must be unique
  const clipId = useId();
  return (
    <svg
      viewBox="0 0 100 100"
      className="h-[58mm] w-[58mm] shrink-0"
      role={src ? "img" : undefined}
      aria-label={alt}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={INNER_SCALLOP} />
        </clipPath>
      </defs>
      <path d={OUTER_SCALLOP} fill="none" stroke="#fff" strokeWidth="0.5" />
      <path d={INNER_SCALLOP} fill="#7a7a7a" />
      {src ? (
        <image
          href={src}
          x="0"
          y="0"
          width="100"
          height="100"
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
        />
      ) : (
        <text
          x="50"
          y="50"
          dominantBaseline="central"
          textAnchor="middle"
          fill="#fff"
          fontSize="22"
          fontWeight="700"
          fontFamily="'Work Sans Variable', sans-serif"
        >
          {letters}
        </text>
      )}
    </svg>
  );
}

// Builds a flower/scallop outline: `lobes` arcs bulging outward around a circle.
function scallopPath(
  cx: number,
  cy: number,
  radius: number,
  lobes: number,
  bulge: number,
) {
  const points = Array.from({ length: lobes }, (_, index) => {
    const angle = (index / lobes) * Math.PI * 2 - Math.PI / 2;
    return [
      cx + (radius - bulge / 2) * Math.cos(angle),
      cy + (radius - bulge / 2) * Math.sin(angle),
    ];
  });
  const chord = Math.hypot(
    points[1][0] - points[0][0],
    points[1][1] - points[0][1],
  );
  const arc = (chord / 2) * 1.08;
  const fmt = (value: number) => value.toFixed(2);
  return (
    `M ${fmt(points[0][0])} ${fmt(points[0][1])} ` +
    points
      .map((_, index) => {
        const next = points[(index + 1) % lobes];
        return `A ${fmt(arc)} ${fmt(arc)} 0 0 1 ${fmt(next[0])} ${fmt(next[1])}`;
      })
      .join(" ") +
    " Z"
  );
}

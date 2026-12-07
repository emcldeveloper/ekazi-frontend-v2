import {
  Award,
  BookOpenCheck,
  BriefcaseBusiness,
  Check,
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

export default function Template72({ profile: cvData }: CVTemplateProps) {
  const name = clean(cvData.fullName) || "Your Name";
  const nameParts = name.split(/\s+/);
  const surname = nameParts.length > 1 ? nameParts.pop() : "";
  const firstNames = nameParts.join(" ") || name;
  const photo = cvData.profileImgUrl || FALLBACK_PHOTO;
  const summary = unique([cvData.summary, cvData.objective]).join("\n\n");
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
  const strengths = unique(
    (cvData.personalities || []).map((item) => item?.name),
  );
  const languages = unique((cvData.languages || []).map((item) => item?.name));
  const cultures = unique((cvData.cultures || []).map((item) => item?.name));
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
  const trainings = (cvData.trainings || []).filter((item) =>
    [item?.name, item?.institution, item?.dates].some((value) => clean(value)),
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
    <div className="min-h-[1020px] w-full border-[4mm] border-[#242326] bg-[#fcfafb] p-[4mm] text-[#242326]">
      <div
        className="flex min-h-[958px] flex-col [font-family:'Red_Hat_Display_Variable',sans-serif]"
        style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
      >
        <header className="relative bg-[#09090a] px-[7mm] pb-[6mm] pt-[7mm] text-white">
          <div className="absolute right-0 top-[5mm] h-[1.5mm] w-[48mm] bg-[#3b393c]" />
          <div className="absolute right-0 top-[7mm] h-[1.5mm] w-[55mm] bg-[#c21f5b]" />
          <div className="grid grid-cols-[55mm_minmax(0,1fr)] gap-[8mm]">
            <div className="relative ml-[2mm] mt-[2mm] h-[60mm] w-[51mm] border-l-[1.5mm] border-t-[1.5mm] border-[#c21f5b] p-[1mm]">
              <img
                src={photo}
                alt={`${name} profile`}
                className="h-full w-full object-cover grayscale"
                onError={(event) => {
                  event.currentTarget.src = FALLBACK_PHOTO;
                }}
              />
            </div>
            <div className="min-w-0 pt-[5mm]">
              <p className="text-[25px] font-light uppercase leading-[1.05] tracking-[0.07em]">
                {firstNames}
                {surname && (
                  <>
                    {" "}
                    <strong className="font-extrabold tracking-[0.02em]">
                      {surname}
                    </strong>
                  </>
                )}
              </p>
              {clean(cvData.current_position) && (
                <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/90">
                  {clean(cvData.current_position)}
                </p>
              )}
              <div className="mt-3 h-[1.4mm] w-[21mm] bg-[#c21f5b]" />
              {summary && (
                <p className="mt-3 max-w-[120mm] whitespace-pre-line text-[11px] leading-[1.5] text-white/90">
                  {summary}
                </p>
              )}
            </div>
          </div>
          {!!contacts.length && (
            <div className="mt-[6mm] grid grid-cols-3 gap-[5mm]">
              {contacts.map(({ Icon, label, value }) => (
                <div
                  key={label}
                  className="flex min-w-0 items-center gap-2 bg-[#28272a] px-3 py-2"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#c21f5b] text-white">
                    <Icon size={13} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold">{label}</p>
                    <p className="break-all text-[9px] leading-[1.3] text-white/90">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </header>

        <main className="flex-1 space-y-5 px-[4mm] py-[5mm]">
          {!!experiences.length && (
            <section>
              <SectionTitle
                title="Work & experiences"
                icon={BriefcaseBusiness}
              />
              <div className="mt-3 space-y-3">
                {experiences.map((item, index) => (
                  <article
                    key={`${clean(item?.position)}-${index}`}
                    className="break-inside-avoid border-b border-[#e5e0e2] pb-2.5 last:border-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <h3 className="text-[12px] font-bold uppercase leading-[1.3]">
                        {clean(item?.position) || "Experience"}
                      </h3>
                      {clean(item?.dates) && (
                        <span className="text-[10px] font-bold text-[#c21f5b]">
                          {clean(item.dates)}
                        </span>
                      )}
                    </div>
                    {clean(item?.organization) && (
                      <p className="mt-0.5 text-[10px] font-semibold text-[#555157]">
                        {clean(item.organization)}
                      </p>
                    )}
                    {[
                      clean(item?.level),
                      clean(item?.industry),
                      clean(item?.location),
                    ].filter(Boolean).length > 0 && (
                      <p className="mt-0.5 text-[9px] text-[#666168]">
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
                      <ul className="mt-1.5 grid grid-cols-2 gap-x-8 gap-y-0.5 list-disc pl-4 text-[10px] leading-[1.35] text-[#4f4b50] marker:text-[#c21f5b]">
                        {dutiesFor(item?.responsibility).map(
                          (duty, dutyIndex) => (
                            <li key={`${duty}-${dutyIndex}`}>{duty}</li>
                          ),
                        )}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}
          {!!education.length && (
            <section>
              <SectionTitle title="Education" icon={GraduationCap} />
              <div className="mt-3 grid grid-cols-2 gap-x-7 gap-y-3">
                {education.map((item, index) => (
                  <article
                    key={`${clean(item?.college)}-${index}`}
                    className="break-inside-avoid border-l-2 border-[#c21f5b] pl-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                      <h3 className="text-[11px] font-bold uppercase leading-[1.3]">
                        {clean(item?.level) ||
                          clean(item?.course) ||
                          "Education"}
                      </h3>
                      {clean(item?.dates) && (
                        <span className="text-[9px] font-bold text-[#c21f5b]">
                          {clean(item.dates)}
                        </span>
                      )}
                    </div>
                    {clean(item?.college) && (
                      <p className="text-[10px] text-[#555157]">
                        {clean(item.college)}
                      </p>
                    )}
                    {[clean(item?.course), clean(item?.major)].filter(Boolean)
                      .length > 0 && (
                      <p className="mt-0.5 text-[9px] leading-[1.35] text-[#4f4b50]">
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
              <SectionTitle title="Skills & expertise" icon={Sparkles} />
              <div className="mt-2.5 grid grid-cols-4 gap-x-4 gap-y-2">
                {skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex min-w-0 items-start gap-2 text-[10px] leading-[1.35]"
                  >
                    <span className="mt-px grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#c21f5b] text-white">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
          {(languages.length > 0 ||
            cultures.length > 0 ||
            strengths.length > 0) && (
            <section className="grid grid-cols-3 gap-5 border-y border-[#e5e0e2] py-3">
              {!!languages.length && (
                <div>
                  <SectionTitle title="Languages" icon={Globe2} />
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">
                    {languages.map((language) => (
                      <span
                        key={language}
                        className="text-[10px] font-semibold"
                      >
                        <i className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#c21f5b]" />
                        {language}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {!!cultures.length && (
                <div>
                  <SectionTitle title="Culture" icon={Globe2} />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {cultures.map((culture) => (
                      <span key={culture} className="text-[10px] font-semibold">
                        {culture}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {!!strengths.length && (
                <div>
                  <SectionTitle title="Personal strengths" icon={Sparkles} />
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">
                    {strengths.map((strength) => (
                      <span key={strength} className="text-[10px]">
                        {strength}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}
          {(trainings.length > 0 || awards.length > 0) && (
            <section className="grid grid-cols-2 gap-7">
              {!!trainings.length && (
                <div>
                  <SectionTitle title="Training" icon={BookOpenCheck} />
                  <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2">
                    {trainings.map((item, index) => (
                      <article
                        key={`${clean(item?.name)}-${index}`}
                        className="rounded-sm border-l-2 border-[#c21f5b] bg-[#f6f3f4] px-2.5 py-2 text-[9px] leading-[1.35]"
                      >
                        <p className="font-bold uppercase">
                          {cleanLabel(item?.name)}
                        </p>
                        {cleanLabel(item?.institution) && (
                          <p className="mt-0.5 text-[#555157]">
                            {cleanLabel(item?.institution)}
                          </p>
                        )}
                        {displayDate(item?.dates) && (
                          <p className="mt-1 font-bold text-[#c21f5b]">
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
                  <SectionTitle title="Awards" icon={Award} />
                  <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2">
                    {awards.map((item, index) => (
                      <article
                        key={`${clean(item?.award || item?.proficiency)}-${index}`}
                        className="rounded-sm border-l-2 border-[#c21f5b] bg-[#f6f3f4] px-2.5 py-2 text-[9px] leading-[1.35]"
                      >
                        {cleanLabel(item?.award) && (
                          <p className="font-bold uppercase">
                            {cleanLabel(item?.award)}
                          </p>
                        )}
                        {cleanLabel(item?.proficiency) &&
                          cleanLabel(item?.proficiency) !==
                            cleanLabel(item?.award) && (
                            <p className="mt-0.5 text-[#555157]">
                              {cleanLabel(item?.proficiency)}
                            </p>
                          )}
                        {cleanLabel(item?.organization) && (
                          <p className="mt-1 text-[#555157]">
                            {cleanLabel(item?.organization)}
                          </p>
                        )}
                        {displayDate(item?.dates) && (
                          <p className="mt-1 font-bold text-[#c21f5b]">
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
          {!!references.length && (
            <section>
              <SectionTitle title="References" icon={UserRound} />
              <div className="mt-2.5 grid grid-cols-3 gap-4">
                {references.map((item, index) => (
                  <article
                    key={`${clean(item?.fullName)}-${index}`}
                    className="border-l-2 border-[#c21f5b] pl-2.5 text-[9px] leading-[1.35]"
                  >
                    <p className="font-bold uppercase">
                      {clean(item?.fullName) || "Reference"}
                    </p>
                    <p className="text-[#555157]">
                      {[clean(item?.position), clean(item?.company)]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {[clean(item?.phone), clean(item?.email)].filter(Boolean)
                      .length > 0 && (
                      <p className="break-all text-[#555157]">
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
        </main>
        <div className="h-[1.5mm] bg-[#c21f5b]" />
        <div className="h-[3mm] bg-[#242326]" />
      </div>
    </div>
  );
}

function SectionTitle({
  title,
  icon: Icon,
}: {
  title: string;
  icon?: LucideIcon;
}) {
  return (
    <h2 className="flex items-center gap-2 text-[15px] font-extrabold uppercase tracking-[0.06em]">
      {Icon && <Icon size={17} className="text-[#c21f5b]" />}
      {title}
    </h2>
  );
}

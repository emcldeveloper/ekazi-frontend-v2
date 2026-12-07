// Shared props and text helpers for the Tailwind-based templates (72 and up).

interface NamedItem {
  name?: string | null;
}

export interface CVTemplateProfile {
  fullName: string;
  current_position: string;
  email: string;
  phone: string;
  location: string;
  marital_status: string;
  summary: string;
  objective: string;
  profileImgUrl: string;
  knowledges: NamedItem[];
  softwares: NamedItem[];
  tools: NamedItem[];
  languages: NamedItem[];
  cultures: NamedItem[];
  personalities: NamedItem[];
  experiences: {
    position: string;
    organization: string;
    dates: string;
    level: string;
    industry: string;
    location: string;
    responsibility: string[];
  }[];
  educations: {
    level: string;
    college: string;
    course: string;
    major: string;
    dates: string;
  }[];
  trainings: {
    name?: string | null;
    institution?: string | null;
    dates: string;
  }[];
  proficiencies: {
    award: string;
    proficiency: string;
    organization: string;
    dates: string;
  }[];
  referees: {
    fullName: string;
    position?: string | null;
    company?: string | null;
    phone?: string | null;
    email?: string | null;
  }[];
}

export interface CVTemplateProps {
  profile: CVTemplateProfile;
}

export function clean(value: unknown): string {
  if (Array.isArray(value)) return value.map(clean).filter(Boolean).join(" ");
  const text = String(value ?? "")
    .replace(/�/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return ["", "-", "—", "undefined", "null"].includes(text.toLowerCase())
    ? ""
    : text;
}

export function cleanLabel(value: unknown): string {
  return clean(value).replace(/^[•·\-–—]+\s*/, "");
}

// Hides placeholder ranges produced by missing dates.
export function displayDate(value: unknown): string {
  const date = clean(value);
  return /^(?:(?:01\s+)?Jan\s+1970\s*[-–]\s*(?:01\s+)?Jan\s+1970|false\s*[-–]\s*false)$/i.test(
    date,
  )
    ? ""
    : date;
}

export function unique(values: unknown[]): string[] {
  return [...new Set(values.map(clean).filter(Boolean))];
}

export function dutiesFor(value: unknown): string[] {
  const entries: unknown[] = Array.isArray(value)
    ? value
    : String(value ?? "").split(/\n+/);
  return entries
    .flatMap((entry) => String(entry ?? "").split(/\n+/))
    .map((entry) =>
      clean(entry)
        .replace(/^[•*\-–—]+\s*|\s*[•*\-–—]+$/g, "")
        .trim(),
    )
    .filter(Boolean);
}

export function initials(value: unknown): string {
  return (
    clean(value)
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("") || "CV"
  );
}

const ACRONYMS = new Set([
  "ict",
  "ii",
  "iii",
  "iv",
  "it",
  "ui",
  "ux",
  "hr",
  "ceo",
  "cto",
  "pcb",
  "osha",
  "usaid",
  "ngo",
  "cit",
  "ait",
  "cp",
]);
const SMALL_WORDS = new Set([
  "and",
  "of",
  "the",
  "for",
  "in",
  "on",
  "at",
  "to",
  "a",
  "an",
  "with",
  "from",
  "by",
]);

// Normalises inconsistent casing from the API ("ICT OFFICER II", "Ict Officer Ii") for display.
export function tidy(value: unknown): string {
  let text = clean(value).replace(/^[,;.:|•·\-–—\s]+/, "");
  if (!text) return "";
  const letters = text.replace(/[^A-Za-z]/g, "");
  const shouting = letters.length > 4 && letters === letters.toUpperCase();
  text = text.replace(/[A-Za-z][A-Za-z']*/g, (word, offset: number) => {
    const lower = word.toLowerCase();
    if (ACRONYMS.has(lower)) return lower.toUpperCase();
    if (!shouting) return word;
    if (offset > 0 && SMALL_WORDS.has(lower)) return lower;
    if (word.length <= 3 && !SMALL_WORDS.has(lower) && !/[aeiou]/i.test(word)) {
      return word;
    }
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  });
  text = text.replace(
    /\(([a-z])/g,
    (_, letter: string) => `(${letter.toUpperCase()}`,
  );
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function uniqueTidy(values: unknown[]): string[] {
  const seen = new Set<string>();
  return values.map(tidy).filter((value) => {
    const key = value.toLowerCase();
    if (!value || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

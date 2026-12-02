// Shared eKazi contact details, used by the Contact page and the ContactModal.

export const HOTLINES = [
  "+255 677 400 206",
  "+255 677 400 205",
  "+255 677 014 718",
];

export const EMAIL = "info@ekazi.co.tz";

export const ADDRESS_LINES = [
  "3rd Floor, Bulika House (The Arcade House)",
  "Mwai Kibaki Rd, Mikocheni, Dar es Salaam, Tanzania",
];

export const MAP_URL =
  "https://www.google.com/maps/place/Exact+Manpower+Consulting+Ltd/@-6.7638342,39.2549999,17z/data=!3m1!4b1!4m6!3m5!1s0x185c4d000e926bd3:0x19cf974457eb85aa!8m2!3d-6.7638342!4d39.2575748!16s%2Fg%2F11p1p7641t?entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D";

export const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Exact%20Manpower%20Consulting%20Ltd%2C%20Dar%20es%20Salaam%2C%20Tanzania&output=embed";

export const toTel = (n: string) => `tel:${n.replace(/\s/g, "")}`;

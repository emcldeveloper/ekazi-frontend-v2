/** Treats null, "", "null", "1" and whitespace-only strings as empty, and collapses tabs/newlines. */
export const clean = (value?: string | null) => {
  if (!value) return null;
  const text = value.replace(/\s+/g, " ").trim();
  return text && text !== "null" && text !== "1" ? text : null;
};

/** Supports both the details shape (addresses[]) and the list shape (client_location). */
export const getAddress = (employer: any) =>
  employer.addresses?.[0] ?? employer.client_location ?? null;

export const buildLocation = (address: any) =>
  [
    clean(address?.sub_location),
    clean(address?.region?.region_name),
    clean(address?.region?.country?.name),
  ]
    .filter(Boolean)
    .join(", ");

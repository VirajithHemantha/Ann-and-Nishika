/**
 * Single source of truth for the Ann & Nishika wedding invitation.
 * Every detail here comes from the printed ceremony + reception cards.
 */

export const WEDDING = {
  // Names in the order printed on the card ("ANN and NISHIKA")
  groomName: "Ann",
  brideName: "Nishika",
  monogram: "A&N",

  families: {
    first: "Mr. and Mrs. Perera",
    second: "Mrs. De Silva and the late Mr. Nishantha De Silva",
  },

  // Saturday, 23 January 2027 – 3.45 PM (Sri Lanka time)
  ceremonyDateTimeISO: "2027-01-23T15:45:00+05:30",
  dayName: "Saturday",
  dayNumber: "23",
  monthName: "January",
  year: "2027",

  ceremony: {
    title: "Wedding Ceremony",
    time: "3.45 PM",
    venue: "St. Peter and Paul Church",
    city: "Ragama",
    mapQuery: "St. Peter and Paul Church, Ragama",
  },

  reception: {
    title: "Wedding Reception",
    time: "7.00 PM Onwards",
    venue: "Jetwing Blue",
    city: "Negombo",
    mapQuery: "Jetwing Blue, Negombo",
  },

  rsvp: {
    deadline: "16th January 2027",
    note: "Kindly RSVP (regrets only)",
    contacts: [
      { name: "Roshantha", phone: "0768733536" },
      { name: "Ashanthi", phone: "0770884889" },
    ],
  },
} as const;

export const COUPLE = `${WEDDING.groomName} & ${WEDDING.brideName}`;

// Google Apps Script Web App URL (deployment of /code.ts). Replace after redeploying.
export const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwOyg_pU8d6iOfJ9EV7CXy59AdrUm8QfrsKvTHohscSGDyJZcdXCx6_QcJEYAcZTZHy/exec";

export const mapsLink = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const mapsEmbed = (query: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;

/* ------------------------------------------------------------------ */
/* Guest personalisation                                               */
/* ------------------------------------------------------------------ */

export const PREFIXES = ["Mr.", "Mrs.", "Miss", "Mr. & Mrs.", "Family", "Dear"] as const;
export type Prefix = (typeof PREFIXES)[number];

const clean = (s: string) => s.replace(/\s+/g, " ").trim();

/**
 * Combines prefix + name into the name shown to the guest.
 * "Dear" is a greeting style, never part of the display name.
 */
export function buildDisplayName(prefix: Prefix, rawName: string): string {
  let name = clean(rawName);
  // Guard against the user typing the prefix into the name box too
  name = name.replace(/^dear\s+/i, "");
  if (!name) return "";

  switch (prefix) {
    case "Family":
      return /\band family$/i.test(name) ? name : `${name} and Family`;
    case "Dear":
      return name;
    default: {
      const lower = name.toLowerCase();
      return lower.startsWith(prefix.toLowerCase() + " ") ? name : `${prefix} ${name}`;
    }
  }
}

/** Greeting always starts with exactly one "Dear". */
export const buildGreeting = (displayName: string) => `Dear ${displayName} ❤️`;

/** `{baseURL}/{guestName}` – safely URL-encoded. */
export function buildInviteLink(baseUrl: string, displayName: string): string {
  const base = baseUrl.replace(/\/+$/, "");
  // encodeURIComponent leaves "." untouched; encode it so the path never looks like a file
  const slug = encodeURIComponent(displayName).replace(/\./g, "%2E");
  return `${base}/${slug}`;
}

/** Reads the guest display name back from the URL path segment. */
export function parseGuestSlug(slug: string | undefined): string {
  if (!slug) return "";
  try {
    return clean(decodeURIComponent(slug));
  } catch {
    return "";
  }
}

export function buildInviteMessage(displayName: string, link: string): string {
  return `${buildGreeting(displayName)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${WEDDING.groomName} & ${WEDDING.brideName}`;
}

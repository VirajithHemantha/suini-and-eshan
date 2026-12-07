// All invitation content lives here — edit this file to personalise the template.

export const C = {
  bg: "#FBF8F1",
  ink: "#3A4039",
  green: "#4A6151",
  greenDark: "#2F4137",
  greenMid: "#587261",
  greenDeep: "#3E5341",
  sage: "#8FA58B",
  gold: "#C7A24B",
  goldLight: "#D8BE84",
  muted: "#79817A",
  card: "#FFFDF8",
  cream: "#F6EFDD",
};

export const F = {
  body: 'var(--font-sn-body), "Cormorant Garamond", Georgia, serif',
  script: 'var(--font-mea), "Mea Culpa", cursive',
  sans: 'var(--font-montserrat), "Montserrat", sans-serif',
  deco: 'var(--font-cinzel-decorative), "Cinzel Decorative", serif',
  serif: 'var(--font-serif), "Playfair Display", serif',
  marcellus: 'var(--font-marcellus), "Marcellus", serif',
};

export const invitation = {
  bride: "Suini",
  groom: "Eshan",
  initials: ["S", "E"] as const,
  siteUrl: "https://suini-and-eshan-weddinginvitation.vercel.app",
  tagline: "The Beginning of Forever",
  brideParents: "Daughter of Mr. & Mrs. Munasinghe",
  groomParents: "Son of (Late) Mr. Abeydheera & Mrs. Abeydheera",
  // ISO date-time with Sri Lanka offset — drives the countdown & calendar links
  weddingStart: "2027-01-08T09:30:00+05:30",
  weddingEnd: "2027-01-08T15:00:00+05:30",
  dateLong: "Friday, January 8, 2027",
  dateShort: "08 . 01 . 27",
  timeRange: "9.30 AM – 3.00 PM",
  rsvpBy: "Kindly respond by the 25th of December 2026",
  maxGuests: 4,
  rsvpContacts: [
    { name: "Chandrasiri", phone: "076 659 0869" },
    { name: "Rasika", phone: "077 712 5943" },
  ],

  // Couple illustration used in the hero and footer (set to null to show the "Your photo" placeholder)
  heroPhoto: "/photos/couple.webp" as string | null,

  events: [
    { icon: "clock", title: "WEDDING CELEBRATION", time: "9.30 AM – 3.00 PM", place: "Rose Garden Hotel, Kadawatha", detail: "Join us for the celebration with family & friends" },
    { icon: "rings", title: "PORUWA CEREMONY", time: "10.15 AM", place: "Rose Garden Hotel, Kadawatha", detail: "Traditional Poruwa ceremony" },
  ],


  venue: {
    name: "Rose Garden Hotel",
    address: "Kadawatha, Sri Lanka",
  },
};

// ---------- personalised guest names (shared by /admin and the /[guest] page) ----------

export const PREFIXES = ["Mr.", "Mrs.", "Miss", "Mr. & Mrs.", "Family", "Dear"] as const;
export type Prefix = (typeof PREFIXES)[number];

/** Combines the prefix and name, e.g. "Mr. Sanjaya", "Sanjaya and Family". "Dear" adds nothing — the greeting supplies it. */
export function displayName(prefix: Prefix, name: string) {
  const n = name.trim().replace(/\s+/g, " ");
  if (!n) return "";
  if (prefix === "Family") return `${n} and Family`;
  if (prefix === "Dear") return n;
  return `${prefix} ${n}`;
}

/** Reads the guest name back out of the URL segment; returns null for anything unusable. */
export function guestFromSlug(slug: string) {
  let s = slug;
  try {
    s = decodeURIComponent(slug);
  } catch {
    /* already decoded */
  }
  if (/\.(ico|png|jpe?g|gif|svg|webp|txt|xml|json|js|css|map|php)$/i.test(s)) return null; // stray file requests
  s = s.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 80);
  return s || null;
}

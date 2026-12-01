import { CONTACT_EMAIL } from "./contact";

export type InquiryState = {
  ok: boolean;
  errors: Partial<Record<string, string>>;
  values: Record<string, string | string[]>;
};

export const SERVICE_OPTIONS = [
  "Event hosting",
  "Voice over",
  "Voice acting",
  "Advertising",
  "Songs",
  "Something else",
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAILTO_LIMIT = 1800;

// Replace lone UTF-16 surrogates so encodeURIComponent is safe even for pasted text.
const wellFormed = (text: string) => text.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g, character => character.length === 2 ? character : "\uFFFD");

export function bookingEmail(name: string, brief: string): { href: string; shortened: boolean } {
  const safeName = wellFormed(name.replace(/[\r\n]+/g, " ").slice(0, 150));
  const subject = encodeURIComponent(`Booking inquiry – ${safeName}`);
  const prefix = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=`;
  const body = wellFormed(brief).replace(/\r\n?/g, "\n");
  const full = encodeURIComponent(body.replace(/\n/g, "\r\n"));
  if (prefix.length + full.length <= MAILTO_LIMIT) return { href: prefix + full, shortened: false };

  const suffix = encodeURIComponent("\r\n\r\n[Brief shortened for email.]");
  // Limit whole code points, never a partially encoded character or line break.
  let clipped = "";
  for (const character of body) {
    const encoded = encodeURIComponent(character === "\n" ? "\r\n" : character);
    if (prefix.length + clipped.length + encoded.length + suffix.length > MAILTO_LIMIT) break;
    clipped += encoded;
  }
  return { href: prefix + clipped + suffix, shortened: true };
}

export function validateInquiry(form: FormData, today: Date): InquiryState {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const values = {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    talent: get("talent"),
    services: form.getAll("services").map(String),
    date: get("date"),
    place: get("place"),
    details: get("details"),
  };
  const errors: InquiryState["errors"] = {};

  if (!values.name) errors.name = "Please enter your name.";
  if (!values.email && !values.phone) errors.contact = "Add an email or a phone / Messenger number so we can reach you.";
  if (values.email && !EMAIL.test(values.email)) errors.email = "Enter a valid email address.";
  if (values.services.length === 0) errors.services = "Pick at least one thing you need.";
  if (values.date) {
    const d = new Date(values.date + "T00:00:00");
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (Number.isNaN(d.getTime())) errors.date = "Please pick a valid date.";
    else if (d < start) errors.date = "That date has already passed.";
  }
  if (values.details.length > 2000) errors.details = "Please keep this under 2,000 characters.";

  return { ok: Object.keys(errors).length === 0, errors, values };
}

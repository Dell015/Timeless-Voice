import { CONTACT_EMAIL, CONTACT_FACEBOOK, CONTACT_MOBILE, CONTACT_SMS, CONTACT_TEL } from "@/lib/contact";

export function ContactLinks() {
  return (
    <address className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted not-italic">
      <a className="ulink" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      <span className="inline-flex flex-wrap items-center gap-x-2">
        <a className="ulink" href={CONTACT_TEL}>{CONTACT_MOBILE}</a>
        <a className="ulink" href={CONTACT_SMS}>Text us</a>
      </span>
      <a className="ulink" href={CONTACT_FACEBOOK} target="_blank" rel="noopener noreferrer">Facebook Page</a>
    </address>
  );
}

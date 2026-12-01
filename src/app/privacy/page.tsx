import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <article className="wrap chapter">
      <div className="max-w-2xl">
        <Link href="/" className="text-link mb-4">Home</Link>
        <h1 className="display-title">Privacy</h1>
        <h2 className="mt-8 font-display text-3xl">Your booking brief</h2>
        <p className="mt-4 text-muted">The planner creates a draft in your browser. Downloading saves a text file on your device. Copying places the draft on your clipboard. Timeless Voice does not send or store inquiries on this website.</p>
        <h2 className="mt-8 font-display text-3xl">Sharing your details</h2>
        <p className="mt-4 text-muted">If you share your details by email, Facebook, phone or text, Sander can use them to respond to your inquiry. These services may handle your information under their own privacy policies.</p>
        <p className="mt-4">For privacy questions, email us.</p>
        <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </div>
    </article>
  );
}

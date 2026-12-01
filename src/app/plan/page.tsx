import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactLinks } from "@/components/contact-links";
import { InquiryForm } from "@/components/inquiry-form";
import { talents } from "@/data/talents";

export const metadata: Metadata = { title: "Plan your event" };

export default function PlanPage() {
  return (
    <div className="wrap chapter form-grid">
      <header>
        <Link className="text-link mb-4 text-sm" href="/">← Home</Link>
        <h1 className="display-title">Bookings are now open.</h1>
        <p className="mt-5 max-w-md text-lg text-muted">Prepare a booking brief for an event or recording. Add what you know, then save a copy to share with the talent.</p>
        <p className="mt-5 max-w-md text-sm text-muted">Every event and script is different. Message us for a quote. Sander confirms your booking directly with you.</p>
        <div className="mt-6"><ContactLinks /></div>
      </header>
      <Suspense fallback={<p>Loading planner…</p>}>
        <InquiryForm talents={talents.map(({ slug, name }) => ({ slug, name }))} />
      </Suspense>
    </div>
  );
}

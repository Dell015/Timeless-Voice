import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactLinks } from "@/components/contact-links";
import { InquiryForm } from "@/components/inquiry-form";
import { talents } from "@/data/talents";

export const metadata: Metadata = { title: "Book Sander" };

function PlannerFallback() {
  return (
    <div className="plan-flow planner-fallback" aria-busy="true">
      <section className="calendar">
        <h2 className="section-title">Check a date</h2>
        <p className="mt-2 text-muted">Select a date. Sander confirms availability directly.</p>
        <div className="calendar-month" aria-hidden="true" />
        <p role="status" className="text-muted">Loading booking options…</p>
      </section>
      <section className="form-paper">
        <h2 className="section-title">Your booking brief</h2>
      </section>
    </div>
  );
}

export default function PlanPage() {
  const { name, slug, booked } = talents[0];
  return (
    <div className="wrap chapter form-grid">
      <header>
        <Link className="text-link mb-4" href="/">Home</Link>
        <h1 className="display-title">Bookings are now open.</h1>
        <p className="mt-4 max-w-md text-muted">Choose a date or prepare a booking brief. Sander confirms your booking directly.</p>
        <p className="mt-4 max-w-md text-muted">Every event and script is different. Message us for a quote.</p>
        <div className="mt-6"><ContactLinks /></div>
      </header>
      <Suspense fallback={<PlannerFallback />}>
        <InquiryForm talents={talents.map(({ slug, name }) => ({ slug, name }))} calendar={{ name, slug, booked }} />
      </Suspense>
    </div>
  );
}

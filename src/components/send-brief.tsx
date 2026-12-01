"use client";

import { CONTACT_FACEBOOK, CONTACT_SMS, CONTACT_TEL } from "@/lib/contact";
import type { bookingEmail } from "@/lib/inquiry";

export function SendBrief({ email }: { email: ReturnType<typeof bookingEmail> }) {
  return <div className="delivery-panel brief-actions space-y-4">
    <h3 className="subheading">Send to Sander</h3>
    <div className="booking-actions">
      <a className="btn" href={email.href}>Send by email</a>
      <a className="btn btn-secondary" href={CONTACT_FACEBOOK} target="_blank" rel="noopener noreferrer">Message us on Facebook</a>
      <div className="booking-phone-actions" role="group" aria-label="Call or text">
        <span className="font-semibold">Call or text:</span>
        <a className="btn btn-secondary" href={CONTACT_TEL}>Call</a>
        <a className="btn btn-secondary" href={CONTACT_SMS}>Text</a>
      </div>
    </div>
    <p className="text-muted">Email opens your mail app. For Facebook or text, copy your brief below to share it.</p>
    {email.shortened && <p className="text-muted">The email link contains a shortened brief. Copy the full brief into your email or download and attach it.</p>}
  </div>;
}

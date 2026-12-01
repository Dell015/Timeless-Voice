"use client";

import { SendBrief } from "./send-brief";
import { AvailabilityCalendar } from "./availability-calendar";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { bookingEmail, SERVICE_OPTIONS, validateInquiry } from "@/lib/inquiry";
import { localDateKey } from "@/lib/calendar";

const field = "form-field mt-2 min-h-11 w-full rounded-lg border px-4 py-2 text-ink";
const label = "form-label block font-semibold";
type TalentOption = { slug: string; name: string };
type PlannerCalendar = TalentOption & { booked: string[] };

function validDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && localDateKey(new Date(value + "T00:00:00")) === value ? value : "";
}

function scrollToForm(form: HTMLFormElement | null, heading: HTMLHeadingElement | null) {
  if (!form || form.hidden) return;
  heading?.focus({ preventScroll: true });
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  form.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}

export function InquiryForm({ talents, calendar }: { talents: TalentOption[]; calendar: PlannerCalendar }) {
  const query = useSearchParams();
  const queryTalent = talents.find(t => t.slug === query.get("talent"))?.slug || "";
  const queryDate = validDate(query.get("date") || "");
  const [selection, setSelection] = useState({ queryTalent, queryDate, talent: queryTalent, date: queryDate });
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [prepared, setPrepared] = useState<{ brief: string; email: ReturnType<typeof bookingEmail> } | null>(null);
  const brief = prepared?.brief || "";
  const [notice, setNotice] = useState("");
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const formHeading = useRef<HTMLHeadingElement>(null);
  const errorSummary = useRef<HTMLDivElement>(null);

  // Also handles dates chosen on the home or talent page. Two animation frames
  // accommodate the hydrated calendar layout before scrolling the form into view.
  useEffect(() => {
    if (!queryDate) return;
    let nextFrame = 0;
    const frame = requestAnimationFrame(() => {
      nextFrame = requestAnimationFrame(() => scrollToForm(formRef.current, formHeading.current));
    });
    return () => { cancelAnimationFrame(frame); cancelAnimationFrame(nextFrame); };
  }, [queryDate]);

  // A change to the URL (including browser back/forward) updates the two prefill
  // fields without remounting the form or discarding unrelated entered details.
  if (selection.queryTalent !== queryTalent || selection.queryDate !== queryDate) {
    setSelection({ queryTalent, queryDate, talent: selection.queryTalent !== queryTalent ? queryTalent : selection.talent, date: selection.queryDate !== queryDate ? queryDate : selection.date });
    setPrepared(null);
    setNotice("");
  }

  function chooseDate(date: string) {
    setSelection(previous => ({ ...previous, talent: calendar.slug, date }));
    setPrepared(null);
    setNotice("");
    if (errors.date) {
      const nextErrors = { ...errors };
      delete nextErrors.date;
      setErrors(nextErrors);
    }
    if (!date || queryDate === date) requestAnimationFrame(() => {
      scrollToForm(formRef.current, formHeading.current);
    });
  }

  function error(id: string) {
    return errors[id] ? <p className="field-error" id={id + "-err"}>{errors[id]}</p> : null;
  }
  function accessibility(id: string) {
    return { "aria-invalid": !!errors[id], "aria-describedby": errors[id] ? id + "-err" : undefined };
  }
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const result = validateInquiry(form, new Date());
    if (calendar.booked.includes(String(result.values.date))) {
      result.errors.date = "That date is already booked. Please choose another date.";
      result.ok = false;
    }
    setErrors(result.errors);
    if (!result.ok) {
      requestAnimationFrame(() => errorSummary.current?.focus());
      return;
    }
    const v = result.values;
    const chosen = talents.find(t => t.slug === v.talent)?.name || "Help me choose";
    const lines = [
      "Timeless Voice — Booking brief", "",
      "Name: " + v.name, v.email && "Email: " + v.email, v.phone && "Phone: " + v.phone,
      "Service: " + (v.services as string[]).join(", "), "Talent: " + chosen,
      "Date: " + (v.date || "To be decided"), v.place && "Location: " + v.place,
      v.details && "Project notes: " + v.details,
    ];
    const nextBrief = lines.filter((line, i) => line || i === 1).join("\n");
    setPrepared({ brief: nextBrief, email: bookingEmail(String(v.name), nextBrief) });
    setNotice("");
    requestAnimationFrame(() => resultHeading.current?.focus());
  }
  function download() {
    const url = URL.createObjectURL(new Blob([brief], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "timeless-voice-booking-brief.txt";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="plan-flow">
      <AvailabilityCalendar {...calendar} selectedDate={selection.date} onChooseDate={chooseDate} />
      <div className="form-paper">
      {prepared && <section>
        <h2 ref={resultHeading} tabIndex={-1} className="section-title">Your brief is ready</h2>
        <p className="mt-2 text-muted">Choose how to share your brief with Sander. Your date still needs confirmation.</p>
        <pre className="my-6 whitespace-pre-wrap wrap-anywhere rounded-lg bg-surface p-4 font-sans">{brief}</pre>
        <SendBrief email={prepared.email} />
        <div className="brief-actions brief-secondary-actions">
          <button type="button" className="btn btn-secondary" onClick={download}>Download brief</button>
          <button type="button" className="text-link" onClick={async () => {
            try { await navigator.clipboard.writeText(brief); setNotice("Brief copied."); }
            catch { setNotice("Select the brief above to copy it, or use Download brief."); }
          }}>Copy text</button>
          <button type="button" className="text-link" onClick={() => { setPrepared(null); requestAnimationFrame(() => formRef.current?.querySelector("input")?.focus()); }}>Edit brief</button>
        </div>
        <p role="status" className="mt-2">{notice}</p>
      </section>}
      <form id="booking-form" ref={formRef} hidden={!!brief} noValidate onSubmit={prepare} className="space-y-6">
        <h2 ref={formHeading} tabIndex={-1} className="section-title">Your booking brief</h2>
        {Object.keys(errors).length > 0 && <div tabIndex={-1} ref={errorSummary} className="rounded-lg border border-line p-4">
          <p className="font-semibold">Check the highlighted details</p>
          <ul className="list-disc pl-4">{Object.entries(errors).map(([key,msg]) =>
            <li key={key}><a className="inline-flex min-h-11 items-center underline" href={"#" + (key === "contact" ? "email" : key)}>{msg}</a></li>)}</ul>
        </div>}
        <div><label htmlFor="name" className={label}>Your name</label>
          <input id="name" name="name" maxLength={150} autoComplete="name" required className={field} {...accessibility("name")} />{error("name")}</div>
        <fieldset>
          <legend className={label}>Contact details</legend>
          <p id="contact-help" className="mb-4 text-muted">Include an email or phone number.</p>
          <div className="space-y-4">
            <div><label className={label} htmlFor="email">Email</label><input id="email" name="email" maxLength={320} type="email" autoComplete="email" className={field}
              aria-invalid={!!(errors.email || errors.contact)} aria-describedby={errors.email ? "email-err" : errors.contact ? "contact-err" : "contact-help"} />{error("email")}</div>
            <div><label className={label} htmlFor="phone">Phone number</label><input id="phone" name="phone" maxLength={150} type="tel" inputMode="tel" autoComplete="tel" className={field}
              aria-invalid={!!errors.contact} aria-describedby={errors.contact ? "contact-err" : "contact-help"} />{error("contact")}</div>
          </div>
        </fieldset>
        <fieldset id="services" tabIndex={-1} aria-describedby={errors.services ? "services-err" : "services-help"}>
          <legend className={label}>Services</legend>
          <p id="services-help" className="text-muted">Choose one or more.</p>
          <div className="form-options mt-2">{SERVICE_OPTIONS.map(s =>
            <label key={s} className="form-option"><input type="checkbox" name="services" value={s} defaultChecked={query.get("service") === s} />
              <span>{s}</span></label>)}</div>{error("services")}
        </fieldset>
        <div className="min-w-0"><label htmlFor="date" className={label}>Date <span className="font-normal text-muted">(optional)</span></label>
          <input id="date" name="date" type="date" value={selection.date} onChange={e => { const date = e.currentTarget.value; setSelection(previous => ({ ...previous, date })); }} onFocus={e => { e.currentTarget.min = localDateKey(new Date()); }} className={field} {...accessibility("date")} />{error("date")}</div>
        <div><label htmlFor="details" className={label}>Project notes <span className="font-normal text-muted">(optional)</span></label>
          <textarea id="details" name="details" rows={4} maxLength={2000} className={field} {...accessibility("details")} />{error("details")}</div>
        <details className="form-extra">
          <summary className="form-extra-toggle">Preferred talent and venue (optional)</summary>
          <div className="mt-4 space-y-4">
            <label htmlFor="talent" className={label}>Preferred talent<select id="talent" name="talent" className={field} value={selection.talent} onChange={e => { const talent = e.currentTarget.value; setSelection(previous => ({ ...previous, talent })); }}>
              <option value="">Help me choose</option>{talents.map(t => <option key={t.slug} value={t.slug}>{t.name}</option>)}</select></label>
            <label htmlFor="place" className={label}>Town or venue<input id="place" name="place" maxLength={250} className={field} /></label>
          </div>
        </details>
        <button type="submit" className="btn">Prepare brief</button>
      </form>
      </div>
    </div>
  );
}

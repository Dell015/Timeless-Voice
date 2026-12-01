"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { dateKey, localDateKey, monthGrid } from "@/lib/calendar";

const subscribe = () => () => {};
const todayKey = () => localDateKey(new Date());
const serverToday = () => "";
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type AvailabilityCalendarProps = {
  name: string;
  slug: string;
  booked: string[];
  selectedDate?: string;
  onChooseDate?: (date: string) => void;
};

export function AvailabilityCalendar({ name, slug, booked, selectedDate, onChooseDate }: AvailabilityCalendarProps) {
  const today = useSyncExternalStore(subscribe, todayKey, serverToday);
  const [navigation, setNavigation] = useState<{ date?: string; offset: number } | null>(null);
  const bookings = new Set(booked);
  const [year, month] = today.split("-").map(Number);
  const [selectedYear, selectedMonth] = (selectedDate || today).split("-").map(Number);
  const selectedOffset = today ? Math.max(0, Math.min(12, (selectedYear - year) * 12 + selectedMonth - month)) : 0;
  const offset = navigation && navigation.date === selectedDate ? navigation.offset : selectedOffset;
  const first = today ? new Date(year, month - 1 + offset, 1) : null;
  const label = first?.toLocaleDateString("en-PH", { month: "long", year: "numeric" });
  const dateLabel = (date: Date) => date.toLocaleDateString("en-PH", { month: "long", day: "numeric", year: "numeric" });
  const planHref = (date = "") => `/plan?talent=${encodeURIComponent(slug)}${date ? `&date=${date}` : ""}`;

  function chooseInPlanner(date: string) {
    if (!onChooseDate) return undefined;
    return (event: { preventDefault(): void }) => {
      event.preventDefault();
      // Updating the query in place keeps the mounted brief and its other inputs intact.
      const href = planHref(date);
      if (window.location.pathname + window.location.search + window.location.hash !== href) {
        window.history.pushState(null, "", href);
      }
      onChooseDate(date);
    };
  }

  return (
    <section className="calendar" aria-labelledby="avail">
      <h2 id="avail" className="section-title">Check a date</h2>
      <p className="mt-2 text-muted">Select a date. {name} confirms availability directly.</p>
      <div className="calendar-month" aria-busy={!first}>
      {first && <>
        <div className="calendar-nav">
          <button type="button" aria-label="Previous month" disabled={offset === 0} onClick={() => setNavigation({ date: selectedDate, offset: offset - 1 })} className="calendar-nav-button"><span aria-hidden="true">‹</span></button>
          <p aria-live="polite">{label}</p>
          <button type="button" aria-label="Next month" disabled={offset === 12} onClick={() => setNavigation({ date: selectedDate, offset: offset + 1 })} className="calendar-nav-button"><span aria-hidden="true">›</span></button>
        </div>
        <table role="table" className="calendar-grid">
          <caption className="sr-only">{name}’s calendar for {label}</caption>
          <thead role="rowgroup"><tr role="row">{weekdays.map(d => <th key={d} scope="col" role="columnheader">{d}</th>)}</tr></thead>
          <tbody role="rowgroup">{monthGrid(first.getFullYear(), first.getMonth()).map((week, i) => <tr key={i} role="row">
            {week.map((day, j) => {
              if (!day) return <td key={j} role="cell" />;
              const key = dateKey(first.getFullYear(), first.getMonth(), day);
              const taken = bookings.has(key);
              const full = dateLabel(new Date(first.getFullYear(), first.getMonth(), day));
              const activeClass = `calendar-day${key === today ? " calendar-today" : ""}${key === selectedDate ? " calendar-selected" : ""}`;
              return <td key={j} role="cell">{key < today || taken
                ? <span className={`calendar-day calendar-disabled${taken ? " calendar-booked" : ""}${key === today ? " calendar-today" : ""}`} aria-disabled="true" aria-current={key === today ? "date" : undefined}>{day}<span className="sr-only">{taken ? " booked" : " past"}</span></span>
                : <Link href={planHref(key)} prefetch={false} scroll={false} onNavigate={chooseInPlanner(key)}
                    aria-label={`Plan with ${name} on ${full}${key === selectedDate ? ", selected" : ""}`} aria-current={key === today ? "date" : undefined}
                    className={activeClass}>{day}</Link>}
              </td>;
            })}
          </tr>)}</tbody>
        </table>
        <p className="calendar-legend">Available dates can be selected. Booked and past dates are unavailable.</p>
      </>}
      </div>
      <Link className="text-link mt-4" href={planHref()} onNavigate={chooseInPlanner("")}>Book without a date</Link>
    </section>
  );
}

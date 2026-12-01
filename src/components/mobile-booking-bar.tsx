"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { CONTACT_FACEBOOK } from "@/lib/contact";

type MobileView = "desktop" | "mobile" | "keyboard";
const mobileQuery = "(max-width: 47.99rem)";
const serverView = (): MobileView => "desktop";
let baseline = { width: 0, height: 0 };
let measuredView: MobileView = "desktop";
const getView = (): MobileView => measuredView;

function editingText() {
  const element = document.activeElement;
  if (element instanceof HTMLTextAreaElement) return !element.readOnly && !element.disabled;
  if (element instanceof HTMLInputElement) {
    return !element.readOnly && !element.disabled && ["text", "email", "number", "search", "tel", "url", "password"].includes(element.type);
  }
  return element instanceof HTMLElement && element.isContentEditable;
}

function measureView(): MobileView {
  if (!window.matchMedia(mobileQuery).matches) return "desktop";
  const editing = editingText();
  const { innerWidth: width, innerHeight: height, visualViewport } = window;
  if (width !== baseline.width) baseline = { width, height };
  if (!editing) baseline.height = Math.max(baseline.height, height);

  const threshold = Math.max(120, baseline.height * 0.18);
  const visualOcclusion = visualViewport && Math.abs(visualViewport.scale - 1) < 0.05 ? height - visualViewport.height : 0;
  const keyboard = (editing || measuredView === "keyboard") && (visualOcclusion > threshold || baseline.height - height > threshold || (editing && !visualViewport));
  return keyboard ? "keyboard" : "mobile";
}

function subscribe(update: () => void) {
  const media = window.matchMedia(mobileQuery);
  function refresh() {
    const next = measureView();
    if (measuredView !== next) {
      measuredView = next;
      update();
    }
  }
  refresh();
  media.addEventListener("change", refresh);
  window.addEventListener("resize", refresh);
  window.visualViewport?.addEventListener("resize", refresh);
  document.addEventListener("focusin", refresh);
  document.addEventListener("focusout", refresh);
  return () => {
    media.removeEventListener("change", refresh);
    window.removeEventListener("resize", refresh);
    window.visualViewport?.removeEventListener("resize", refresh);
    document.removeEventListener("focusin", refresh);
    document.removeEventListener("focusout", refresh);
  };
}

export function MobileBookingBar() {
  const pathname = usePathname();
  const view = useSyncExternalStore(subscribe, getView, serverView);
  const bookingPage = pathname === "/plan" || pathname?.startsWith("/plan/");
  const hidden = bookingPage || view === "keyboard";
  const visible = !hidden && view === "mobile";

  useEffect(() => {
    const root = document.documentElement;
    if (visible) root.dataset.mobileBookingBar = "visible";
    else delete root.dataset.mobileBookingBar;
    return () => { delete root.dataset.mobileBookingBar; };
  }, [visible]);

  return (
    <aside className="mobile-booking-bar" aria-label="Booking shortcuts" hidden={hidden}>
      <div className="mobile-booking-bar-inner">
        <Link className="btn" href="/plan">Book Sander</Link>
        <a className="btn btn-secondary" href={CONTACT_FACEBOOK} target="_blank" rel="noopener noreferrer">Message</a>
      </div>
    </aside>
  );
}

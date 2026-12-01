import Link from "next/link";
import { Brand } from "./brand";
import { ContactLinks } from "./contact-links";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8">
        <Link href="/" aria-label="Timeless Voices home"><Brand /></Link>
        <div className="space-y-2">
          <p className="text-sm text-muted">Tuguegarao, Philippines</p>
          <ContactLinks />
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-1 text-sm"><Link className="ulink py-2" href="/booking-guide">Booking guide</Link><Link className="ulink py-2" href="/plan">Event planner</Link><Link className="ulink py-2" href="/privacy">Privacy</Link></nav>
      </div>
    </footer>
  );
}

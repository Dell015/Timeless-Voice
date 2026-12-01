import Link from "next/link";
import { Brand } from "./brand";
import { ContactLinks } from "./contact-links";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="wrap site-footer-content">
        <div className="space-y-2">
          <Link href="/" aria-label="Timeless Voice home"><Brand /></Link>
          <p className="text-muted">Tuguegarao, Cagayan, Philippines</p>
        </div>
        <ContactLinks />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2"><Link className="ulink py-2" href="/booking-guide">Booking guide</Link><Link className="ulink py-2" href="/privacy">Privacy</Link></nav>
      </div>
    </footer>
  );
}

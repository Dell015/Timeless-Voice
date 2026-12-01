import Link from "next/link";
import { Brand } from "./brand";
import { MobileNav } from "./mobile-nav";

const links = [
  { href: "/services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/booking-guide", label: "Booking guide" },
];

export function SiteHeader() {
  return (
    <header className="masthead">
      <div className="wrap flex items-center justify-between gap-3">
        <Link href="/" aria-label="Timeless Voice home"><Brand /></Link>
        <nav aria-label="Main" className="hidden items-center gap-6 font-medium text-muted lg:flex">
          {links.map((link) => <Link key={link.href} href={link.href} className="ulink py-4">{link.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/plan" className="btn btn-secondary header-plan">Book Sander</Link>
          <MobileNav links={links} />
        </div>
      </div>
    </header>
  );
}

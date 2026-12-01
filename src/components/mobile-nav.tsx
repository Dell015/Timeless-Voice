"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

export function MobileNav({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const body = document.body;
    const rootOverflow = root.style.overflow;
    const bodyOverflow = body.style.overflow;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const desktop = matchMedia("(min-width: 64rem)");
    const focusable = () => [trigger.current, ...Array.from(navigation.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? [])].filter((element): element is HTMLButtonElement | HTMLAnchorElement => element !== null);
    const restoreFocus = () => trigger.current?.focus({ preventScroll: true });
    navigation.current?.querySelector<HTMLAnchorElement>("a[href]")?.focus({ preventScroll: true });

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        restoreFocus();
        setOpen(false);
      } else if (event.key === "Tab") {
        const elements = focusable();
        if (elements.length === 0) return;
        const active = document.activeElement;
        const first = elements[0];
        const last = elements[elements.length - 1];
        if ((event.shiftKey && active === first) || (!event.shiftKey && active === last) || !elements.some(element => element === active)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus({ preventScroll: true });
        }
      }
    }

    function keepFocus(event: FocusEvent) {
      if (!desktop.matches && event.target instanceof Node && !panel.current?.contains(event.target)) restoreFocus();
    }

    function onDesktop(event: MediaQueryListEvent) {
      if (!event.matches) return;
      const active = document.activeElement;
      if (active && (active === document.body || panel.current?.contains(active))) {
        const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.masthead nav[aria-label="Main"] a, .masthead .header-plan'));
        const match = active instanceof HTMLAnchorElement ? links.find(link => link.getAttribute("href") === active.getAttribute("href")) : undefined;
        (match ?? links[0])?.focus({ preventScroll: true });
      }
      setOpen(false);
    }

    function onHistory() {
      restoreFocus();
      setOpen(false);
    }

    desktop.addEventListener("change", onDesktop);
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", keepFocus);
    window.addEventListener("popstate", onHistory);
    return () => {
      root.style.overflow = rootOverflow;
      body.style.overflow = bodyOverflow;
      desktop.removeEventListener("change", onDesktop);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", keepFocus);
      window.removeEventListener("popstate", onHistory);
    };
  }, [open]);

  function closeMenu() {
    trigger.current?.focus({ preventScroll: true });
    setOpen(false);
  }

  return (
    <div ref={panel} className="mobile-nav lg:hidden" role={open ? "dialog" : undefined} aria-modal={open || undefined} aria-label={open ? "Mobile navigation" : undefined}>
      {open && <div className="mobile-nav-backdrop" aria-hidden="true" onClick={closeMenu} />}
      <button ref={trigger} type="button" aria-expanded={open} aria-controls={id} aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => open ? closeMenu() : setOpen(true)} className="mobile-menu-button">
        {open ? "Close" : "Menu"}
      </button>
      <nav ref={navigation} id={id} aria-label="Mobile" hidden={!open} className="mobile-panel">
        <ul className="wrap py-4">
          {links.map((link) => <li key={link.href}><Link href={link.href} onClick={closeMenu} className="block border-b border-line py-4">{link.label}</Link></li>)}
          <li><Link href="/plan" onClick={closeMenu} className="btn mt-4">Book Sander</Link></li>
        </ul>
      </nav>
    </div>
  );
}

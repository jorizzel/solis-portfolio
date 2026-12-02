"use client";

import { useEffect, useState } from "react";
import { navLinks, type SiteContent } from "@/data/portfolio";
import { Icon } from "./Icons";

export default function Navbar({ c }: { c: SiteContent }) {
  const { profile } = c;
  const bookHref = profile.bookingUrl ? "#book" : "#contact";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={`mx-auto max-w-6xl rounded-3xl border transition-colors md:rounded-full ${
          scrolled || open
            ? "border-line bg-ink-2/85 shadow-2xl shadow-black/40 backdrop-blur-md"
            : "border-white/5 bg-ink-2/40 backdrop-blur-sm"
        }`}
      >
        <nav className="flex h-16 items-center justify-between pl-3 pr-2.5 sm:pl-4">
          <a href="#home" className="flex items-center gap-3 font-semibold">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-sm font-bold text-white shadow-lg shadow-brand/30">
              {profile.initials}
            </span>
            <span className="hidden sm:inline">
              {profile.firstName} {profile.lastName}
            </span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-white/70 transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="text-sm text-white/70 transition hover:text-white">
                Contact
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={bookHref}
              className="rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-brand/30 transition hover:bg-brand/90"
            >
              Book a Call
            </a>
            <button
              type="button"
              className="rounded-full p-2 md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
            </button>
          </div>
        </nav>

        {open && (
          <ul className="space-y-1 px-3 pb-4 md:hidden">
            {[...navLinks, { label: "Contact", href: "#contact" }].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-white/90 hover:bg-card hover:text-brand"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}

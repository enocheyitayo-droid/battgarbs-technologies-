"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { company, nav } from "@/content/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <div className="container-x">
        <div
          className={`flex items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-5 ${
            scrolled || open
              ? "border-line bg-paper/85 shadow-[0_8px_30px_-12px_rgba(15,26,43,0.18)] backdrop-blur-md"
              : "border-line/70 bg-paper/60 backdrop-blur-sm"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5" aria-label={`${company.legalName} — home`}>
            <Mark />
            <span className="text-[15px] font-semibold tracking-[-0.01em]">
              Batt<span className="text-ink-soft"> Technologies</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 rounded-full border border-line bg-cream/60 p-1 md:flex" aria-label="Primary">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-1.5 text-[13px] text-ink-soft transition-colors hover:bg-paper hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper transition-all hover:-translate-y-px hover:bg-accent hover:text-on-accent sm:inline-flex"
            >
              Get in Touch
              <Arrow className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 h-px w-4 bg-ink transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-px w-4 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-px w-4 bg-ink transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-nav"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-2 rounded-3xl border border-line bg-paper/95 p-3 backdrop-blur-md md:hidden"
              aria-label="Mobile"
            >
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-[15px] hover:bg-cream"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-1 block rounded-2xl bg-ink px-4 py-3 text-center text-[15px] font-medium text-paper"
              >
                Get in Touch
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={`h-7 w-7 ${className}`} aria-hidden>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="var(--ink)" />
      <path d="M9 8v12M9 8h5.5a3 3 0 010 6H9m0 0h6.5a3 3 0 010 6H9" fill="none" stroke="var(--paper)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="21" cy="7" r="2.2" fill="var(--accent)" />
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`h-3.5 w-3.5 ${className}`} aria-hidden>
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

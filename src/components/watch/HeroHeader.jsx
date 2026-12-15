"use client";

import { useState } from "react";

const navItems = [
  { href: "#collection", label: "Collection" },
  { href: "#wear-your-style", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Reviews" },
];

export default function HeroHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8 md:px-12 md:py-6">
        <a
          href="#"
          className="text-base font-medium tracking-[0.3em] sm:text-xl sm:tracking-[0.4em]"
        >
          DialDaur
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-xs uppercase tracking-widest md:flex lg:gap-10"
        >
          <a href="#collection" className="transition-opacity hover:opacity-70">
            Collection
          </a>
          <a href="#about" className="transition-opacity hover:opacity-70">
            About
          </a>
          <a href="#testimonials" className="transition-opacity hover:opacity-70">
            Reviews
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs uppercase tracking-widest sm:inline">
            Est. 2022
          </span>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-current/25 transition-colors hover:bg-current/10 md:hidden"
          >
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4 stroke-current"
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <path d="M5 5l10 10" />
                  <path d="M15 5 5 15" />
                </>
              ) : (
                <>
                  <path d="M3.5 6.5h13" />
                  <path d="M3.5 10h13" />
                  <path d="M3.5 13.5h13" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:hidden">
          <nav
            aria-label="Mobile"
            className="rounded-2xl border border-black/10 bg-[#eeeeeb]/95 p-4 text-[#101010] shadow-xl backdrop-blur-md"
          >
            <ul className="flex flex-col divide-y divide-black/10">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-xs uppercase tracking-[0.25em] transition-opacity hover:opacity-65"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}

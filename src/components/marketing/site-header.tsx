"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { GET_STARTED_HREF, Logo } from "./primitives";

const links = [
  ["How it works", "#platform"],
  ["Use cases", "#agents"],
  ["Your control", "#governance"],
  ["Product preview", "/dashboard"],
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="relative z-20 border-b border-white/[0.06] bg-[#07080a]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Logo />
        <nav
          aria-label="Main"
          className="hidden items-center gap-7 text-sm text-neutral-400 md:flex"
        >
          {links.map(([label, href]) => (
            <a key={href} href={href} className="veras-nav-link">
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#api"
            className="veras-nav-link hidden px-3 py-2 text-sm lg:block"
          >
            For developers
          </a>
          <a
            href={GET_STARTED_HREF}
            className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black hover:bg-neutral-200"
          >
            Book a demo
          </a>
        </div>
        <button
          type="button"
          className="rounded-lg border border-white/10 p-2.5 text-neutral-300 md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-white/[0.06] bg-[#090a0d] px-5 py-5 md:hidden"
        >
          <div className="veras-mobile-nav flex flex-col gap-4 text-sm">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
            <a href="#api" onClick={closeMenu}>
              For developers
            </a>
            <a
              href={GET_STARTED_HREF}
              className="rounded-lg bg-white px-4 py-2.5 text-center font-semibold text-black"
            >
              Book a demo
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

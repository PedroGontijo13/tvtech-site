"use client";

import { useState } from "react";
import { CloseIcon, MenuIcon } from "./ui/Icons";

const NAV_LINKS = [
  { href: "#demo", label: "Demo" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
];

export default function SiteHeader({ ctaLabel }: { ctaLabel: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 text-foreground">
          <span className="chamfer-sm w-[30px] h-[30px] border-2 border-accent grid place-items-center font-heading font-black text-[13px] text-accent shadow-neon">
            TV
          </span>
          <span className="font-heading font-bold tracking-widest text-sm uppercase">TVTech</span>
        </a>
        <nav className="hidden md:flex gap-6 flex-wrap font-label text-xs uppercase tracking-[0.18em]">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-mutedForeground hover:text-accent transition-colors">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden md:inline-block chamfer-sm text-xs uppercase tracking-widest px-5 py-2.5 border-2 border-accent text-accent transition-all duration-150 hover:bg-accent hover:text-background hover:shadow-neon-lg"
        >
          {ctaLabel}
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden chamfer-sm w-10 h-10 grid place-items-center border-2 border-accent text-accent font-heading text-lg"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
      <nav
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out border-t border-border bg-background/95 backdrop-blur-md ${
          open ? "max-h-80" : "max-h-0 border-t-0"
        }`}
      >
        <div className="px-6 py-5 flex flex-col gap-5 font-label text-xs uppercase tracking-[0.18em]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-mutedForeground hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="chamfer-sm text-center text-xs uppercase tracking-widest px-5 py-3 border-2 border-accent text-accent transition-all duration-150 hover:bg-accent hover:text-background hover:shadow-neon-lg"
          >
            {ctaLabel}
          </a>
        </div>
      </nav>
    </header>
  );
}

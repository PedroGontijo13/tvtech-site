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
    <header className="sticky top-0 z-40 bg-background border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 text-foreground">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 300" className="h-10 w-auto">
            <defs>
              <style>
                {`
                  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@900&display=swap');
                  .logo-text {
                    font-family: 'Orbitron', sans-serif;
                    font-size: 140px;
                    font-weight: 900;
                    letter-spacing: 2px;
                  }
                `}
              </style>
              <g id="logo">
                <path d="M 50 100 L 210 100 L 235 125 L 235 235 L 210 260 L 50 260 L 25 235 L 25 125 Z" stroke="currentColor" strokeWidth="8" fill="none" strokeLinejoin="round" />
                <path d="M 60 115 L 200 115 L 218 133 L 218 227 L 200 245 L 60 245 L 42 227 L 42 133 Z" stroke="currentColor" strokeWidth="3" fill="none" strokeLinejoin="round" />
                <line x1="110" y1="100" x2="65" y2="40" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                <line x1="150" y1="100" x2="195" y2="40" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                <circle cx="60" cy="35" r="7" fill="currentColor" />
                <circle cx="200" cy="35" r="7" fill="currentColor" />
                <path d="M 100 45 L 160 45 M 130 45 L 130 90" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="square" />
                <path d="M 55 125 L 105 125 L 55 175 Z" fill="currentColor" />
                <rect x="150" y="145" width="12" height="12" fill="currentColor" />
                <rect x="165" y="155" width="12" height="12" fill="currentColor" />
                <rect x="180" y="165" width="12" height="12" fill="currentColor" />
                <rect x="150" y="170" width="22" height="22" fill="currentColor" />
                <rect x="105" y="190" width="8" height="8" fill="currentColor" />
                <rect x="95" y="202" width="15" height="15" fill="currentColor" />
                <rect x="115" y="215" width="7" height="7" fill="currentColor" />
                <text x="265" y="245" className="logo-text" fill="currentColor">tvtech</text>
              </g>
            </defs>
            <use href="#logo" color="#00FFFF" transform="translate(-4, -1)" />
            <use href="#logo" color="#FF00FF" transform="translate(4, 2)" />
            <use href="#logo" color="#00FF66" />
          </svg>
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
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out border-t border-border bg-background ${open ? "max-h-80" : "max-h-0 border-t-0"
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

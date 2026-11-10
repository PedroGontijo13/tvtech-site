import { CONTACT_URL } from "@/lib/site";
import { ArrowUpRight } from "./ui/Icons";

const NAV_LINKS = [
  { href: "#demo", label: "Demo" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-8 grid gap-10 [grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))]">
        <div className="flex flex-col gap-4">
          <a href="#top" className="flex items-center gap-2.5 text-foreground">
            <span className="chamfer-sm w-[30px] h-[30px] border-2 border-accent grid place-items-center font-heading font-black text-[13px] text-accent">
              TV
            </span>
            <span className="font-heading font-bold tracking-widest text-sm uppercase">TVTech</span>
          </a>
          <p className="m-0 text-[13px] leading-[1.7] text-foreground/65 max-w-[36ch]">
            Strategy and custom software to help your business sell more.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-label text-xs uppercase tracking-[0.12em] text-accentTertiary">Navigate</span>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-[13px] text-foreground/70 hover:text-accent">
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-label text-xs uppercase tracking-[0.12em] text-accentTertiary">Contact</span>
          <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="text-[13px] text-foreground/70 hover:text-accent">
            <span className="inline-flex items-center gap-1.5">LinkedIn <ArrowUpRight className="w-3.5 h-3.5" /></span>
          </a>
          <span className="text-[13px] text-foreground/70 leading-relaxed">Belo Horizonte, Brazil</span>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between gap-3 flex-wrap font-label text-xs tracking-wide text-foreground/60">
          <span>© 2026 TVTech. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}

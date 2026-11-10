"use client";

import { useState } from "react";
import { tintCity } from "@/lib/site";

const SIGNS = [
  { name: "Sales funnel strategy", color: "#00ff88", text: "We map your funnel, find where leads and revenue leak, and plan what to fix first." },
  { name: "Business optimization", color: "#22d3ee", text: "We look at the whole operation, not only the code, to find ways to sell more and get better results." },
  { name: "Custom software & SaaS", color: "#ff2bd6", text: "Web systems, internal tools, CRMs and SaaS platforms built around how your business works." },
  { name: "AI agents & chatbots", color: "#ff9a3c", text: "Agents and WhatsApp bots that greet, qualify and hand off leads, and support your team." },
  { name: "Websites & landing pages", color: "#22d3ee", text: "From a simple landing page to a full business site, built for speed and conversion." },
];

export default function Services() {
  const [open, setOpen] = useState<number | null>(0);

  const show = (i: number) => {
    setOpen(i);
    tintCity(SIGNS[i].color);
  };

  return (
    <section id="services" className="max-w-6xl mx-auto px-6 py-24 md:py-36">
      <h2 className="m-0 mb-10 font-heading font-black uppercase tracking-[0.04em] text-[clamp(30px,5vw,60px)] leading-[1.02] text-accent [text-shadow:0_2px_16px_#000]">
        What we build
      </h2>
      <ul
        className="m-0 p-6 -mx-6 list-none flex flex-col bg-[linear-gradient(90deg,rgba(10,10,15,.84),rgba(10,10,15,.6)_72%,rgba(10,10,15,.2))]"
        onPointerLeave={() => tintCity(null)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) tintCity(null); }}
      >
        {SIGNS.map((s, i) => {
          const active = open === i;
          return (
            <li key={s.name} className="border-t border-white/10 last:border-b" style={{ ["--c" as string]: s.color }}>
              <button
                type="button"
                aria-expanded={active}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") show(i); }}
                onFocus={() => show(i)}
                onClick={() => (active ? setOpen(null) : show(i))}
                className="group w-full text-left py-5 md:py-7 flex flex-col gap-3 cursor-pointer"
              >
                <span
                  className={`font-heading font-black uppercase leading-[1.05] tracking-[0.03em] text-[clamp(26px,5.4vw,68px)] transition-[color,text-shadow,opacity] duration-300 ${
                    active
                      ? "text-[var(--c)] [text-shadow:0_0_24px_var(--c)] [animation:neonFlicker_3.2s_linear_1]"
                      : "text-[color-mix(in_srgb,var(--c)_74%,#0a0a0f)] [text-shadow:0_2px_14px_#000] group-hover:text-[color-mix(in_srgb,var(--c)_92%,#0a0a0f)]"
                  }`}
                >
                  {s.name}
                </span>
                <span
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                    active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <span className="overflow-hidden">
                    <span className="block w-fit max-w-[56ch] bg-background/80 px-4 py-3 text-base leading-[1.7] text-foreground/90">{s.text}</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

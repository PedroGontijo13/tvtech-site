"use client";

import type { PointerEvent, ReactNode } from "react";
import { tintCity } from "@/lib/site";
import { ArrowUpRight } from "@/components/ui/Icons";

type Project = {
  title: string;
  kind: string;
  text: string;
  stack: string;
  color: string;
  width: string; // varied billboard widths
  href?: string;
};

// Real projects only. Screenshots and metrics wait for client approval.
const PROJECTS: Project[] = [
  {
    title: "EcoGold",
    kind: "Website · Jewelry appraisal and gold buying",
    text: "Site for stores in Belo Horizonte and São Paulo. Built end to end in React from the Figma design.",
    stack: "React · Figma",
    color: "#00ff88",
    width: "md:w-full",
    href: "https://www.ecogoldoficial.com.br",
  },
  {
    title: "Jota Auto Peças",
    kind: "System · Lead-management CRM",
    text: "Tracks every inbound contact from the first message to the sale.",
    stack: "Next.js",
    color: "#ff2bd6",
    width: "md:w-[82%] md:ml-auto",
  },
  {
    title: "Health-plan quiz",
    kind: "Funnel · Insurance brokerage",
    text: "Interactive quiz that qualifies prospects before they reach a broker.",
    stack: "React",
    color: "#22d3ee",
    width: "md:w-[68%]",
  },
];

function Billboard({ p }: { p: Project }) {
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`);
    el.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 5}deg`);
  };
  const onLeave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
    tintCity(null);
  };

  const body: ReactNode = (
    <>
      <span
        className="block font-heading font-black uppercase leading-[0.98] tracking-[0.02em] text-[clamp(38px,8vw,96px)] text-transparent [-webkit-text-stroke:2px_var(--c)] transition-[color,text-shadow] duration-300 group-hover:text-[var(--c)] group-hover:[text-shadow:0_0_30px_var(--c)]"
      >
        {p.title}
      </span>
      <span className="font-label text-sm text-[var(--c)]">{p.kind}</span>
      <span className="block max-w-[52ch] text-base leading-[1.7] text-foreground/85">{p.text}</span>
      <span className="font-label text-sm text-foreground/70">
        [{p.stack}]
        {p.href && <span className="inline-flex items-center gap-1 ml-3 text-[var(--c)]">open site <ArrowUpRight className="w-4 h-4" /></span>}
      </span>
    </>
  );

  const cls = `group relative block w-full ${p.width} chamfer bg-background/80 border border-[var(--c)]/40 p-7 md:p-12 flex flex-col gap-5 transition-[border-color,transform] duration-300 hover:border-[var(--c)] [transform:perspective(1200px)_rotateX(var(--rx,0))_rotateY(var(--ry,0))]`;
  const style = { ["--c" as string]: p.color } as React.CSSProperties;
  const common = { className: cls, style, onPointerMove: onMove, onPointerLeave: onLeave, onPointerEnter: () => tintCity(p.color), onFocus: () => tintCity(p.color), onBlur: () => tintCity(null) };

  return p.href ? (
    <a href={p.href} target="_blank" rel="noopener noreferrer" {...common}>{body}</a>
  ) : (
    <div tabIndex={0} {...common}>{body}</div>
  );
}

const TICKER = ["Four active client sites", "Next.js", "React", "TypeScript", "Tailwind", "Figma"];

export default function Work() {
  return (
    <section id="work" className="py-24 md:py-36">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="m-0 mb-12 font-heading font-black uppercase tracking-[0.04em] text-[clamp(30px,5vw,60px)] leading-[1.02] text-accent [text-shadow:0_2px_16px_#000]">
          Shipped for real clients
        </h2>
        <div className="flex flex-col gap-8 md:gap-12">
          {PROJECTS.map((p) => <Billboard key={p.title} p={p} />)}
        </div>
      </div>
      <div className="mt-20 overflow-hidden border-y border-white/10 bg-background/70 py-4" aria-label="Four active client sites. Stack: Next.js, React, TypeScript, Tailwind, Figma.">
        <div className="flex w-max [animation:ticker_28s_linear_infinite] hover:[animation-play-state:paused]" aria-hidden="true">
          {[0, 1].map((k) => (
            <ul key={k} className="m-0 p-0 list-none flex shrink-0">
              {TICKER.map((t) => (
                <li key={t + k} className="px-8 font-heading font-bold uppercase tracking-widest text-sm text-foreground/70 whitespace-nowrap">
                  {t} <span className="text-accent ml-8">//</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

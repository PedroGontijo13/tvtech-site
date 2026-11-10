"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_URL } from "@/lib/site";

type Line = { text: string; href?: string; kind: "in" | "out" | "err" };

const HELP = ["services", "work", "stack", "whoami", "contact", "clear"];

function run(raw: string): Line[] {
  const cmd = raw.trim().toLowerCase();
  const out = (text: string, href?: string): Line => ({ text, href, kind: "out" });
  switch (cmd) {
    case "":
      return [];
    case "help":
      return [out("commands: " + HELP.join(", "))];
    case "services":
      return [
        out("sales funnel strategy"),
        out("business optimization"),
        out("custom software & saas"),
        out("ai agents & chatbots"),
        out("websites & landing pages"),
      ];
    case "work":
      return [out("EcoGold (React, Figma)", "https://www.ecogoldoficial.com.br"), out("Jota Auto Peças CRM (Next.js)"), out("health-plan quiz (React)"), out("+ four active client sites")];
    case "stack":
      return [out("next.js · react · typescript · tailwind · figma")];
    case "whoami":
      return [out("TVTech: strategy + software, Belo Horizonte, Brazil"), out("founders: Pedro Gontijo (CTO), Matheus Vaz")];
    case "contact":
      return [out("open channel: linkedin.com/in/pedro-gontijo", CONTACT_URL), out("message Pedro there and tell us what you need")];
    case "sudo hire-us":
      return [out("permission granted. now run `contact`.")];
    default:
      return [{ kind: "err", text: `command not found: ${raw.trim()}. try \`help\`` }];
  }
}

export default function Contact() {
  const [lines, setLines] = useState<Line[]>(() => [
    { kind: "out", text: "tvtech terminal v2070. type `help`, or tap a command below." },
    { kind: "in", text: "whoami" },
    ...run("whoami"),
    { kind: "in", text: "services" },
    ...run("services"),
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight; // scroll the log only, never the page
  }, [lines]);

  const exec = (raw: string) => {
    if (raw.trim().toLowerCase() === "clear") { setLines([]); setValue(""); return; }
    setLines((l) => [...l, { kind: "in", text: raw }, ...run(raw)]);
    if (raw.trim()) setHistory((h) => [...h, raw]);
    setHIdx(-1);
    setValue("");
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const i = hIdx < 0 ? history.length - 1 : Math.max(0, hIdx - 1);
      setHIdx(i); setValue(history[i]);
    } else if (e.key === "ArrowDown" && hIdx >= 0) {
      e.preventDefault();
      const i = hIdx + 1;
      if (i >= history.length) { setHIdx(-1); setValue(""); } else { setHIdx(i); setValue(history[i]); }
    }
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 pt-24 pb-28 md:pt-36">
      <h2 className="m-0 mb-10 font-heading font-black uppercase tracking-[0.04em] text-[clamp(30px,5vw,60px)] leading-[1.02] text-accent [text-shadow:0_2px_16px_#000]">
        Have a project in mind?
      </h2>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] items-start">
        <div className="chamfer bg-[#050508]/95 border border-border text-sm">
          <div ref={logRef} role="log" aria-live="polite" className="h-[300px] overflow-y-auto p-5 flex flex-col gap-1 font-label text-[15px] leading-relaxed">
            {lines.map((l, i) => (
              <div key={i} className={l.kind === "in" ? "text-foreground" : l.kind === "err" ? "text-destructive" : "text-accent"}>
                {l.kind === "in" && <span className="text-accentTertiary mr-2">$</span>}
                {l.href ? (
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accentTertiary">{l.text}</a>
                ) : l.text}
              </div>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); exec(value); }} className="flex items-center gap-2 border-t border-border px-5 py-3">
            <label htmlFor="term" className="text-accentTertiary font-label">$</label>
            <input
              id="term"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKey}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder="help"
              className="flex-1 min-w-0 bg-transparent font-label text-[15px] text-foreground placeholder:text-foreground/35 outline-none focus-visible:outline-none"
            />
          </form>
          <div className="flex flex-wrap gap-2 px-5 pb-4">
            {["help", "services", "work", "contact"].map((c) => (
              <button key={c} type="button" onClick={() => exec(c)} className="chamfer-sm border border-accentTertiary text-accentTertiary hover:bg-accentTertiary hover:text-background text-xs px-3 py-1.5 font-label transition-colors">
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 bg-background/75 p-6">
          <p className="m-0 text-base leading-[1.75] text-foreground/85 max-w-[44ch]">
            Tell us about your business and where sales get stuck. Pedro Gontijo (CTO) and Matheus Vaz run TVTech, and we reply with questions and next steps.
          </p>
          <div>
            <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="inline-block chamfer-sm bg-accent text-background font-heading font-bold uppercase tracking-widest text-sm px-8 py-4 transition-transform hover:-translate-y-0.5">
              Message Pedro on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

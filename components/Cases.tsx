import Reveal from "./ui/Reveal";

type Case = {
  tag: string;
  title: string;
  description: string;
  stack: string;
  href?: string;
};

// Real projects only. Add screenshots/metrics when the client approves them.
const CASES: Case[] = [
  {
    tag: "Website · Jewelry",
    title: "EcoGold",
    description:
      "Jewelry appraisal and gold-buying site for stores in Belo Horizonte and São Paulo. Built end to end from the Figma design.",
    stack: "React · Figma",
    href: "https://www.ecogoldoficial.com.br",
  },
  {
    tag: "System · Auto parts",
    title: "Jota Auto Peças CRM",
    description:
      "Lead-management system that tracks every inbound contact from the first message to the sale.",
    stack: "Next.js",
  },
  {
    tag: "Funnel · Health insurance",
    title: "Health-plan quiz",
    description:
      "Interactive quiz funnel that qualifies prospects for an insurance brokerage.",
    stack: "React",
  },
];

export default function Cases() {
  return (
    <section id="cases" className="max-w-6xl mx-auto px-6 py-16 md:py-24">
      <Reveal>
        <div className="flex flex-col gap-3.5 mb-10 md:mb-12 max-w-[720px] [text-shadow:0_0_12px_#000]">
          <span className="font-label text-xs uppercase tracking-[0.25em] text-accentTertiary">// 03 — Work</span>
          <h2 className="m-0 font-heading font-bold uppercase tracking-[0.08em] text-[clamp(26px,3.2vw,38px)] leading-tight text-accent">
            Shipped for real clients
          </h2>
          <p className="m-0 text-sm leading-[1.75] text-foreground/80">
            Plus four client websites we maintain and improve month after month.
          </p>
        </div>
      </Reveal>
      <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))]">
        {CASES.map((item, i) => {
          const Wrapper = item.href ? "a" : "div";
          const linkProps = item.href ? { href: item.href, target: "_blank", rel: "noopener noreferrer" } : {};
          return (
            <Reveal key={item.title} delay={i * 100}>
              <Wrapper
                {...linkProps}
                className="group chamfer flex flex-col h-full bg-card/90 border border-border text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-neon"
              >
                <div className="aspect-[16/8] bg-background/80 border-b border-border flex items-center justify-center overflow-hidden">
                  <span className="font-heading font-black text-5xl text-accent/30 transition-transform duration-300 group-hover:scale-110">
                    0{i + 1}
                  </span>
                </div>
                <div className="p-6 flex flex-col gap-2.5">
                  <span className="font-label text-xs uppercase tracking-[0.12em] text-accentTertiary">{item.tag}</span>
                  <h3 className="m-0 font-heading font-semibold uppercase text-sm tracking-wide">{item.title}</h3>
                  <p className="m-0 text-[13px] leading-[1.7] text-foreground/65">{item.description}</p>
                  <span className="font-label text-xs tracking-wide text-accent">
                    [{item.stack}]{item.href ? " ↗" : ""}
                  </span>
                </div>
              </Wrapper>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

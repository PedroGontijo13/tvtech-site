import ButtonLink from "./ui/ButtonLink";

// Only facts we can stand behind: no invented metrics.
const STATS = [
  { value: "2025", label: "founded" },
  { value: "4", label: "active client sites" },
  { value: "BH", label: "Belo Horizonte, Brazil" },
];

export default function Hero({ ctaLabel }: { ctaLabel: string }) {
  return (
    <section id="top" className="relative overflow-hidden min-h-[100svh] flex items-center">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(10,10,15,.78), transparent 65%), linear-gradient(180deg, transparent 70%, rgba(10,10,15,.6) 100%)",
        }}
      />
      <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-24 grid gap-10 md:gap-14 items-center w-full [grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))]">
        <div className="flex flex-col gap-7">
          <div
            className="font-label text-xs uppercase tracking-[0.25em] text-accentTertiary flex items-center gap-2.5 animate-fadeUp"
            style={{ animationDelay: "0ms" }}
          >
            <span className="w-2 h-2 bg-accent shadow-neon-sm inline-block" />
            <span>&gt; software studio // Belo Horizonte, Brazil</span>
          </div>
          <div className="animate-fadeUp" style={{ animationDelay: "100ms" }}>
            <h1 className="m-0 font-heading font-black uppercase tracking-[0.06em] text-[clamp(34px,5.2vw,68px)] leading-[1.08] animate-glitch [text-shadow:-2px_0_#ff00ff,2px_0_#00d4ff,0_0_20px_rgba(0,255,136,.3)]">
              We turn your idea into a working system<span className="text-accent">_</span>
            </h1>
          </div>
          <p
            className="m-0 text-[17px] leading-[1.75] tracking-wide text-foreground/80 max-w-[56ch] animate-fadeUp [text-shadow:0_0_12px_#000]"
            style={{ animationDelay: "180ms" }}
          >
            We build custom web systems, lead-management CRMs and fast business websites for
            companies that need more than an off-the-shelf template. Next.js, React and
            TypeScript, from design to deploy.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 sm:items-center animate-fadeUp"
            style={{ animationDelay: "260ms" }}
          >
            <ButtonLink href="#contact" variant="default" className="w-full sm:w-auto">
              {ctaLabel}
            </ButtonLink>
            <ButtonLink href="#cases" variant="outline" className="w-full sm:w-auto">
              See our work
            </ButtonLink>
          </div>
          <div
            className="flex gap-6 sm:gap-8 flex-wrap pt-2 animate-fadeUp"
            style={{ animationDelay: "340ms" }}
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="font-heading font-bold text-[26px] text-accent [text-shadow:0_0_10px_rgba(0,255,136,.5)]">
                  {stat.value}
                </span>
                <span className="text-xs uppercase tracking-[0.12em] text-foreground/60">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="animate-fadeUp" style={{ animationDelay: "220ms" }}>
          <div className="relative bg-background/80 border border-accent/30 backdrop-blur-md shadow-neon-lg pt-12 px-7 pb-7 text-[13px] leading-[1.9] animate-floatY">
            <span className="corner-tl" />
            <span className="corner-tr" />
            <span className="corner-bl" />
            <span className="corner-br" />
            <div className="absolute top-0 left-0 right-0 h-[30px] flex items-center gap-1.5 px-3 border-b border-border">
              <span className="w-2 h-2 rounded-full bg-destructive" />
              <span className="w-2 h-2 rounded-full bg-[#ffcc00]" />
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="ml-auto font-label text-xs tracking-widest text-mutedForeground">
                tvtech@bh:~
              </span>
            </div>
            <div className="text-mutedForeground">
              $ tvtech init <span className="text-foreground">your-project</span>
            </div>
            <div className="text-accentTertiary">
              → reading the brief............. <span className="text-accent">ok</span>
            </div>
            <div className="text-accentTertiary">
              → defining architecture......... <span className="text-accent">ok</span>
            </div>
            <div className="text-accentTertiary">
              → stack: <span className="text-foreground">next.js · react · typescript</span>
            </div>
            <div className="text-accentTertiary">
              → design to code................ <span className="text-accent">ok</span>
            </div>
            <div className="text-accentTertiary">
              → deploy &amp; handoff............. <span className="text-accent">ok</span>
            </div>
            <div className="text-mutedForeground mt-2.5">$ status</div>
            <div className="text-accent [text-shadow:0_0_8px_rgba(0,255,136,.5)]">
              system.online = true
              <span className="inline-block w-[9px] h-[15px] bg-accent ml-1 align-middle animate-blink" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

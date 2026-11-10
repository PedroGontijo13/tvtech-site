import ButtonLink from "./ui/ButtonLink";

const STATS = [
  { value: "+40", label: "projetos entregues" },
  { value: "99,9%", label: "uptime em produção" },
  { value: "6 anos", label: "construindo software" },
];

export default function Hero({ ctaLabel }: { ctaLabel: string }) {
  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-grid-pattern bg-grid"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 15% 20%, rgba(0,255,136,.18), transparent 50%), radial-gradient(ellipse at 90% 90%, rgba(0,212,255,.16), transparent 50%), linear-gradient(180deg, transparent 60%, #0a0a0f 100%)",
        }}
      />
      <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-24 grid gap-10 md:gap-14 items-center [grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))]">
        <div className="flex flex-col gap-7">
          <div
            className="font-label text-xs uppercase tracking-[0.25em] text-accentTertiary flex items-center gap-2.5 animate-fadeUp"
            style={{ animationDelay: "0ms" }}
          >
            <span className="w-2 h-2 bg-accent shadow-neon-sm inline-block" />
            <span>&gt; software house // Belo Horizonte, MG</span>
          </div>
          <div className="animate-fadeUp" style={{ animationDelay: "100ms" }}>
            <h1 className="m-0 font-heading font-black uppercase tracking-[0.06em] text-[clamp(34px,5.2vw,68px)] leading-[1.08] animate-glitch [text-shadow:-2px_0_#ff00ff,2px_0_#00d4ff,0_0_20px_rgba(0,255,136,.3)]">
              Transformamos sua ideia em sistema<span className="text-accent">_</span>
            </h1>
          </div>
          <p
            className="m-0 text-[17px] leading-[1.75] tracking-wide text-foreground/70 max-w-[56ch] animate-fadeUp"
            style={{ animationDelay: "180ms" }}
          >
            Desenvolvemos sistemas web sob medida e plataformas SaaS para empresas que
            precisam de mais do que um template pronto. Código próprio, arquitetura
            sólida e entrega contínua.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 sm:items-center animate-fadeUp"
            style={{ animationDelay: "260ms" }}
          >
            <ButtonLink href="#contato" variant="default" className="w-full sm:w-auto">
              {ctaLabel}
            </ButtonLink>
            <ButtonLink href="#cases" variant="outline" className="w-full sm:w-auto">
              Ver cases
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
                <span className="text-[11px] uppercase tracking-[0.18em] text-mutedForeground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="animate-fadeUp" style={{ animationDelay: "220ms" }}>
        <div className="relative bg-muted/30 border border-accent/30 backdrop-blur-md shadow-neon-lg pt-12 px-7 pb-7 text-[13px] leading-[1.9] animate-floatY">
          <span className="corner-tl" />
          <span className="corner-tr" />
          <span className="corner-bl" />
          <span className="corner-br" />
          <div className="absolute top-0 left-0 right-0 h-[30px] flex items-center gap-1.5 px-3 border-b border-border">
            <span className="w-2 h-2 rounded-full bg-destructive" />
            <span className="w-2 h-2 rounded-full bg-[#ffcc00]" />
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="ml-auto font-label text-[11px] tracking-widest text-mutedForeground">
              tvtech@bh:~
            </span>
          </div>
          <div className="text-mutedForeground">
            $ tvtech init <span className="text-foreground">seu-projeto</span>
          </div>
          <div className="text-accentTertiary">
            → analisando briefing............ <span className="text-accent">ok</span>
          </div>
          <div className="text-accentTertiary">
            → definindo arquitetura........... <span className="text-accent">ok</span>
          </div>
          <div className="text-accentTertiary">
            → stack: <span className="text-foreground">next.js · typescript · .net</span>
          </div>
          <div className="text-accentTertiary">
            → design system................... <span className="text-accent">ok</span>
          </div>
          <div className="text-accentTertiary">
            → deploy &amp; monitoramento.......... <span className="text-accent">ok</span>
          </div>
          <div className="text-mutedForeground mt-2.5">$ status</div>
          <div className="text-accent [text-shadow:0_0_8px_rgba(0,255,136,.5)]">
            sistema.online = true
            <span className="inline-block w-[9px] h-[15px] bg-accent ml-1 align-middle animate-blink" />
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

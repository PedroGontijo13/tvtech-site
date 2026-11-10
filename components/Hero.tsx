import ButtonLink from "./ui/ButtonLink";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-end md:items-center">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(90deg, rgba(10,10,15,.86) 0%, rgba(10,10,15,.45) 55%, transparent 100%)" }}
      />
      <div className="relative max-w-6xl mx-auto w-full px-6 pt-28 pb-20 md:py-24">
        <h1 className="m-0 max-w-[24ch] font-heading font-black uppercase leading-[1.02] tracking-[0.02em] text-[clamp(30px,5vw,72px)] animate-glitch [text-shadow:-2px_0_#ff00ff,2px_0_#22d3ee,0_2px_24px_#000]">
          We improve how your business sells, then build the software that runs it<span className="text-accent">_</span>
        </h1>
        <p className="mt-8 mb-10 max-w-[48ch] text-lg leading-[1.7] text-foreground/90 [text-shadow:0_0_16px_#000,0_0_4px_#000]">
          TVTech pairs business strategy with custom software: AI agents, SaaS platforms, CRMs and landing pages. We study your
          whole operation, find what holds sales back, and build what moves it. Scroll into the city and see a funnel work.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
          <ButtonLink href="#demo" variant="default" className="w-full sm:w-auto">
            See a funnel work
          </ButtonLink>
          <ButtonLink href="#work" variant="outline" className="w-full sm:w-auto">
            See our work
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

import Reveal from "./ui/Reveal";

const SERVICES = [
  {
    index: "01",
    title: "Custom web systems",
    description:
      "Internal tools, dashboards and lead-management CRMs built from scratch around your business rules.",
  },
  {
    index: "02",
    title: "Business websites",
    description:
      "Fast Next.js and React sites built for SEO and conversion, not just good looks.",
  },
  {
    index: "03",
    title: "Design to code",
    description:
      "Figma designs turned into production React, matched to the original down to the spacing.",
  },
  {
    index: "04",
    title: "Lead-capture funnels",
    description:
      "Quizzes and landing pages that qualify prospects and hand them to your sales team.",
  },
];

export default function Services() {
  return (
    <section id="services" className="max-w-6xl mx-auto px-6 py-16 md:py-24">
      <Reveal>
        <div className="flex flex-col gap-3.5 mb-10 md:mb-12 max-w-[720px] [text-shadow:0_0_12px_#000]">
          <span className="font-label text-xs uppercase tracking-[0.25em] text-accentTertiary">
            // 01 — Services
          </span>
          <h2 className="m-0 font-heading font-bold uppercase tracking-[0.08em] text-[clamp(26px,3.2vw,38px)] leading-tight text-accent">
            What we build
          </h2>
          <p className="m-0 text-sm leading-[1.75] text-foreground/80">
            Digital products shaped around your process, not the other way around.
          </p>
        </div>
      </Reveal>
      <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))]">
        {SERVICES.map((service, i) => (
          <Reveal key={service.index} delay={i * 90}>
            <div className="chamfer bg-card/90 border border-border p-7 flex flex-col gap-3.5 h-full transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-neon">
              <span className="font-label text-xs tracking-[0.2em] text-accent">[{service.index}]</span>
              <h3 className="m-0 font-heading font-semibold uppercase text-[15px] tracking-wide leading-snug">
                {service.title}
              </h3>
              <p className="m-0 text-[13px] leading-[1.7] text-foreground/65">{service.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

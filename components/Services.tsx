import Reveal from "./ui/Reveal";

const SERVICES = [
  {
    index: "01",
    title: "Desenvolvimento Web sob medida",
    description:
      "Sistemas internos, portais e painéis administrativos construídos do zero para a regra de negócio da sua empresa.",
  },
  {
    index: "02",
    title: "Plataformas SaaS",
    description:
      "Multi-tenant, cobrança recorrente, autenticação e escala. Da primeira versão ao produto maduro.",
  },
  {
    index: "03",
    title: "Landing Pages de alta conversão",
    description:
      "Páginas rápidas, otimizadas para SEO e integradas ao seu CRM. Performance medida, não prometida.",
  },
  {
    index: "04",
    title: "Integração de sistemas e APIs",
    description:
      "Conectamos ERP, gateways de pagamento, e-commerce e serviços de terceiros em um fluxo único e confiável.",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="max-w-6xl mx-auto px-6 py-16 md:py-24">
      <Reveal>
        <div className="flex flex-col gap-3.5 mb-10 md:mb-12 max-w-[720px]">
          <span className="font-label text-xs uppercase tracking-[0.25em] text-accentTertiary">
            // 01 — Serviços
          </span>
          <h2 className="m-0 font-heading font-bold uppercase tracking-[0.08em] text-[clamp(26px,3.2vw,38px)] leading-tight text-accent">
            O que construímos
          </h2>
          <p className="m-0 text-sm leading-[1.75] text-foreground/70">
            Soluções digitais desenhadas para o seu processo — não o contrário.
          </p>
        </div>
      </Reveal>
      <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))]">
        {SERVICES.map((service, i) => (
          <Reveal key={service.index} delay={i * 90}>
            <div className="chamfer bg-card border border-border p-7 flex flex-col gap-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-neon">
              <span className="font-label text-xs tracking-[0.2em] text-accent">[{service.index}]</span>
              <h3 className="m-0 font-heading font-semibold uppercase text-[15px] tracking-wide leading-snug">
                {service.title}
              </h3>
              <p className="m-0 text-[13px] leading-[1.7] text-mutedForeground">{service.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

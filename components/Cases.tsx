import Reveal from "./ui/Reveal";

const CASES = [
  {
    tag: "Sistema web · Logística",
    title: "Painel operacional para transportadora",
    description: "Roteirização, rastreamento em tempo real e integração com ERP. Next.js + .NET.",
    placeholder: "Screenshot do projeto — ERP logístico",
  },
  {
    tag: "SaaS · Saúde",
    title: "Plataforma de agendamento para clínicas",
    description: "Multi-tenant, cobrança recorrente e lembretes via WhatsApp. React + TypeScript.",
    placeholder: "Screenshot do projeto — SaaS de agendamento",
  },
  {
    tag: "Landing page · Educação",
    title: "Captação para curso online",
    description: "Página com CMS próprio (Payload), A/B testing e integração com RD Station.",
    placeholder: "Screenshot do projeto — Landing page",
  },
];

export default function Cases() {
  return (
    <section id="cases" className="max-w-6xl mx-auto px-6 py-16 md:py-24">
      <Reveal>
        <div className="flex flex-col gap-3.5 mb-10 md:mb-12 max-w-[720px]">
          <span className="font-label text-xs uppercase tracking-[0.25em] text-accentTertiary">// 03 — Cases</span>
          <h2 className="m-0 font-heading font-bold uppercase tracking-[0.08em] text-[clamp(26px,3.2vw,38px)] leading-tight text-accent">
            Projetos selecionados
          </h2>
        </div>
      </Reveal>
      <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))]">
        {CASES.map((item, i) => (
          <Reveal key={item.title} delay={i * 100}>
            <a
              href="#contato"
              className="group chamfer flex flex-col bg-card border border-border text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-neon"
            >
              <div className="aspect-[16/10] bg-background border-b border-border flex items-center justify-center px-4 overflow-hidden">
                <span className="text-[11px] uppercase tracking-widest text-mutedForeground text-center transition-transform duration-300 group-hover:scale-105">
                  {item.placeholder}
                </span>
              </div>
              <div className="p-6 flex flex-col gap-2.5">
                <span className="font-label text-[11px] uppercase tracking-[0.2em] text-accentTertiary">
                  {item.tag}
                </span>
                <h3 className="m-0 font-heading font-semibold uppercase text-sm tracking-wide">{item.title}</h3>
                <p className="m-0 text-[13px] leading-[1.7] text-mutedForeground">{item.description}</p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

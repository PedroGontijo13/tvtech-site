import Reveal from "./ui/Reveal";

const STEPS = [
  {
    number: "01",
    title: "Briefing",
    description:
      "Entendemos o problema, mapeamos processos e definimos escopo e prioridades junto com você.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Fluxos, protótipos navegáveis e design system. Validamos a interface antes de escrever código.",
  },
  {
    number: "03",
    title: "Desenvolvimento",
    description:
      "Sprints curtos, testes automatizados e ambiente de homologação para acompanhar cada entrega.",
  },
  {
    number: "04",
    title: "Entrega & Suporte",
    description: "Deploy, monitoramento e evolução contínua. Seu sistema não para quando o projeto termina.",
  },
];

export default function Process() {
  return (
    <section id="processo" className="border-y border-border bg-[#0e0e16]">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col gap-3.5 mb-10 md:mb-14 max-w-[720px]">
            <span className="font-label text-xs uppercase tracking-[0.25em] text-accentTertiary">
              // 02 — Processo
            </span>
            <h2 className="m-0 font-heading font-bold uppercase tracking-[0.08em] text-[clamp(26px,3.2vw,38px)] leading-tight text-accent">
              Como funciona
            </h2>
            <p className="m-0 text-sm leading-[1.75] text-foreground/70">
              Quatro etapas, entregas semanais e acesso ao repositório desde o primeiro dia.
            </p>
          </div>
        </Reveal>
        <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))]">
          {STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 90}>
              <div className="relative flex flex-col gap-4.5 p-7 border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:border-accentTertiary hover:shadow-neon-tertiary">
                <span className="absolute -top-px -left-px w-2.5 h-2.5 border-accentTertiary border-solid [border-width:2px_0_0_2px]" />
                <span className="font-heading font-black text-4xl text-accentTertiary [text-shadow:0_0_10px_rgba(0,212,255,.5)] leading-none">
                  {step.number}
                </span>
                <h3 className="m-0 font-heading font-semibold uppercase text-sm tracking-wide">{step.title}</h3>
                <p className="m-0 text-[13px] leading-[1.7] text-mutedForeground">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

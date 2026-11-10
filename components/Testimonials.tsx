import Reveal from "./ui/Reveal";

const TESTIMONIALS = [
  {
    quote:
      "A TVTech entendeu nossa operação antes de propor qualquer tela. O sistema substituiu três planilhas e o retrabalho da equipe caiu pela metade.",
    name: "Nome do cliente",
    role: "Diretor de operações · Transportadora",
  },
  {
    quote:
      "Lançamos o SaaS em quatro meses com cobrança, onboarding e painel administrativo funcionando. Comunicação clara em todas as sprints.",
    name: "Nome do cliente",
    role: "Fundadora · Healthtech",
  },
  {
    quote:
      "A landing page carregou em menos de um segundo e a taxa de conversão dobrou em relação à versão anterior. Suporte rápido depois da entrega.",
    name: "Nome do cliente",
    role: "Gerente de marketing · Edtech",
  },
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="max-w-6xl mx-auto px-6 py-16 md:py-24">
      <Reveal>
        <div className="flex flex-col gap-3.5 mb-10 md:mb-12 max-w-[720px]">
          <span className="font-label text-xs uppercase tracking-[0.25em] text-accentTertiary">
            // 05 — Depoimentos
          </span>
          <h2 className="m-0 font-heading font-bold uppercase tracking-[0.08em] text-[clamp(26px,3.2vw,38px)] leading-tight text-accent">
            O que dizem nossos clientes
          </h2>
        </div>
      </Reveal>
      <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name + t.role} delay={i * 100}>
            <figure className="relative m-0 bg-muted/30 border border-accent/25 backdrop-blur-md p-8 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-neon">
              <span className="corner-tl" />
              <span className="corner-br" />
              <span className="font-heading text-[32px] leading-none text-accent [text-shadow:0_0_10px_rgba(0,255,136,.5)]">
                &quot;
              </span>
              <blockquote className="m-0 text-sm leading-[1.8] text-foreground/80">{t.quote}</blockquote>
              <figcaption className="flex flex-col gap-0.5">
                <span className="font-heading text-xs uppercase tracking-wide">{t.name}</span>
                <span className="text-xs text-mutedForeground">{t.role}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

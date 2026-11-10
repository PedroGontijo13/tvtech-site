import Reveal from "./ui/Reveal";

const STACK = [
  { name: "Next.js", role: "framework" },
  { name: "React", role: "interface" },
  { name: "TypeScript", role: "linguagem" },
  { name: "Node.js", role: "backend" },
  { name: ".NET", role: "backend" },
  { name: "Payload CMS", role: "conteúdo" },
  { name: "Tailwind CSS", role: "estilo" },
];

export default function TechStack() {
  return (
    <section id="stack" className="border-y border-border bg-[#0e0e16]">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col gap-3.5 mb-10 md:mb-12 max-w-[720px]">
            <span className="font-label text-xs uppercase tracking-[0.25em] text-accentTertiary">
              // 04 — Stack
            </span>
            <h2 className="m-0 font-heading font-bold uppercase tracking-[0.08em] text-[clamp(26px,3.2vw,38px)] leading-tight text-accent">
              Tecnologias que usamos
            </h2>
            <p className="m-0 text-sm leading-[1.75] text-foreground/70">
              Stack moderna, tipada e com comunidade ativa — para o seu sistema durar.
            </p>
          </div>
        </Reveal>
        <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr))]">
          {STACK.map((item, i) => (
            <Reveal key={item.name} delay={i * 60}>
              <div className="chamfer-sm flex flex-col items-center justify-center gap-2.5 py-7 px-4 border border-border bg-background transition-all duration-200 hover:border-accentTertiary hover:shadow-neon-tertiary hover:-translate-y-1">
                <span className="font-heading font-bold text-[15px] text-center">{item.name}</span>
                <span className="font-label text-[11px] tracking-widest uppercase text-mutedForeground">
                  {item.role}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

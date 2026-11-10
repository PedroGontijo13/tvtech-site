const NAV_LINKS = [
  { href: "#servicos", label: "Serviços" },
  { href: "#processo", label: "Como funciona" },
  { href: "#cases", label: "Cases" },
  { href: "#stack", label: "Stack" },
];

const SOCIAL_LINKS = ["LinkedIn", "Instagram", "GitHub"];

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-8 grid gap-10 [grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))]">
        <div className="flex flex-col gap-4">
          <a href="#topo" className="flex items-center gap-2.5 text-foreground">
            <span className="chamfer-sm w-[30px] h-[30px] border-2 border-accent grid place-items-center font-heading font-black text-[13px] text-accent">
              TV
            </span>
            <span className="font-heading font-bold tracking-widest text-sm uppercase">TVTech</span>
          </a>
          <p className="m-0 text-[13px] leading-[1.7] text-mutedForeground max-w-[36ch]">
            Software house especializada em sistemas web sob medida e plataformas SaaS.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-label text-[11px] uppercase tracking-[0.2em] text-accentTertiary">Navegação</span>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-[13px] text-foreground/70 hover:text-accent">
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-label text-[11px] uppercase tracking-[0.2em] text-accentTertiary">Contato</span>
          <a href="mailto:contato@tvtech.com.br" className="text-[13px] text-foreground/70 hover:text-accent">
            contato@tvtech.com.br
          </a>
          <span className="text-[13px] text-foreground/70">+55 (31) 9 9999-9999</span>
          <span className="text-[13px] text-foreground/70 leading-relaxed">Belo Horizonte — MG, Brasil</span>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-label text-[11px] uppercase tracking-[0.2em] text-accentTertiary">Social</span>
          {SOCIAL_LINKS.map((label) => (
            <a key={label} href="#" className="text-[13px] text-foreground/70 hover:text-accent">
              {label}
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between gap-3 flex-wrap font-label text-[11px] tracking-widest text-mutedForeground">
          <span>© 2026 TVTech. Todos os direitos reservados.</span>
          <span>CNPJ 00.000.000/0001-00</span>
        </div>
      </div>
    </footer>
  );
}

import ButtonLink from "./ui/ButtonLink";
import Reveal from "./ui/Reveal";

export default function CtaSection({ ctaLabel }: { ctaLabel: string }) {
  return (
    <section
      id="contato"
      className="relative overflow-hidden border-t border-border bg-[#0e0e16] bg-grid-pattern-cyan bg-grid"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(0,255,136,.2), transparent 60%), radial-gradient(ellipse at 100% 0%, rgba(255,0,255,.12), transparent 50%)",
        }}
      />
      <div className="relative max-w-3xl mx-auto px-6 py-20 md:py-32 flex flex-col items-center text-center gap-7">
        <Reveal className="flex flex-col items-center gap-7 w-full">
          <span className="font-label text-xs uppercase tracking-[0.25em] text-accentTertiary">
            // 06 — Contato
          </span>
          <h2 className="m-0 font-heading font-black uppercase tracking-[0.06em] text-[clamp(28px,4.4vw,56px)] leading-[1.12] [text-shadow:-2px_0_#ff00ff,2px_0_#00d4ff,0_0_20px_rgba(0,255,136,.3)]">
            Pronto para tirar sua ideia do papel?
          </h2>
          <p className="m-0 text-base leading-[1.75] text-foreground/70 max-w-[52ch]">
            Conte o que você precisa. Respondemos em até 24 horas com uma proposta inicial e os próximos passos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
            <ButtonLink href="mailto:contato@tvtech.com.br" variant="default" className="px-9 py-[18px] w-full sm:w-auto">
              {ctaLabel}
            </ButtonLink>
            <ButtonLink href="https://wa.me/5531999999999" variant="secondary" className="w-full sm:w-auto">
              WhatsApp
            </ButtonLink>
          </div>
          <span className="font-label text-xs tracking-widest text-mutedForeground">
            contato@tvtech.com.br · +55 (31) 9 9999-9999
          </span>
        </Reveal>
      </div>
    </section>
  );
}

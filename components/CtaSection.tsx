import ButtonLink from "./ui/ButtonLink";
import Reveal from "./ui/Reveal";

export const CONTACT_URL = "https://www.linkedin.com/in/pedro-gontijo-b08989204";

export default function CtaSection({ ctaLabel }: { ctaLabel: string }) {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-border">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgba(10,10,15,.8), transparent 70%), radial-gradient(ellipse at 50% 100%, rgba(0,255,136,.12), transparent 60%)",
        }}
      />
      <div className="relative max-w-3xl mx-auto px-6 py-20 md:py-32 flex flex-col items-center text-center gap-7">
        <Reveal className="flex flex-col items-center gap-7 w-full">
          <span className="font-label text-xs uppercase tracking-[0.25em] text-accentTertiary">
            // 05 — Contact
          </span>
          <h2 className="m-0 font-heading font-black uppercase tracking-[0.06em] text-[clamp(28px,4.4vw,56px)] leading-[1.12] [text-shadow:-2px_0_#ff00ff,2px_0_#00d4ff,0_0_20px_rgba(0,255,136,.3)]">
            Ready to get your idea off the ground?
          </h2>
          <p className="m-0 text-base leading-[1.75] text-foreground/80 max-w-[52ch] [text-shadow:0_0_12px_#000]">
            Tell us what you need. We will come back with questions and next steps.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
            <ButtonLink href={CONTACT_URL} variant="default" className="px-9 py-[18px] w-full sm:w-auto">
              {ctaLabel}
            </ButtonLink>
          </div>
          <span className="font-label text-xs tracking-widest text-foreground/60">
            Founders: Pedro Gontijo (CTO) · Matheus Vaz
          </span>
        </Reveal>
      </div>
    </section>
  );
}

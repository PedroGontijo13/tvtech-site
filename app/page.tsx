import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Cases from "@/components/Cases";
import TechStack from "@/components/TechStack";
import Testimonials from "@/components/Testimonials";
import CtaSection from "@/components/CtaSection";
import SiteFooter from "@/components/SiteFooter";

const CTA_LABEL = "Fale conosco";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <SiteHeader ctaLabel={CTA_LABEL} />
      <Hero ctaLabel={CTA_LABEL} />
      <Services />
      <Process />
      <Cases />
      <TechStack />
      <Testimonials />
      <CtaSection ctaLabel={CTA_LABEL} />
      <SiteFooter />
    </div>
  );
}

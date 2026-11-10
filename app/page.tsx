import dynamic from "next/dynamic";
import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Cases from "@/components/Cases";
import TechStack from "@/components/TechStack";
import CtaSection from "@/components/CtaSection";
import SiteFooter from "@/components/SiteFooter";

// WebGL scene only runs in the browser
const CityScene = dynamic(() => import("@/components/CityScene"), { ssr: false });

const CTA_LABEL = "Get in touch";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <CityScene />
      <SiteHeader ctaLabel={CTA_LABEL} />
      <main>
        <Hero ctaLabel={CTA_LABEL} />
        <Services />
        <Process />
        <Cases />
        <TechStack />
        <CtaSection ctaLabel={CTA_LABEL} />
      </main>
      <SiteFooter />
    </div>
  );
}

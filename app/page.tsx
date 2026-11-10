import dynamic from "next/dynamic";
import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import PipelineDemo from "@/components/PipelineDemo";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import SiteFooter from "@/components/SiteFooter";

// WebGL scene only runs in the browser
const CityScene = dynamic(() => import("@/components/CityScene"), { ssr: false });

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <CityScene />
      <SiteHeader ctaLabel="Get in touch" />
      <main>
        <Hero />
        <PipelineDemo />
        <Services />
        <Work />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}

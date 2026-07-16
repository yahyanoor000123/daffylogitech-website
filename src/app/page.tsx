import { Capabilities } from "@/components/home/capabilities";
import { FinalCta } from "@/components/home/final-cta";
import { GlobalPresence } from "@/components/home/global-presence";
import { Hero } from "@/components/home/hero";
import { IntegrationBand } from "@/components/home/integration-band";
import { ProductShowcase } from "@/components/home/product-showcase";
import { Projects } from "@/components/home/projects";

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntegrationBand />
      <Capabilities />
      <ProductShowcase />
      <GlobalPresence />
      <Projects />
      <FinalCta />
    </>
  );
}

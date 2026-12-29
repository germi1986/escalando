import { Comparison } from "@/src/components/landing/Comparison";
import { ControlDiagram } from "@/src/components/landing/ControlDiagram";
import { Faq } from "@/src/components/landing/Faq";
import { FeatureBento } from "@/src/components/landing/FeatureBento";
import { FinalCta } from "@/src/components/landing/FinalCta";
import { Hero } from "@/src/components/landing/Hero";
import { IndustryExamples } from "@/src/components/landing/IndustryExamples";
import { LandingEffects } from "@/src/components/landing/LandingEffects";
import { MetaCalculator } from "@/src/components/landing/MetaCalculator";
import { Pricing } from "@/src/components/landing/Pricing";
import { PublicShell } from "@/src/components/landing/PublicShell";
import { TrustStrip } from "@/src/components/landing/TrustStrip";

export default function HomePage() {
  return (
    <PublicShell home>
      <main id="top" className="relative pt-16">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[680px] bg-dot-grid z-0"
          aria-hidden="true"
        />
        <Hero />
        <TrustStrip />
        <IndustryExamples />
        <MetaCalculator />
        <FeatureBento />
        <ControlDiagram />
        <Comparison />
        <Pricing />
        <Faq>
          <FinalCta />
        </Faq>
      </main>
      <LandingEffects />
    </PublicShell>
  );
}

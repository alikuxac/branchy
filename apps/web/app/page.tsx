import { Navbar } from "@/components/landing/navbar";
import { HeroSection } from "@/components/landing/hero-section";
import { MetricsTicker } from "@/components/landing/metrics-ticker";
import { FeatureBento } from "@/components/landing/feature-bento";
import { HowItWorks } from "@/components/landing/how-it-works";
import { TerminalPreview } from "@/components/landing/terminal-preview";
import { AlphaAccess } from "@/components/landing/pricing-matrix";
import { FAQSection } from "@/components/landing/faq-section";
import { Footer } from "@/components/landing/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Branchy — Personal finance for every what-if",
  description:
    "Try personal spending decisions in separate branches and compare their cash-flow impact. Explore Branchy's open-source alpha with sample data.",
};

export default function Home() {
  return (
    <div className="landing">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <MetricsTicker />
        <FeatureBento />
        <HowItWorks />
        <TerminalPreview />
        <AlphaAccess />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}

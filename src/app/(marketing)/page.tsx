import LandingHero from "@/components/landing/hero/LandingHero";
import ContinentLensSection from "@/components/landing/continent/section/ContinentLensSection";
import HubProof from "@/components/landing/proof/section/HubProof";
import ManifestoSection from "@/components/landing/manifesto/section/ManifestoSection";
import LensesSection from "@/components/landing/lenses/section/LensesSection";
import InsideSection from "@/components/landing/inside/section/InsideSection";
import ProductShowcase from "@/components/landing/product/section/ProductShowcase";
import ProcessSection from "@/components/landing/process/section/ProcessSection";
import VoicesSection from "@/components/landing/voices/section/VoicesSection";
import MomentumSection from "@/components/landing/momentum/section/MomentumSection";
import PathsSection from "@/components/landing/paths/section/PathsSection";
import JournalSection from "@/components/landing/journal/section/JournalSection";
import FaqSection from "@/components/landing/faq/section/FaqSection";
import ClosingSection from "@/components/landing/closing/ClosingSection";

export default function MarketingHomePage() {
  return (
    <main id="top" className="lens-theme-dark bg-tsl-black text-tsl-white">
      <LandingHero />
      <ContinentLensSection />
      <HubProof />
      <ManifestoSection />
      <LensesSection />
      <InsideSection />
      <ProductShowcase />
      <ProcessSection />
      <VoicesSection />
      <MomentumSection />
      <PathsSection />
      <JournalSection />
      <FaqSection />
      <ClosingSection />
    </main>
  );
}

import LandingHero from "@/components/landing/hero/LandingHero";
import HubProof from "@/components/landing/proof/section/HubProof";
import LensesSection from "@/components/landing/lenses/section/LensesSection";
import InsideSection from "@/components/landing/inside/section/InsideSection";
import ProductShowcase from "@/components/landing/product/section/ProductShowcase";
import VoicesSection from "@/components/landing/voices/section/VoicesSection";
import PathsSection from "@/components/landing/paths/section/PathsSection";
import JournalSection from "@/components/landing/journal/section/JournalSection";
import FaqSection from "@/components/landing/faq/section/FaqSection";
import ClosingSection from "@/components/landing/closing/ClosingSection";

export default function MarketingHomePage() {
  return (
    <main id="top" className="lens-theme-dark bg-tsl-black text-tsl-white">
      <LandingHero />
      <HubProof />
      <LensesSection />
      <InsideSection />
      <ProductShowcase />
      <VoicesSection />
      <PathsSection />
      <JournalSection />
      <FaqSection />
      <ClosingSection />
    </main>
  );
}

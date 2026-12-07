import LandingHero from "@/components/landing/hero/LandingHero";
import HubProof from "@/components/landing/proof/section/HubProof";
import ManifestoSection from "@/components/landing/manifesto/section/ManifestoSection";
import LensesSection from "@/components/landing/lenses/section/LensesSection";
import JournalSection from "@/components/landing/journal/section/JournalSection";
import FaqSection from "@/components/landing/faq/section/FaqSection";
import ClosingSection from "@/components/landing/closing/ClosingSection";

export default function MarketingHomePage() {
  return (
    <main id="top" className="lens-theme-dark bg-tsl-black text-tsl-white">
      <LandingHero />
      <HubProof />
      <ManifestoSection />
      <LensesSection />
      <JournalSection />
      <FaqSection />
      <ClosingSection />
    </main>
  );
}

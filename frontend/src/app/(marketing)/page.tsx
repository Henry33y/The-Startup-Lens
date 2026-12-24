import LandingHero from "@/components/landing/hero/LandingHero";
import HubProof from "@/components/landing/proof/section/HubProof";
import ManifestoSection from "@/components/landing/manifesto/section/ManifestoSection";
import LensesSection from "@/components/landing/lenses/section/LensesSection";
import JournalSection from "@/components/landing/journal/section/JournalSection";
import FaqSection from "@/components/landing/faq/section/FaqSection";
import ClosingSection from "@/components/landing/closing/ClosingSection";
import {
  fetchPublicBuilderJourneys,
  fetchPublicBuilders,
  fetchPublicFounderDrops,
  fetchPublicStartups,
  fetchPublicStories,
} from "@/lib/api/public";

export default async function MarketingHomePage() {
  const [builders, startups, stories, drops] = await Promise.all([
    fetchPublicBuilders(),
    fetchPublicStartups(),
    fetchPublicStories(),
    fetchPublicFounderDrops(),
  ]);

  const primaryBuilder = builders.find((builder) => builder.featured) ?? builders[0];
  const journeys = primaryBuilder
    ? await fetchPublicBuilderJourneys(primaryBuilder.username)
    : [];
  const featuredStory = stories.find((story) => story.featured) ?? stories[0];
  const hubCount = new Set([
    ...builders.flatMap((builder) => (builder.city ? [builder.city] : [])),
    ...startups.flatMap((startup) => (startup.city ? [startup.city] : [])),
  ]).size;

  return (
    <main id="top" className="lens-theme-dark bg-tsl-black text-tsl-white">
      <LandingHero
        builders={builders}
        startups={startups}
        stories={stories}
        drops={drops}
      />
      <HubProof builders={builders} startups={startups} />
      <ManifestoSection />
      <LensesSection
        story={featuredStory}
        builder={primaryBuilder}
        journeys={journeys}
        drop={drops[0]}
      />
      <JournalSection stories={stories} />
      <FaqSection />
      <ClosingSection
        builders={builders.length}
        startups={startups.length}
        hubs={hubCount}
      />
    </main>
  );
}

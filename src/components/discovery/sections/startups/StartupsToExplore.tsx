import DiscoveryCard from "@/components/discovery/cards/components/DiscoveryCard";
import { toStartupEntry } from "@/components/discovery/cards/model/discoveryEntries";
import SectionHeading from "@/components/shared/section-heading/SectionHeading";
import type { StoryStartup } from "@/data/startupsStoryData";

const VISIBLE_STARTUPS = 3;

interface StartupsToExploreProps {
  startups: StoryStartup[];
}

export default function StartupsToExplore({
  startups,
}: StartupsToExploreProps) {
  const displayStartups = startups.slice(1, 1 + VISIBLE_STARTUPS);

  if (displayStartups.length === 0) return null;

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <SectionHeading
          eyebrow="Ventures"
          title="Startups to explore."
          description="Early ventures documented from the ground, long before the market catches on."
          action={{
            label: `View all startups (${startups.length})`,
            href: "/startups",
          }}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {displayStartups.map((startup, index) => (
            <DiscoveryCard
              key={startup.id}
              entry={toStartupEntry(startup)}
              index={index}
              priority={index < 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

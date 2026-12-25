import DiscoveryCard from "@/components/discovery/cards/components/DiscoveryCard";
import {
  toBuilderEntry,
  toStartupEntry,
  toStoryEntry,
  type DiscoveryEntry,
} from "@/components/discovery/cards/model/discoveryEntries";
import SectionHeading from "@/components/shared/section-heading/SectionHeading";
import type { Builder, Story } from "@/types";
import type { PublicStartup } from "@/lib/api/public";

interface DiscoverySpotlightProps {
  builders: Builder[];
  startups: PublicStartup[];
  stories: Story[];
}

export default function DiscoverySpotlight({
  builders,
  startups,
  stories,
}: DiscoverySpotlightProps) {
  const builder = builders.find((item) => item.featured) ?? builders[0];
  const startup = startups.find((item) => item.featured) ?? startups[0];
  const story = stories.find((item) => item.featured) ?? stories[0];

  const entries: DiscoveryEntry[] = [];

  if (builder) entries.push(toBuilderEntry(builder));
  if (startup) entries.push(toStartupEntry(startup));
  if (story) entries.push(toStoryEntry(story));

  if (entries.length === 0) return null;

  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <SectionHeading
          eyebrow="On the lens"
          title="In the frame."
          description="One builder, one venture, and one story picked from this week's index."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {entries.map((entry, index) => (
            <DiscoveryCard
              key={`${entry.kind}-${entry.id}`}
              entry={entry}
              index={index}
              priority={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

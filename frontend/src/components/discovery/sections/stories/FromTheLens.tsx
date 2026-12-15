import DiscoveryCard from "@/components/discovery/cards/components/DiscoveryCard";
import { toStoryEntry } from "@/components/discovery/cards/model/discoveryEntries";
import SectionHeading from "@/components/shared/section-heading/SectionHeading";
import type { Story } from "@/types";

const VISIBLE_STORIES = 3;

interface FromTheLensProps {
  stories: Story[];
}

export default function FromTheLens({ stories }: FromTheLensProps) {
  const featuredId = stories.find((story) => story.featured)?.id;
  const remaining = stories.filter((story) => story.id !== featuredId);
  const pool = remaining.length > 0 ? remaining : stories;
  const displayStories = pool.slice(0, VISIBLE_STORIES);

  if (displayStories.length === 0) return null;

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <SectionHeading
          eyebrow="Dispatches"
          title="From the lens."
          description="In-depth reporting and raw accounts of building across the continent."
          action={{
            label: `Read all stories (${stories.length})`,
            href: "/stories",
          }}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {displayStories.map((story, index) => (
            <DiscoveryCard
              key={story.id}
              entry={toStoryEntry(story)}
              index={index}
              priority={false}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

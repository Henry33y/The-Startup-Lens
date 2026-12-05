import type { Builder, Story } from "@/types";
import type { StoryStartup } from "@/data/startupsStoryData";

export type DiscoveryEntryKind = "Builder" | "Startup" | "Story";

export interface DiscoveryEntry {
  id: string;
  kind: DiscoveryEntryKind;
  title: string;
  subtitle: string;
  summary: string;
  imageUrl: string;
  href: string;
  meta: string;
  tags: string[];
}

const TAG_LIMIT = 2;

function locationLabel(city: string | undefined, country: string): string {
  return city ? `${city}, ${country}` : country;
}

// Search spans three record types, so results are flattened into one card
// shape. Each mapper stays next to the domain fields it reads, and the grid
// stays visually consistent across builders, ventures, and stories.
export function toBuilderEntry(builder: Builder): DiscoveryEntry {
  return {
    id: builder.id,
    kind: "Builder",
    title: builder.displayName,
    subtitle: `${builder.role} at ${builder.startupName}`,
    summary: builder.bio,
    imageUrl: builder.avatarUrl,
    href: `/builders/${builder.username}`,
    meta: locationLabel(builder.city, builder.country),
    tags: builder.skills.slice(0, TAG_LIMIT),
  };
}

export function toStartupEntry(startup: StoryStartup): DiscoveryEntry {
  const categories = [
    startup.category,
    ...(startup.additionalCategories ?? []),
  ];

  return {
    id: startup.id,
    kind: "Startup",
    title: startup.name,
    subtitle: startup.stage,
    summary: startup.oneLiner,
    imageUrl: startup.coverImageUrl,
    href: `/startups/${startup.slug}`,
    meta: locationLabel(startup.city, startup.country),
    tags: categories.slice(0, TAG_LIMIT),
  };
}

export function toStoryEntry(story: Story): DiscoveryEntry {
  return {
    id: story.id,
    kind: "Story",
    title: story.title,
    subtitle: `By ${story.author.name}`,
    summary: story.excerpt,
    imageUrl: story.coverImageUrl,
    href: `/stories/${story.slug}`,
    meta: `${story.readingTime} min read`,
    tags: [story.category],
  };
}

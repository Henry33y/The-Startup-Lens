import { DEMO_BUILDERS } from "@/data/demo/builders";
import { DEMO_FOUNDER_DROPS } from "@/data/demo/founder-drops";
import { DEMO_STARTUPS } from "@/data/demo/startups";
import { DEMO_STORIES } from "@/data/demo/stories";

export interface CommandItem {
  id: string;
  title: string;
  meta: string;
  kind: string;
  href: string;
}

const STORY_ITEMS: CommandItem[] = DEMO_STORIES.map((story) => ({
  id: `story-${story.id}`,
  title: story.title,
  meta: `${story.category} · ${story.readingTime} min read`,
  kind: "Story",
  href: `/stories/${story.slug}`,
}));

const BUILDER_ITEMS: CommandItem[] = DEMO_BUILDERS.map((builder) => ({
  id: `builder-${builder.id}`,
  title: builder.displayName,
  meta: `${builder.role} · ${builder.city}, ${builder.country}`,
  kind: "Builder",
  href: `/builders/${builder.username}`,
}));

const STARTUP_ITEMS: CommandItem[] = DEMO_STARTUPS.map((startup) => ({
  id: `startup-${startup.id}`,
  title: startup.name,
  meta: `${startup.category} · ${startup.city} · ${startup.stage}`,
  kind: "Startup",
  href: `/startups/${startup.slug}`,
}));

const DROP_ITEMS: CommandItem[] = DEMO_FOUNDER_DROPS.map((drop) => ({
  id: `drop-${drop.id}`,
  title: drop.title,
  meta: `${drop.founderName} · ${drop.duration}`,
  kind: "Drop",
  href: `/founder-drops/${drop.slug}`,
}));

export const COMMAND_ITEMS: CommandItem[] = [
  ...STARTUP_ITEMS,
  ...BUILDER_ITEMS,
  ...STORY_ITEMS,
  ...DROP_ITEMS,
];

export const MAX_COMMAND_RESULTS = 5;
export const EMPTY_RESULTS_LABEL =
  "No signal on that frequency. Try a city, a founder, or a startup.";
export const COMMAND_PLACEHOLDER =
  "Search a builder, startup, story, or city...";

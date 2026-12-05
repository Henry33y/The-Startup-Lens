import type { Builder, Story } from "@/types";
import type { StoryStartup } from "@/data/startupsStoryData";

export const DISCOVERY_FOCUSES = [
  "all",
  "builders",
  "startups",
  "stories",
] as const;

export type DiscoveryFocus = (typeof DISCOVERY_FOCUSES)[number];

export interface DiscoveryState {
  query: string;
  focus: DiscoveryFocus;
}

export interface DiscoveryIndex {
  builders: Builder[];
  startups: StoryStartup[];
  stories: Story[];
}

export interface DiscoveryResults {
  builders: Builder[];
  startups: StoryStartup[];
  stories: Story[];
  total: number;
}

export interface DiscoveryParams {
  q?: string;
  focus?: string;
}

function parseFocus(value: string | undefined): DiscoveryFocus {
  const normalized = (value ?? "").toLowerCase();
  return DISCOVERY_FOCUSES.find((focus) => focus === normalized) ?? "all";
}

// The server normalizes the URL once so a shared /discover link paints the
// same filtered index on the first render. Without this the client would show
// the curated view for a frame before the query state catches up.
export function normalizeDiscoveryState(
  params: DiscoveryParams
): DiscoveryState {
  return {
    query: params.q ?? "",
    focus: parseFocus(params.focus),
  };
}

function matchesBuilder(builder: Builder, query: string): boolean {
  return (
    builder.displayName.toLowerCase().includes(query) ||
    builder.role.toLowerCase().includes(query) ||
    builder.startupName.toLowerCase().includes(query) ||
    builder.bio.toLowerCase().includes(query) ||
    builder.country.toLowerCase().includes(query) ||
    (builder.city ?? "").toLowerCase().includes(query) ||
    builder.skills.some((skill) => skill.toLowerCase().includes(query))
  );
}

function matchesStartup(startup: StoryStartup, query: string): boolean {
  const categoryMatches =
    startup.category.toLowerCase().includes(query) ||
    (startup.additionalCategories ?? []).some((category) =>
      category.toLowerCase().includes(query)
    );

  return (
    startup.name.toLowerCase().includes(query) ||
    startup.oneLiner.toLowerCase().includes(query) ||
    startup.everydayReality.toLowerCase().includes(query) ||
    startup.city.toLowerCase().includes(query) ||
    startup.country.toLowerCase().includes(query) ||
    startup.stage.toLowerCase().includes(query) ||
    categoryMatches ||
    startup.founders.some(
      (founder) =>
        founder.name.toLowerCase().includes(query) ||
        founder.role.toLowerCase().includes(query) ||
        founder.context.toLowerCase().includes(query)
    ) ||
    startup.needsRightNow.some((need) =>
      need.toLowerCase().includes(query)
    )
  );
}

function matchesStory(story: Story, query: string): boolean {
  return (
    story.title.toLowerCase().includes(query) ||
    story.excerpt.toLowerCase().includes(query) ||
    story.category.toLowerCase().includes(query) ||
    story.author.name.toLowerCase().includes(query) ||
    story.author.role.toLowerCase().includes(query)
  );
}

export function searchDiscovery(
  index: DiscoveryIndex,
  state: DiscoveryState
): DiscoveryResults {
  const query = state.query.trim().toLowerCase();
  const includeBuilders = state.focus === "all" || state.focus === "builders";
  const includeStartups = state.focus === "all" || state.focus === "startups";
  const includeStories = state.focus === "all" || state.focus === "stories";

  const builders = includeBuilders
    ? index.builders.filter(
        (builder) => query === "" || matchesBuilder(builder, query)
      )
    : [];

  const startups = includeStartups
    ? index.startups.filter(
        (startup) => query === "" || matchesStartup(startup, query)
      )
    : [];

  const stories = includeStories
    ? index.stories.filter(
        (story) => query === "" || matchesStory(story, query)
      )
    : [];

  return {
    builders,
    startups,
    stories,
    total: builders.length + startups.length + stories.length,
  };
}

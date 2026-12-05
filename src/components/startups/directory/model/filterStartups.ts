import {
  COUNTRIES,
  JOURNEY_STAGES,
  SECTOR_CATEGORIES,
  type JourneyStage,
  type SectorCategory,
  type StoryStartup,
} from "@/data/startupsStoryData";

export const ALL_CATEGORIES: SectorCategory = "All Ideas";
export const ALL_COUNTRIES = "All Countries";
export const ALL_STAGES = "All Stages";

export type StageFilter = JourneyStage | typeof ALL_STAGES;

export interface StartupFilterState {
  query: string;
  category: SectorCategory;
  country: string;
  stage: StageFilter;
}

export interface StartupFilterParams {
  q?: string;
  category?: string;
  country?: string;
  stage?: string;
}

function parseCategory(value: string | undefined): SectorCategory {
  return (
    SECTOR_CATEGORIES.find(
      (category) => category.toLowerCase() === (value ?? "").toLowerCase()
    ) ?? ALL_CATEGORIES
  );
}

function parseCountry(value: string | undefined): string {
  return (
    COUNTRIES.find(
      (country) => country.name.toLowerCase() === (value ?? "").toLowerCase()
    )?.name ?? ALL_COUNTRIES
  );
}

function parseStage(value: string | undefined): StageFilter {
  return (
    JOURNEY_STAGES.find(
      (stage) => stage.stage.toLowerCase() === (value ?? "").toLowerCase()
    )?.stage ?? ALL_STAGES
  );
}

// The page reads query params on the server and hands the normalized state to
// the client, so a shared link renders the same filtered grid without a flash
// of the unfiltered list.
export function normalizeStartupFilters(
  params: StartupFilterParams
): StartupFilterState {
  return {
    query: params.q ?? "",
    category: parseCategory(params.category),
    country: parseCountry(params.country),
    stage: parseStage(params.stage),
  };
}

export function filterStartups(
  startups: StoryStartup[],
  filters: StartupFilterState
): StoryStartup[] {
  const query = filters.query.trim().toLowerCase();

  return startups.filter((startup) => {
    if (filters.category !== ALL_CATEGORIES) {
      const matchesPrimary = startup.category === filters.category;
      const matchesAdditional =
        startup.additionalCategories?.includes(filters.category) ?? false;
      if (!matchesPrimary && !matchesAdditional) return false;
    }

    if (
      filters.country !== ALL_COUNTRIES &&
      startup.country.toLowerCase() !== filters.country.toLowerCase()
    ) {
      return false;
    }

    if (filters.stage !== ALL_STAGES && startup.stage !== filters.stage) {
      return false;
    }

    if (query === "") return true;

    return (
      startup.name.toLowerCase().includes(query) ||
      startup.oneLiner.toLowerCase().includes(query) ||
      startup.everydayReality.toLowerCase().includes(query) ||
      startup.city.toLowerCase().includes(query) ||
      startup.country.toLowerCase().includes(query) ||
      startup.founders.some(
        (founder) =>
          founder.name.toLowerCase().includes(query) ||
          founder.role.toLowerCase().includes(query) ||
          founder.context.toLowerCase().includes(query)
      )
    );
  });
}

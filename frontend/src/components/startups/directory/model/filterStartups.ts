import type { PublicStartup } from "@/lib/api/public";
import {
  ALL_CATEGORIES,
  ALL_COUNTRIES,
  ALL_STAGES,
  SECTOR_CATEGORIES,
  STARTUP_STAGES,
  type StartupStage,
} from "@/data/startupTaxonomy";
import type { Category } from "@/types";

export { ALL_CATEGORIES, ALL_COUNTRIES, ALL_STAGES };

export type CategoryFilter = Category | typeof ALL_CATEGORIES;
export type StageFilter = StartupStage | typeof ALL_STAGES;

export interface StartupFilterState {
  query: string;
  category: CategoryFilter;
  country: string;
  stage: StageFilter;
}

export interface StartupFilterParams {
  q?: string;
  category?: string;
  country?: string;
  stage?: string;
}

function parseCategory(value: string | undefined): CategoryFilter {
  return (
    SECTOR_CATEGORIES.find(
      (category) => category.toLowerCase() === (value ?? "").toLowerCase()
    ) ?? ALL_CATEGORIES
  );
}

function parseCountry(value: string | undefined): string {
  const trimmed = (value ?? "").trim();
  return trimmed === "" ? ALL_COUNTRIES : trimmed;
}

function parseStage(value: string | undefined): StageFilter {
  return (
    STARTUP_STAGES.find(
      (stage) => stage.toLowerCase() === (value ?? "").toLowerCase()
    ) ?? ALL_STAGES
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
  startups: PublicStartup[],
  filters: StartupFilterState
): PublicStartup[] {
  const query = filters.query.trim().toLowerCase();

  return startups.filter((startup) => {
    if (
      filters.category !== ALL_CATEGORIES &&
      startup.category.toLowerCase() !== filters.category.toLowerCase()
    ) {
      return false;
    }

    if (
      filters.country !== ALL_COUNTRIES &&
      startup.country.toLowerCase() !== filters.country.toLowerCase()
    ) {
      return false;
    }

    if (
      filters.stage !== ALL_STAGES &&
      startup.stage.toLowerCase() !== filters.stage.toLowerCase()
    ) {
      return false;
    }

    if (query === "") return true;

    return (
      startup.name.toLowerCase().includes(query) ||
      startup.tagline.toLowerCase().includes(query) ||
      startup.description.toLowerCase().includes(query) ||
      startup.problem.toLowerCase().includes(query) ||
      startup.solution.toLowerCase().includes(query) ||
      (startup.city ?? "").toLowerCase().includes(query) ||
      startup.country.toLowerCase().includes(query) ||
      startup.founders.some(
        (founder) =>
          founder.name.toLowerCase().includes(query) ||
          founder.role.toLowerCase().includes(query)
      ) ||
      (startup.needsRightNow ?? []).some((need) =>
        need.toLowerCase().includes(query)
      )
    );
  });
}

import {
  SECTOR_CATEGORIES,
  type SectorCategory,
  type StoryStartup,
} from "@/data/startupsStoryData";
import type { Builder } from "@/types";

const ALL_IDEAS = "All Ideas";
const FALLBACK_FLAG = "🌍";

const COUNTRY_FLAGS: Record<string, string> = {
  Ghana: "🇬🇭",
  Nigeria: "🇳🇬",
  Kenya: "🇰🇪",
  Tunisia: "🇹🇳",
  Rwanda: "🇷🇼",
  Senegal: "🇸🇳",
  "South Africa": "🇿🇦",
};

export interface SectorSummary {
  name: SectorCategory;
  ventures: number;
}

export interface CountrySummary {
  name: string;
  flag: string;
  ventures: number;
  builders: number;
  total: number;
}

export function buildSectorSummaries(
  startups: StoryStartup[]
): SectorSummary[] {
  return SECTOR_CATEGORIES.filter((sector) => sector !== ALL_IDEAS).map(
    (sector) => ({
      name: sector,
      ventures: startups.filter(
        (startup) =>
          startup.category === sector ||
          (startup.additionalCategories?.includes(sector) ?? false)
      ).length,
    })
  );
}

// Countries come from both records, because a builder can sit in a hub that
// has no documented venture yet. Sorting by total keeps the busiest hubs at
// the top without hardcoding an editorial order.
export function buildCountrySummaries(
  builders: Builder[],
  startups: StoryStartup[]
): CountrySummary[] {
  const counts = new Map<string, { ventures: number; builders: number }>();

  const ensure = (name: string) => {
    const existing = counts.get(name);
    if (existing) return existing;

    const next = { ventures: 0, builders: 0 };
    counts.set(name, next);
    return next;
  };

  startups.forEach((startup) => {
    ensure(startup.country).ventures += 1;
  });

  builders.forEach((builder) => {
    ensure(builder.country).builders += 1;
  });

  return Array.from(counts.entries())
    .map(([name, count]) => ({
      name,
      flag: COUNTRY_FLAGS[name] ?? FALLBACK_FLAG,
      ventures: count.ventures,
      builders: count.builders,
      total: count.ventures + count.builders,
    }))
    .sort(
      (a, b) => b.total - a.total || a.name.localeCompare(b.name)
    );
}
